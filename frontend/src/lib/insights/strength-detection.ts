import type {
    BusinessStrength,
    InsightEvidence,
    SubcategoryStatistics,
} from "@/types/insights";

import {
    INSIGHT_CONFIG,
} from "@/lib/insights/insight-config";


// ========================================
// Strength Eligibility
// ========================================

export function isBusinessStrength(
    statistics: SubcategoryStatistics
): boolean {

    const config = INSIGHT_CONFIG.strength;

    return (

        statistics.total >=
        config.minMentions &&

        statistics.uniqueReviews >=
        config.minUniqueReviews &&

        statistics.positiveReviews >=
        config.minPositiveReviews &&

        statistics.positiveRate >=
        config.minPositiveRate &&

        statistics.negativeRate <=
        config.maxNegativeRate &&

        statistics.averageConfidence >=
        config.minAverageConfidence &&

        statistics.lowConfidenceRate <=
        config.maxLowConfidenceRate

    );
}


// ========================================
// Strength Score
// ========================================

export function calculateStrengthScore(
    statistics: SubcategoryStatistics
): number {

    const config = INSIGHT_CONFIG.strength;

    const positiveScore =
        statistics.positiveRate;

    const volumeScore =
        Math.min(
            statistics.positiveReviews /
            config.volumeTarget,
            1
        ) * 100;

    const confidenceScore =
        statistics.averageConfidence * 100;

    const score =

        positiveScore *
        config.weights.positiveRate +

        volumeScore *
        config.weights.volume +

        confidenceScore *
        config.weights.confidence;

    return Math.round(score * 100) / 100;
}


// ========================================
// Supporting Evidence
// ========================================

function selectPositiveEvidence(
    evidence: InsightEvidence[]
): InsightEvidence[] {

    const sortedEvidence = evidence

        .filter(
            (item) =>
                item.aspect.sentiment === "positive"
        )

        .sort(
            (a, b) =>
                b.aspect.confidence -
                a.aspect.confidence
        );

    const selected: InsightEvidence[] = [];

    const usedReviewIds = new Set<string>();

    for (const item of sortedEvidence) {

        if (usedReviewIds.has(item.reviewId)) {
            continue;
        }

        selected.push(item);

        usedReviewIds.add(item.reviewId);

        if (
            selected.length >=
            INSIGHT_CONFIG.evidence.maxItems
        ) {
            break;
        }
    }

    return selected;
}


// ========================================
// Business Strength Detection
// ========================================

export function detectBusinessStrengths(
    statistics: SubcategoryStatistics[]
): BusinessStrength[] {

    return statistics

        .filter(isBusinessStrength)

        .map((item): BusinessStrength => ({

            id: JSON.stringify([
                "strength",
                item.category,
                item.subcategory,
            ]),

            type: "strength",

            category: item.category,

            subcategory: item.subcategory,

            title: `Strong performance in ${item.subcategory}`,

            description:
                `${item.positiveRate.toFixed(1)}% ` +
                `of ${item.total} detected mentions ` +
                `about ${item.subcategory.toLowerCase()} ` +
                `were classified as positive, ` +
                `with positive feedback from ` +
                `${item.positiveReviews} review(s).`,

            statistics: item,

            strengthScore:
                calculateStrengthScore(item),

            priorityScore: null,

            priorityLevel: null,

            recommendations: [],

            evidence:
                selectPositiveEvidence(item.evidence),

        }))

        .sort(
            (a, b) =>
                b.strengthScore - a.strengthScore ||

                b.statistics.positiveReviews -
                a.statistics.positiveReviews ||

                a.category.localeCompare(b.category) ||

                a.subcategory.localeCompare(b.subcategory)
        );
}