import type {
    AnalysisResult,
    AspectResult,
    Sentiment,
} from "@/types/analysis";

import type {
    SubcategoryStatistics,
} from "@/types/insights";


export function createStatistics(
    overrides: Partial<SubcategoryStatistics> = {}
): SubcategoryStatistics {

    return {
        category: "Food",
        subcategory: "Temperature",

        total: 6,

        positive: 1,
        neutral: 1,
        negative: 4,

        positiveRate: (1 / 6) * 100,
        neutralRate: (1 / 6) * 100,
        negativeRate: (4 / 6) * 100,

        mentionShare: 100,

        uniqueReviews: 6,
        positiveReviews: 1,
        negativeReviews: 4,

        averageConfidence: 0.9,

        explicitAspects: 6,
        implicitAspects: 0,

        lowConfidenceAspects: 0,
        lowConfidenceRate: 0,

        evidence: [],

        ...overrides,
    };
}


export function createAspect(
    overrides: Partial<AspectResult> = {}
): AspectResult {

    return {
        id: "aspect-1",

        target: "food",

        start: 4,
        end: 8,

        category: "Food",
        subcategory: "Temperature",

        sentiment: "negative",
        confidence: 0.9,

        probabilities: {
            positive: 0.05,
            neutral: 0.05,
            negative: 0.9,
        },

        aspectType: "explicit",
        categorizationMethod: "context_rule",

        ...overrides,
    };
}


export function createReview(
    id: string,
    review: string,
    aspects: AspectResult[] = []
): AnalysisResult {

    function countSentiment(
        sentiment: Sentiment
    ): number {

        return aspects.filter(
            (aspect) => aspect.sentiment === sentiment
        ).length;
    }

    return {
        id,
        review,

        status: aspects.length > 0
            ? "analyzed"
            : "no_aspects",

        aspects,

        summary: {
            totalAspects: aspects.length,
            positive: countSentiment("positive"),
            neutral: countSentiment("neutral"),
            negative: countSentiment("negative"),
        },

        analyzedAt: "2026-12-06T00:00:00.000Z",

        processingTimeMs: 50,
    };
}