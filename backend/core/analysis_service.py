from uuid import uuid4
from datetime import datetime, timezone
from time import perf_counter

from core.hybrid_pipeline import (
    extract_and_categorize,
)

from core.sentiment import predict_sentiment

from schemas.analysis import (
    AnalyzeResponse,
    AspectResult,
    AnalysisSummary,
)


def analyze_review(
    review: str,
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None,
    prepared_patterns: list[dict] | None = None
) -> AnalyzeResponse:

    start_time = perf_counter()

    # Hybrid Aspect Extraction & Categorization

    extracted_aspects = extract_and_categorize(
        review=review,
        custom_dictionary=custom_dictionary,
        prepared_patterns=prepared_patterns
    )

    results = []

    sentiment_counts = {
        "positive": 0,
        "neutral": 0,
        "negative": 0
    }

    # Aspect-Level Sentiment Classification

    for aspect in extracted_aspects:

        prediction = predict_sentiment(
            review=review,
            start=aspect["start"],
            end=aspect["end"]
        )

        sentiment = prediction["sentiment"]

        sentiment_counts[sentiment] += 1

        result = AspectResult(
            id=str(uuid4()),

            target=aspect["target"],

            start=aspect["start"],

            end=aspect["end"],

            category=aspect["category"],

            subcategory=aspect["subcategory"],

            aspectType=aspect["aspectType"],

            categorizationMethod=aspect[
                "categorizationMethod"
            ],

            sentiment=sentiment,

            confidence=prediction["confidence"],

            probabilities=prediction["probabilities"]
        )

        results.append(result)

    processing_time_ms = (
        perf_counter() - start_time
    ) * 1000

    return AnalyzeResponse(

        id=str(uuid4()),

        review=review,

        status=(
            "analyzed"
            if results
            else "no_aspects"
        ),

        aspects=results,

        summary=AnalysisSummary(

            totalAspects=len(results),

            positive=sentiment_counts["positive"],

            neutral=sentiment_counts["neutral"],

            negative=sentiment_counts["negative"]
        ),

        analyzedAt=datetime.now(
            timezone.utc
        ).isoformat(),

        processingTimeMs=round(
            processing_time_ms,
            2
        )
    )