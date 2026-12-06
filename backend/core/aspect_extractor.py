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
        encoding="utf-8"
    ) as file:

        return json.load(file)


def compile_dictionary_patterns(
    dictionary: dict[str, dict[str, list[str]]],
    custom_lookup: dict | None = None
) -> list[dict]:

    custom_lookup = custom_lookup or {}

    patterns = []

    for category, subcategories in dictionary.items():

        for subcategory, keywords in subcategories.items():

            for keyword in keywords:

                pattern = re.compile(
                    rf"(?<!\w){re.escape(keyword)}(?!\w)",
                    re.IGNORECASE
                )

                patterns.append({
                    "pattern": pattern,
                    "category": category,
                    "subcategory": subcategory,
                    "isCustom": (
                        keyword.casefold()
                        in custom_lookup
                    )
                })

    return patterns


@lru_cache(maxsize=1)
def build_patterns():

    dictionary = load_dictionary()

    return compile_dictionary_patterns(
        dictionary
    )


def build_request_patterns(
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None
) -> list[dict]:

    if not custom_dictionary:

        return build_patterns()

    from core.dictionary_manager import (
        prepare_dictionary,
    )

    merged_dictionary, custom_lookup = (
        prepare_dictionary(
            custom_dictionary
        )
    )

    return compile_dictionary_patterns(
        dictionary=merged_dictionary,
        custom_lookup=custom_lookup
    )


def extract_aspects(
    review: str,
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None,
    prepared_patterns: list[dict] | None = None
) -> list[dict]:

    patterns = (
        prepared_patterns
        if prepared_patterns is not None
        else build_request_patterns(
            custom_dictionary
        )
    )

    candidates = []

    for rule in patterns:

        for match in rule["pattern"].finditer(review):

            candidate = {
                "target": match.group(),
                "start": match.start(),
                "end": match.end(),
                "category": rule["category"],
                "subcategory": rule["subcategory"]
            }

            if rule["isCustom"]:

                candidate["isCustom"] = True

            candidates.append(candidate)

    # Prefer longer matching keywords

    candidates.sort(
        key=lambda item: (
            -(item["end"] - item["start"]),
            item["start"]
        )
    )

    selected = []

    for candidate in candidates:

        has_overlap = any(
            candidate["start"] < existing["end"]
            and candidate["end"] > existing["start"]
            for existing in selected
        )

        if has_overlap:

            continue

        selected.append(candidate)

    return sorted(
        selected,
        key=lambda item: item["start"]
    )