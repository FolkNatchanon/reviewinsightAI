from typing import Literal

from pydantic import BaseModel, Field, model_validator

from schemas.categories import MAX_CATEGORIES


Sentiment = Literal["positive", "neutral", "negative"]


AspectType = Literal[
    "explicit",
    "implicit"
]

CategorizationMethod = Literal[
    "dictionary",
    "context_rule",
    "semantic",
    "implicit_pattern",
    "dictionary_fallback",
    "ambiguous_fallback"
]


class PredictRequest(BaseModel):
    review: str = Field(
        min_length=1,
        max_length=2000,
    )

    start: int = Field(ge=0)
    end: int = Field(gt=0)

    @model_validator(mode="after")
    def validate_target(self):
        if not self.review.strip():
            raise ValueError("Review cannot be empty")

        if not 0 <= self.start < self.end <= len(self.review):
            raise ValueError("Invalid target position")

        if not self.review[self.start:self.end].strip():
            raise ValueError("Target cannot be empty")

        if "[TGT]" in self.review or "[/TGT]" in self.review:
            raise ValueError("Review cannot contain reserved target markers")

        return self


class PredictResponse(BaseModel):
    target: str
    start: int
    end: int
    sentiment: Sentiment
    confidence: float = Field(ge=0, le=1)
    probabilities: dict[Sentiment, float]
    processingTimeMs: float


class AnalyzeRequest(BaseModel):

    review: str = Field(
        min_length=1,
        max_length=2000,
    )

    customDictionary: dict[
        str, dict[str, list[str]]
    ] = Field(
        default_factory=dict,
        max_length=MAX_CATEGORIES,
    )

    @model_validator(mode="after")
    def validate_review(self):

        if not self.review.strip():
            raise ValueError("Review cannot be empty")

        if "[TGT]" in self.review or "[/TGT]" in self.review:
            raise ValueError(
                "Review cannot contain reserved target markers"
            )

        return self


class AspectResult(BaseModel):

    id: str

    target: str

    start: int

    end: int

    category: str

    subcategory: str

    aspectType: AspectType

    categorizationMethod: CategorizationMethod

    sentiment: Sentiment

    confidence: float

    probabilities: dict[Sentiment, float]


class AnalysisSummary(BaseModel):

    totalAspects: int
    positive: int
    neutral: int
    negative: int


class AnalyzeResponse(BaseModel):
    id: str
    review: str
    status: Literal["analyzed", "no_aspects"]
    aspects: list[AspectResult]
    summary: AnalysisSummary
    analyzedAt: str
    processingTimeMs: float


class BulkReviewItem(BaseModel):
    rowNumber: int = Field(ge=1)
    review: str


class BulkAnalyzeRequest(BaseModel):

    reviews: list[BulkReviewItem] = Field(
        min_length=1,
        max_length=20,
    )

    customDictionary: dict[
        str, dict[str, list[str]]
    ] = Field(
        default_factory=dict,
        max_length=MAX_CATEGORIES,
    )


class BulkAnalysisError(BaseModel):

    rowNumber: int

    review: str

    error: str


class BulkAnalysisItem(BaseModel):

    rowNumber: int

    result: AnalyzeResponse


class BulkAnalysisSummary(BaseModel):

    totalReviews: int

    successfulReviews: int

    failedReviews: int

    analyzedReviews: int

    unmatchedReviews: int

    totalAspects: int

    positive: int

    neutral: int

    negative: int


class BulkAnalyzeResponse(BaseModel):

    id: str

    results: list[BulkAnalysisItem]

    errors: list[BulkAnalysisError]

    summary: BulkAnalysisSummary

    analyzedAt: str

    processingTimeMs: float