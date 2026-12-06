from core.implicit_extractor import (
    extract_all_aspects,
)

from core.context_categorizer import (
    refine_aspect_category,
    has_ambiguous_context,
)

from core.semantic_categorizer import (
    refine_semantic_aspect,
)


def categorize_aspect(
    review: str,
    aspect: dict
) -> dict:

    result = aspect.copy()

    # Preserve custom category assignments

    if result.pop("isCustom", False):

        result["categorizationMethod"] = (
            "dictionary"
        )

        return result

    # Preserve implicit pattern categories

    if result.get("aspectType") == "implicit":

        result["categorizationMethod"] = (
            "implicit_pattern"
        )

        return result

    # Specific dictionary categories

    refinable_subcategories = {
        "General",
        "Menu Items",
        "Atmosphere"
    }

    if (
        result["subcategory"]
        not in refinable_subcategories
    ):

        result["categorizationMethod"] = (
            "dictionary"
        )

        return result

    # Preserve ambiguous contexts

    if has_ambiguous_context(review, result):

        result["categorizationMethod"] = (
            "ambiguous_fallback"
        )

        return result

    # Context rule refinement

    context_result = refine_aspect_category(
        review,
        result
    )

    if (
        context_result["subcategory"]
        != result["subcategory"]
    ):

        context_result["categorizationMethod"] = (
            "context_rule"
        )

        return context_result

    # Semantic category refinement

    semantic_result = refine_semantic_aspect(
        review,
        result
    )

    if (
        semantic_result["subcategory"]
        != result["subcategory"]
    ):

        semantic_result["categorizationMethod"] = (
            "semantic"
        )

        return semantic_result

    # Dictionary fallback

    result["categorizationMethod"] = (
        "dictionary_fallback"
    )

    return result


def extract_and_categorize(
    review: str,
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None,
    prepared_patterns: list[dict] | None = None
) -> list[dict]:

    aspects = extract_all_aspects(
        review,
        custom_dictionary=custom_dictionary,
        prepared_patterns=prepared_patterns
    )

    return [
        categorize_aspect(review, aspect)
        for aspect in aspects
    ]