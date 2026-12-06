from copy import deepcopy

from core.aspect_extractor import load_dictionary

from core.dictionary_validator import (
    validate_custom_dictionary,
)


def prepare_dictionary(
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None
) -> tuple[dict, dict]:

    default_dictionary = load_dictionary()

    merged_dictionary = deepcopy(
        default_dictionary
    )

    custom_lookup = {}

    if not custom_dictionary:

        return merged_dictionary, custom_lookup

    validated_dictionary = (
        validate_custom_dictionary(
            custom_dictionary
        )
    )

    for category, subcategories in validated_dictionary.items():

        if category not in merged_dictionary:

            merged_dictionary[category] = {}

        for subcategory, keywords in subcategories.items():

            if subcategory not in merged_dictionary[category]:

                merged_dictionary[category][subcategory] = []

            merged_dictionary[category][subcategory].extend(
                keywords
            )

            for keyword in keywords:

                custom_lookup[keyword.casefold()] = {
                    "category": category,
                    "subcategory": subcategory,
                }

    return merged_dictionary, custom_lookup


def merge_dictionaries(
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None
) -> dict[str, dict[str, list[str]]]:

    merged_dictionary, _ = prepare_dictionary(
        custom_dictionary
    )

    return merged_dictionary


def build_custom_keyword_lookup(
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None
) -> dict[str, dict[str, str]]:

    _, custom_lookup = prepare_dictionary(
        custom_dictionary
    )

    return custom_lookup