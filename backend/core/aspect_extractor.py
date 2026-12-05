import json
import re

from pathlib import Path
from functools import lru_cache


BASE_DIR = Path(__file__).resolve().parent.parent

DICTIONARY_PATH = (
    BASE_DIR / "data" / "aspect_dictionary.json"
)


@lru_cache(maxsize=1)
def load_dictionary():

    with open(
        DICTIONARY_PATH,
        "r",
        encoding="utf-8",
    ) as file:

        return json.load(file)


@lru_cache(maxsize=1)
def build_patterns():

    dictionary = load_dictionary()

    patterns = []

    for category, subcategories in dictionary.items():

        for subcategory, keywords in subcategories.items():

            for keyword in keywords:

                pattern = re.compile(
                    rf"(?<!\w){re.escape(keyword)}(?!\w)",
                    re.IGNORECASE,
                )

                patterns.append({
                    "pattern": pattern,
                    "category": category,
                    "subcategory": subcategory,
                })

    return patterns


def extract_aspects(review: str) -> list[dict]:

    candidates = []

    for item in build_patterns():

        for match in item["pattern"].finditer(review):

            candidates.append({
                "target": match.group(),
                "start": match.start(),
                "end": match.end(),
                "category": item["category"],
                "subcategory": item["subcategory"],
            })

    # Prefer longer phrases when matches overlap
    candidates.sort(
        key=lambda item: (
            -(item["end"] - item["start"]),
            item["start"],
        )
    )

    results = []

    for candidate in candidates:

        overlaps = any(
            candidate["start"] < existing["end"]
            and candidate["end"] > existing["start"]
            for existing in results
        )

        if not overlaps:
            results.append(candidate)

    # Restore original review order
    results.sort(key=lambda item: item["start"])

    return results