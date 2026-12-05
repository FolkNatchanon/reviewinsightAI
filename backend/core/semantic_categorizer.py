import json
import numpy as np

from pathlib import Path
from functools import lru_cache

from core.semantic_model import encode_texts
from core.context_categorizer import (
    extract_local_context,
    has_ambiguous_context
)


DATA_PATH = (
    Path(__file__).resolve().parent.parent
    / "data"
    / "semantic_categories.json"
)

SIMILARITY_THRESHOLD = 0.60
MIN_SCORE_MARGIN = 0.05


@lru_cache(maxsize=1)
def load_semantic_categories():

    with open(DATA_PATH, "r", encoding="utf-8") as file:
        return json.load(file)


@lru_cache(maxsize=1)
def build_semantic_index():

    categories = load_semantic_categories()

    index = {}

    for category, subcategories in categories.items():

        index[category] = {}

        for subcategory, examples in subcategories.items():

            embeddings = encode_texts(examples)

            index[category][subcategory] = embeddings

    return index


def predict_semantic_category(
    context: str,
    category: str
) -> dict | None:

    index = build_semantic_index()

    if category not in index:
        return None

    query_embedding = encode_texts(
        [context]
    )[0]

    scores = []

    for subcategory, embeddings in index[category].items():

        similarities = embeddings @ query_embedding

        score = float(np.max(similarities))

        scores.append({
            "subcategory": subcategory,
            "score": score
        })

    scores.sort(
        key=lambda item: item["score"],
        reverse=True
    )

    if not scores:
        return None

    best = scores[0]

    second_score = (
        scores[1]["score"]
        if len(scores) > 1
        else 0.0
    )

    margin = best["score"] - second_score

    accepted = (
        best["score"] >= SIMILARITY_THRESHOLD
        and margin >= MIN_SCORE_MARGIN
    )

    return {
        "subcategory": best["subcategory"],
        "similarity": best["score"],
        "margin": margin,
        "accepted": accepted,
        "candidates": scores
    }


def refine_semantic_aspect(
    review: str,
    aspect: dict
) -> dict:

    refinable_subcategories = {
        "General",
        "Menu Items",
        "Atmosphere"
    }

    # Preserve specific dictionary or rule categories

    if aspect["subcategory"] not in refinable_subcategories:
        return aspect.copy()

    # Do not force a category on ambiguous contexts

    if has_ambiguous_context(review, aspect):
        return aspect.copy()

    context = extract_local_context(
        review=review,
        start=aspect["start"],
        end=aspect["end"]
    )

    prediction = predict_semantic_category(
        context=context,
        category=aspect["category"]
    )

    if not prediction:
        return aspect.copy()

    if not prediction["accepted"]:
        return aspect.copy()

    predicted_subcategory = prediction["subcategory"]

    # Preserve original category for general predictions

    if predicted_subcategory in {
        "General",
        "Atmosphere"
    }:
        return aspect.copy()

    refined = aspect.copy()

    refined["subcategory"] = predicted_subcategory

    return refined