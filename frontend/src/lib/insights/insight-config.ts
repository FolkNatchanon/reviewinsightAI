export const INSIGHT_CONFIG = {

    strength: {
        minMentions: 5,
        minUniqueReviews: 3,
        minPositiveReviews: 3,
        minPositiveRate: 70,
        maxNegativeRate: 20,
        minAverageConfidence: 0.7,
        maxLowConfidenceRate: 30,

        volumeTarget: 20,

        weights: {
            positiveRate: 0.5,
            volume: 0.3,
            confidence: 0.2,
        },
    },

    improvement: {
        minMentions: 5,
        minUniqueReviews: 5,
        minNegativeReviews: 3,
        minNegativeRate: 40,
        minAverageConfidence: 0.7,
        maxLowConfidenceRate: 30,
    },

    evidence: {
        maxItems: 3,
    },

} as const;