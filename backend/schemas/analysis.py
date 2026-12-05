from typing import Literal

from pydantic import BaseModel, Field, model_validator


Sentiment = Literal["positive", "neutral", "negative"]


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

    sentiment: Sentiment

    confidence: float = Field(ge=0, le=1)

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