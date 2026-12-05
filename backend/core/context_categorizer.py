import json
import re

from pathlib import Path
from functools import lru_cache


RULES_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "context_rules.json"
)


@lru_cache(maxsize=1)
def load_context_rules():
    with open(RULES_PATH, "r", encoding="utf-8") as file:
        return json.load(file)


@lru_cache(maxsize=1)
def build_context_patterns():
    rules = load_context_rules()
    patterns = {}

    for category, subcategories in rules.items():
        patterns[category] = []

        for subcategory, keywords in subcategories.items():
            for keyword in keywords:
                pattern = re.compile(
                    rf"(?<!\w){re.escape(keyword)}(?!\w)",
                    re.IGNORECASE
                )

                patterns[category].append({
                    "subcategory": subcategory,
                    "pattern": pattern
                })

    return patterns


def extract_local_context(
    review: str,
    start: int,
    end: int,
    window: int = 80
) -> str:

    # Split context at common clause boundaries

    boundary_pattern = re.compile(
        r"[.!?;\n]|\b(?:but|however|although|whereas)\b",
        re.IGNORECASE
    )

    left = max(0, start - window)
    right = min(len(review), end + window)

    for match in boundary_pattern.finditer(review):

        if match.end() <= start:
            left = max(left, match.end())

        elif match.start() >= end:
            right = min(right, match.start())
            break

    return review[left:right].strip()


def refine_aspect_category(
    review: str,
    aspect: dict
) -> dict:

    category = aspect["category"]
    subcategory = aspect["subcategory"]

    # Preserve specific dictionary categories

    refinable_subcategories = {
        "General",
        "Menu Items",
        "Atmosphere"
    }

    if subcategory not in refinable_subcategories:
        return aspect.copy()

    patterns = build_context_patterns()

    category_patterns = patterns.get(category, [])

    if not category_patterns:
        return aspect.copy()

    context = extract_local_context(
        review=review,
        start=aspect["start"],
        end=aspect["end"]
    )

    scores = {}

    for rule in category_patterns:

        matches = rule["pattern"].findall(context)

        if matches:
            name = rule["subcategory"]

            scores[name] = (
                scores.get(name, 0) + len(matches)
            )

    if not scores:
        return aspect.copy()

    ranked = sorted(
        scores.items(),
        key=lambda item: item[1],
        reverse=True
    )

    # Keep the original category if scores are tied

    if (
        len(ranked) > 1
        and ranked[0][1] == ranked[1][1]
    ):
        return aspect.copy()

    refined = aspect.copy()

    refined["subcategory"] = ranked[0][0]

    return refined


def refine_aspects(
    review: str,
    aspects: list[dict]
) -> list[dict]:

    return [
        refine_aspect_category(review, aspect)
        for aspect in aspects
    ]

def has_ambiguous_context(
    review: str,
    aspect: dict
) -> bool:

    context = extract_local_context(
        review=review,
        start=aspect["start"],
        end=aspect["end"]
    )

    patterns = build_context_patterns()

    category_patterns = patterns.get(
        aspect["category"],
        []
    )

    matched_subcategories = set()

    for rule in category_patterns:

        if rule["pattern"].search(context):

            matched_subcategories.add(
                rule["subcategory"]
            )

    return len(matched_subcategories) > 1