import json
import re

from pathlib import Path
from functools import lru_cache

from core.aspect_extractor import extract_aspects


PATTERNS_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "implicit_patterns.json"
)


@lru_cache(maxsize=1)
def load_implicit_patterns():

    with open(
        PATTERNS_PATH,
        "r",
        encoding="utf-8"
    ) as file:

        return json.load(file)


@lru_cache(maxsize=1)
def build_implicit_patterns():

    data = load_implicit_patterns()

    patterns = []

    for category, subcategories in data.items():

        for subcategory, expressions in subcategories.items():

            for expression in expressions:

                patterns.append({
                    "category": category,
                    "subcategory": subcategory,
                    "pattern": re.compile(
                        expression,
                        re.IGNORECASE
                    )
                })

    return patterns


def split_clauses(review: str) -> list[dict]:

    boundary_pattern = re.compile(
        r"[.!?;\n]|\b(?:but|however|although|whereas)\b",
        re.IGNORECASE
    )

    clauses = []

    start = 0

    for match in boundary_pattern.finditer(review):

        end = match.start()

        if review[start:end].strip():

            clauses.append({
                "text": review[start:end],
                "start": start,
                "end": end
            })

        start = match.end()

    if review[start:].strip():

        clauses.append({
            "text": review[start:],
            "start": start,
            "end": len(review)
        })

    return clauses


def overlaps(first: dict, second: dict) -> bool:

    return (
        first["start"] < second["end"]
        and first["end"] > second["start"]
    )


def extract_implicit_aspects(
    review: str,
    explicit_aspects: list[dict]
) -> list[dict]:

    patterns = build_implicit_patterns()

    clauses = split_clauses(review)

    candidates = []

    for clause in clauses:

        clause_explicit = [
            aspect
            for aspect in explicit_aspects
            if (
                aspect["start"] >= clause["start"]
                and aspect["end"] <= clause["end"]
            )
        ]

        for rule in patterns:

            # Avoid duplicating an existing explicit
            # aspect from the same category.

            if any(
                aspect["category"] == rule["category"]
                for aspect in clause_explicit
            ):
                continue

            for match in rule["pattern"].finditer(
                clause["text"]
            ):

                start = clause["start"] + match.start()
                end = clause["start"] + match.end()

                candidate = {
                    "target": review[start:end],
                    "start": start,
                    "end": end,
                    "category": rule["category"],
                    "subcategory": rule["subcategory"],
                    "aspectType": "implicit"
                }

                if any(
                    overlaps(candidate, aspect)
                    for aspect in explicit_aspects
                ):
                    continue

                candidates.append(candidate)

    # Prefer longer matching phrases.

    candidates.sort(
        key=lambda item: (
            -(item["end"] - item["start"]),
            item["start"]
        )
    )

    selected = []

    for candidate in candidates:

        if any(
            overlaps(candidate, existing)
            for existing in selected
        ):
            continue

        selected.append(candidate)

    return sorted(
        selected,
        key=lambda item: item["start"]
    )


def extract_all_aspects(
    review: str,
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None,
    prepared_patterns: list[dict] | None = None
) -> list[dict]:

    explicit_aspects = [
        {
            **aspect,
            "aspectType": "explicit"
        }
        for aspect in extract_aspects(
            review,
            custom_dictionary=custom_dictionary,
            prepared_patterns=prepared_patterns
        )
    ]

    implicit_aspects = extract_implicit_aspects(
        review,
        explicit_aspects
    )

    combined = (
        explicit_aspects
        + implicit_aspects
    )

    return sorted(
        combined,
        key=lambda item: item["start"]
    )