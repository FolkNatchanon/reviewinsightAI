from time import perf_counter

from fastapi import APIRouter, HTTPException

from core.sentiment import predict_sentiment
from schemas.analysis import (
    PredictRequest,
    PredictResponse,
)

from core.analysis_service import analyze_review

from schemas.analysis import (
    AnalyzeRequest,
    AnalyzeResponse,
)

from core.bulk_analysis_service import analyze_bulk

from schemas.analysis import (
    BulkAnalyzeRequest,
    BulkAnalyzeResponse,
)

router = APIRouter(
    prefix="/api",
    tags=["Analysis"],
)


@router.post(
    "/predict",
    response_model=PredictResponse,
)
def predict(request: PredictRequest):

    start_time = perf_counter()

    try:
        result = predict_sentiment(
            review=request.review,
            start=request.start,
            end=request.end,
        )

    except ValueError as error:
        raise HTTPException(
            status_code=422,
            detail=str(error),
        ) from error

    processing_time = (
        perf_counter() - start_time
    ) * 1000

    return {
        **result,
        "processingTimeMs": round(processing_time, 2),
    }

@router.post(
    "/analyze",
    response_model=AnalyzeResponse,
)
def analyze(request: AnalyzeRequest):

    try:

        return analyze_review(
            review=request.review,
        )

    except ValueError as error:

        raise HTTPException(
            status_code=422,
            detail=str(error),
        ) from error

@router.post(
    "/analyze/bulk",
    response_model=BulkAnalyzeResponse,
)
def bulk_analyze(
    request: BulkAnalyzeRequest,
):

    return analyze_bulk(
        reviews=request.reviews
    )