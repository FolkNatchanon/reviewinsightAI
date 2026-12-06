import type {
    BusinessImprovement,
    InsightEvidence,
    SubcategoryStatistics,
} from "@/types/insights";

import {
    INSIGHT_CONFIG,
} from "@/lib/insights/insight-config";


// ========================================
// Improvement Eligibility
// ========================================

export function isBusinessImprovement(
    statistics: SubcategoryStatistics
): boolean {

    const config = INSIGHT_CONFIG.improvement;

    return (

        statistics.total >=
        config.minMentions &&

        statistics.uniqueReviews >=
        config.minUniqueReviews &&

        statistics.negativeReviews >=
        config.minNegativeReviews &&

        statistics.negativeRate >=
        config.minNegativeRate &&

        statistics.averageConfidence >=
        config.minAverageConfidence &&

        statistics.lowConfidenceRate <=
        config.maxLowConfidenceRate

    );
}


// ========================================
// Supporting Evidence
// ========================================

function selectNegativeEvidence(
    evidence: InsightEvidence[]
): InsightEvidence[] {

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
// Improvement Opportunity Detection
// ========================================

export function detectImprovementOpportunities(
    statistics: SubcategoryStatistics[]
): BusinessImprovement[] {

    return statistics

        .filter(isBusinessImprovement)

        .map((item): BusinessImprovement => ({

            id: JSON.stringify([
                "improvement",
                item.category,
                item.subcategory,
            ]),

            type: "improvement",

            category: item.category,

            subcategory: item.subcategory,

            title:
                `Improvement needed in ${item.subcategory}`,

            description:
                `${item.negativeRate.toFixed(1)}% ` +
                `of ${item.total} detected mentions ` +
                `about ${item.subcategory.toLowerCase()} ` +
                `were classified as negative, ` +
                `with negative feedback from ` +
                `${item.negativeReviews} review(s).`,

            statistics: item,

            strengthScore: null,

            priorityScore: null,

            priorityLevel: null,

            recommendations: [],

            evidence:
                selectNegativeEvidence(item.evidence),

        }))

        .sort(
            (a, b) =>
                b.statistics.negativeRate -
                a.statistics.negativeRate ||

                b.statistics.negativeReviews -
                a.statistics.negativeReviews ||

                a.category.localeCompare(b.category) ||

                a.subcategory.localeCompare(b.subcategory)
        );
}