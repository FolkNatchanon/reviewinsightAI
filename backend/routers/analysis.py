from time import perf_counter

from fastapi import APIRouter, HTTPException

from core.sentiment import predict_sentiment

from core.analysis_service import analyze_review

from core.bulk_analysis_service import analyze_bulk

from schemas.analysis import (
    PredictRequest,
    PredictResponse,
    AnalyzeRequest,
    AnalyzeResponse,
    BulkAnalyzeRequest,
    BulkAnalyzeResponse,
)


router = APIRouter(
    prefix="/api",
    tags=["Analysis"],
)


# ========================================
# Sentiment Prediction
# ========================================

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
        "processingTimeMs": round(
            processing_time,
            2
        ),
    }


# ========================================
# Single Analysis
# ========================================

@router.post(
    "/analyze",
    response_model=AnalyzeResponse,
)
def analyze(request: AnalyzeRequest):

    try:

        return analyze_review(
            review=request.review,
            custom_dictionary=request.customDictionary
        )

    except ValueError as error:

        raise HTTPException(
            status_code=422,
            detail=str(error),
        ) from error


# ========================================
# Bulk Analysis
# ========================================

@router.post(
    "/analyze/bulk",
    response_model=BulkAnalyzeResponse,
)
def bulk_analyze(
    request: BulkAnalyzeRequest,
):

    try:

        return analyze_bulk(
            reviews=request.reviews,
            custom_dictionary=request.customDictionary
        )

    except ValueError as error:

        raise HTTPException(
            status_code=422,
            detail=str(error),
        ) from error