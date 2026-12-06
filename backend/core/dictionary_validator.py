import re

from core.aspect_extractor import load_dictionary

from schemas.categories import (
    MAX_CATEGORIES,
    MAX_SUBCATEGORIES,
    MAX_TOTAL_KEYWORDS,
    MAX_NAME_LENGTH,
    MAX_KEYWORD_LENGTH,
)


def normalize_text(value: str) -> str:

    return re.sub(r"\s+", " ", value).strip()


def validate_name(value: str, field: str) -> str:

    normalized = normalize_text(value)

    if not normalized:

        raise ValueError(
            f"{field} cannot be empty."
        )

    if len(normalized) > MAX_NAME_LENGTH:

        raise ValueError(
            f"{field} cannot exceed "
            f"{MAX_NAME_LENGTH} characters."
        )

    if not any(char.isalnum() for char in normalized):

        raise ValueError(
            f"{field} must contain letters or numbers."
        )

    if normalized.casefold() in {
        "__proto__",
        "constructor",
        "prototype",
    }:

        raise ValueError(
            f"Reserved name: '{normalized}'."
        )

    return normalized


def validate_keyword(value: str) -> str:

    normalized = normalize_text(value)

    if not normalized:

        raise ValueError(
            "Keyword cannot be empty."
        )

    if len(normalized) > MAX_KEYWORD_LENGTH:

        raise ValueError(
            f"Keyword cannot exceed "
            f"{MAX_KEYWORD_LENGTH} characters."
        )

    if not any(char.isalnum() for char in normalized):

        raise ValueError(
            "Keyword must contain letters or numbers."
        )

    return normalized.lower()


def validate_custom_dictionary(
    custom_dictionary: dict[str, dict[str, list[str]]]
) -> dict[str, dict[str, list[str]]]:

    default_dictionary = load_dictionary()

    if len(custom_dictionary) > MAX_CATEGORIES:

        raise ValueError(
            f"Maximum {MAX_CATEGORIES} "
            "custom categories allowed."
        )

    normalized_dictionary = {}

    seen_categories = set()

    seen_keywords = {}

    total_keywords = 0

    # Build default category lookup

    default_categories = {
        category.casefold(): category
        for category in default_dictionary
    }

    # Register existing default keywords

    for category, subcategories in default_dictionary.items():

        for subcategory, keywords in subcategories.items():

            for keyword in keywords:

                key = normalize_text(keyword).casefold()

                seen_keywords[key] = (
                    f"{category} > {subcategory}"
                )

    # Validate custom categories

    for raw_category, subcategories in custom_dictionary.items():

        category = validate_name(
            raw_category,
            "Category name"
        )

        category_key = category.casefold()

        if category_key in seen_categories:

            raise ValueError(
                f"Duplicate category: '{category}'."
            )

        seen_categories.add(category_key)

        # Reuse canonical default category name

        category = default_categories.get(
            category_key,
            category
        )

        if len(subcategories) > MAX_SUBCATEGORIES:

            raise ValueError(
                f"Category '{category}' exceeds "
                f"{MAX_SUBCATEGORIES} custom subcategories."
            )

        normalized_dictionary[category] = {}

        seen_subcategories = set()

        default_subcategories = {
            name.casefold(): name
            for name in default_dictionary.get(
                category, {}
            )
        }

        # Validate subcategories

        for raw_subcategory, keywords in subcategories.items():

            subcategory = validate_name(
                raw_subcategory,
                "Subcategory name"
            )

            subcategory_key = subcategory.casefold()

            if subcategory_key in seen_subcategories:

                raise ValueError(
                    f"Duplicate subcategory: "
                    f"'{category} > {subcategory}'."
                )

            seen_subcategories.add(subcategory_key)

            subcategory = default_subcategories.get(
                subcategory_key,
                subcategory
            )

            normalized_keywords = []

            # Validate keywords

            for raw_keyword in keywords:

                keyword = validate_keyword(raw_keyword)

                keyword_key = keyword.casefold()

                if keyword_key in seen_keywords:

                    existing_location = seen_keywords[
                        keyword_key
                    ]

                    raise ValueError(
                        f"Keyword '{keyword}' already exists "
                        f"in '{existing_location}'."
                    )

                total_keywords += 1

                if total_keywords > MAX_TOTAL_KEYWORDS:

                    raise ValueError(
                        f"Maximum {MAX_TOTAL_KEYWORDS} "
                        "custom keywords allowed."
                    )

                seen_keywords[keyword_key] = (
                    f"{category} > {subcategory}"
                )

                normalized_keywords.append(keyword)

            normalized_dictionary[category][subcategory] = (
                normalized_keywords
            )

    return normalized_dictionary