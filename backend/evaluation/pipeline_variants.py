from core.aspect_extractor import extract_aspects

from core.context_categorizer import (
    refine_aspect_category,
    has_ambiguous_context
)

from core.hybrid_pipeline import extract_and_categorize


def baseline_pipeline(review: str) -> list[dict]:

    aspects = extract_aspects(review)

    return [
        {
            **aspect,
            "aspectType": "explicit",
            "categorizationMethod": "dictionary"
        }
        for aspect in aspects
    ]


def rule_based_pipeline(review: str) -> list[dict]:

    aspects = baseline_pipeline(review)

    results = []

    for aspect in aspects:

        if aspect["subcategory"] not in {
            "General", "Menu Items", "Atmosphere"
        }:

            results.append(aspect.copy())
            continue

        if has_ambiguous_context(review, aspect):

            results.append({
                **aspect,
                "categorizationMethod": "ambiguous_fallback"
            })

            continue

        refined = refine_aspect_category(
            review,
            aspect
        )

        changed = (
            refined["subcategory"]
            != aspect["subcategory"]
        )

        results.append({
            **refined,
            "categorizationMethod": (
                "context_rule"
                if changed
                else "dictionary"
            )
        })

    return results


def hybrid_pipeline(review: str) -> list[dict]:

    return extract_and_categorize(review)


PIPELINES = {
    "P1_Dictionary": baseline_pipeline,
    "P2_Context_Rules": rule_based_pipeline,
    "P3_Hybrid": hybrid_pipeline
}