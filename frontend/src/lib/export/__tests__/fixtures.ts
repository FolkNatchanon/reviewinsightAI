import type {
    AnalysisResult,
    AspectResult,
    Sentiment,
} from "@/types/analysis";


function createReview(
    id: number,
    review: string,
    target: string,
    category: string,
    subcategory: string,
    sentiment: Sentiment
): AnalysisResult {

    const start = review.indexOf(target);

    const aspect: AspectResult = {

        id: `aspect-${id}`,

        target,

        start,

        end: start + target.length,

        category,

        subcategory,

        sentiment,

        confidence: 0.95,

        probabilities: {
            positive: sentiment === "positive" ? 0.95 : 0.025,
            neutral: sentiment === "neutral" ? 0.95 : 0.025,
            negative: sentiment === "negative" ? 0.95 : 0.025,
        },

        aspectType: "explicit",

        categorizationMethod: "context_rule",

    };

    return {

        id: `review-${id}`,

        review,

        status: "analyzed",

        aspects: [aspect],

        summary: {
            totalAspects: 1,
            positive: sentiment === "positive" ? 1 : 0,
            neutral: sentiment === "neutral" ? 1 : 0,
            negative: sentiment === "negative" ? 1 : 0,
        },

        analyzedAt: "2026-12-06T10:00:00.000Z",

        processingTimeMs: 42.5,

    };

}


export const unmatchedReview: AnalysisResult = {

    id: "review-11",

    review: "I visited yesterday.",

    status: "no_aspects",

    aspects: [],

    summary: {
        totalAspects: 0,
        positive: 0,
        neutral: 0,
        negative: 0,
    },

    analyzedAt: "2026-12-06T10:00:00.000Z",

    processingTimeMs: 10.5,

};


export const mockResults: AnalysisResult[] = [

    // Positive Food / Taste

    createReview(
        1, "The food was delicious.",
        "food", "Food", "Taste", "positive"
    ),

    createReview(
        2, "The pizza was tasty.",
        "pizza", "Food", "Taste", "positive"
    ),

    createReview(
        3, "The pasta was delicious.",
        "pasta", "Food", "Taste", "positive"
    ),

    createReview(
        4, "The burger tasted great.",
        "burger", "Food", "Taste", "positive"
    ),

    createReview(
        5, "The dessert was amazing.",
        "dessert", "Food", "Taste", "positive"
    ),


    // Negative Food / Temperature

    createReview(
        6, "The food was cold.",
        "food", "Food", "Temperature", "negative"
    ),

    createReview(
        7, "The pizza was cold.",
        "pizza", "Food", "Temperature", "negative"
    ),

    createReview(
        8, "The soup was cold.",
        "soup", "Food", "Temperature", "negative"
    ),

    createReview(
        9, "The pasta was cold.",
        "pasta", "Food", "Temperature", "negative"
    ),

    createReview(
        10, "The coffee was lukewarm.",
        "coffee", "Food", "Temperature", "neutral"
    ),


    // Unmatched Review

    unmatchedReview,

];