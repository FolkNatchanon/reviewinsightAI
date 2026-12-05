from datetime import datetime, timezone
from time import perf_counter
from uuid import uuid4

from core.aspect_extractor import extract_aspects
from core.sentiment import predict_sentiment


def analyze_review(review: str) -> dict:

    start_time = perf_counter()

    detected_aspects = extract_aspects(review)

    results = []

    for aspect in detected_aspects:

        prediction = predict_sentiment(
            review=review,
            start=aspect["start"],
            end=aspect["end"],
        )

        results.append({
            "id": str(uuid4()),
            "target": aspect["target"],
            "start": aspect["start"],
            "end": aspect["end"],
            "category": aspect["category"],
            "subcategory": aspect["subcategory"],
            "sentiment": prediction["sentiment"],
            "confidence": prediction["confidence"],
            "probabilities": prediction["probabilities"],
        })

    summary = {
        "totalAspects": len(results),
        "positive": 0,
        "neutral": 0,
        "negative": 0,
    }

    for aspect in results:
        summary[aspect["sentiment"]] += 1

    processing_time = (
        perf_counter() - start_time
    ) * 1000

    return {
        "id": str(uuid4()),
        "review": review,
        "status": "analyzed" if results else "no_aspects",
        "aspects": results,
        "summary": summary,
        "analyzedAt": datetime.now(timezone.utc).isoformat(),
        "processingTimeMs": round(processing_time, 2),
    }