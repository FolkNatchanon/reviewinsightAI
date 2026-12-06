import logging

from datetime import datetime, timezone
from time import perf_counter
from uuid import uuid4

from core.analysis_service import analyze_review

from core.aspect_extractor import (
    build_request_patterns,
)

from schemas.analysis import (
    AnalyzeRequest,
    BulkReviewItem,
)


logger = logging.getLogger(__name__)


def analyze_bulk(
    reviews: list[BulkReviewItem],
    custom_dictionary: dict[
        str, dict[str, list[str]]
    ] | None = None
) -> dict:

    start_time = perf_counter()

    # Prepare dictionary patterns once per batch

    prepared_patterns = build_request_patterns(
        custom_dictionary
    )

    results = []
    errors = []

    # Process each review independently

    for item in reviews:

        try:

            # Reuse single-review validation

            validated = AnalyzeRequest(
                review=item.review
            )

            # Reuse prepared patterns

            result = analyze_review(
                review=validated.review,
                prepared_patterns=prepared_patterns
            )

            results.append({
                "rowNumber": item.rowNumber,
                "result": result,
            })

        except ValueError as error:

            errors.append({
                "rowNumber": item.rowNumber,
                "review": item.review,
                "error": str(error),
            })

        except Exception:

            logger.exception(
                "Bulk analysis failed at row %s",
                item.rowNumber,
            )

            errors.append({
                "rowNumber": item.rowNumber,
                "review": item.review,
                "error": "Internal analysis error",
            })

    # Calculate summary from completed results

    summary = {
        "totalReviews": len(reviews),
        "successfulReviews": len(results),
        "failedReviews": len(errors),
        "analyzedReviews": 0,
        "unmatchedReviews": 0,
        "totalAspects": 0,
        "positive": 0,
        "neutral": 0,
        "negative": 0,
    }

    for item in results:

        result = item["result"]

        if result.status == "analyzed":

            summary["analyzedReviews"] += 1

        elif result.status == "no_aspects":

            summary["unmatchedReviews"] += 1

        review_summary = result.summary

        summary["totalAspects"] += (
            review_summary.totalAspects
        )

        summary["positive"] += (
            review_summary.positive
        )

        summary["neutral"] += (
            review_summary.neutral
        )

        summary["negative"] += (
            review_summary.negative
        )

    processing_time = (
        perf_counter() - start_time
    ) * 1000

    return {
        "id": str(uuid4()),
        "results": results,
        "errors": errors,
        "summary": summary,
        "analyzedAt": datetime.now(
            timezone.utc
        ).isoformat(),
        "processingTimeMs": round(
            processing_time,
            2,
        ),
    }