export const IMPROVEMENT_THRESHOLDS = {
    minMentions: 5,
    minUniqueReviews: 5,
    minNegativeReviews: 3,
    minNegativeRate: 40,
    minAverageConfidence: 0.7,
    maxLowConfidenceRate: 30,
} as const;

interface ImprovementStatistics {
    total: number;
    uniqueReviews: number;
    negativeReviews: number;
    negativeRate: number;
    averageConfidence: number;
    lowConfidenceRate: number;
}

export function qualifiesAsImprovement(
    statistics: ImprovementStatistics
): boolean {
    const thresholds = IMPROVEMENT_THRESHOLDS;

    return (
        statistics.total >=
        thresholds.minMentions &&

        statistics.uniqueReviews >=
        thresholds.minUniqueReviews &&

        statistics.negativeReviews >=
        thresholds.minNegativeReviews &&

        statistics.negativeRate >=
        thresholds.minNegativeRate &&

        statistics.averageConfidence >=
        thresholds.minAverageConfidence &&

        statistics.lowConfidenceRate <=
        thresholds.maxLowConfidenceRate
    );
}

interface NegativeEvidence {
    reviewId: string;

    aspect: {
        sentiment: string;
        confidence: number;
    };
}

export function selectNegativeEvidence<
    T extends NegativeEvidence
>(
    evidence: T[],
    limit = 3
): T[] {
    if (limit <= 0) {
        return [];
    }

    const sortedEvidence = evidence
        .filter(
            (item) =>
                item.aspect.sentiment === "negative"
        )
        .sort(
            (a, b) =>
                b.aspect.confidence -
                a.aspect.confidence
        );

    const selected: T[] = [];

    const usedReviewIds = new Set<string>();

    for (const item of sortedEvidence) {
        if (usedReviewIds.has(item.reviewId)) {
            continue;
        }

        selected.push(item);

        usedReviewIds.add(item.reviewId);

        if (selected.length >= limit) {
            break;
        }
    }

    return selected;
}