from core.implicit_extractor import extract_all_aspects

from core.context_categorizer import (
    refine_aspect_category,
    has_ambiguous_context
)

from core.semantic_categorizer import (
    refine_semantic_aspect
)


def categorize_aspect(
    review: str,
    aspect: dict
) -> dict:

    original = aspect.copy()

    # Step 1: Preserve implicit categories

    if original.get("aspectType") == "implicit":

        return {
            **original,
            "categorizationMethod": "implicit_pattern"
        }

    # Step 2: Preserve specific dictionary categories

    refinable_subcategories = {
        "General",
        "Menu Items",
        "Atmosphere"
    }

    if original["subcategory"] not in refinable_subcategories:

        return {
            **original,
            "categorizationMethod": "dictionary"
        }

    # Step 3: Protect ambiguous contexts

    if has_ambiguous_context(review, original):

        return {
            **original,
            "categorizationMethod": "ambiguous_fallback"
        }

    # Step 4: Apply context rules

    rule_result = refine_aspect_category(
        review,
        original
    )

    if (
        rule_result["subcategory"]
        != original["subcategory"]
    ):

        return {
            **rule_result,
            "categorizationMethod": "context_rule"
        }

    # Step 5: Apply semantic similarity

    semantic_result = refine_semantic_aspect(
        review,
        rule_result
    )

    if (
        semantic_result["subcategory"]
        != rule_result["subcategory"]
    ):

        return {
            **semantic_result,
            "categorizationMethod": "semantic"
        }

    # Step 6: Preserve original category

    return {
        **original,
        "categorizationMethod": "dictionary_fallback"
    }


def extract_and_categorize(
    review: str
) -> list[dict]:

    aspects = extract_all_aspects(review)

    categorized_aspects = []

    for aspect in aspects:

        categorized = categorize_aspect(
            review,
            aspect
        )

        categorized_aspects.append(categorized)

    return categorized_aspects