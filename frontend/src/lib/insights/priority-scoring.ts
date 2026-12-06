import type {
    BusinessImprovement,
    PriorityLevel,
    PriorityBreakdown,
    SubcategoryStatistics,
} from "@/types/insights";

import {
    INSIGHT_CONFIG,
} from "@/lib/insights/insight-config";


// ========================================
// Utility Functions
// ========================================

function clampScore(value: number): number {

    if (!Number.isFinite(value)) {
        return 0;
    }

    return Math.min(
        Math.max(value, 0),
        100
    );
}


function roundScore(value: number): number {

    return Math.round(value * 100) / 100;
}


// ========================================
// Priority Level
// ========================================

export function getPriorityLevel(
    score: number
): PriorityLevel {

    const levels =
        INSIGHT_CONFIG.priority.levels;

    if (score >= levels.critical) {
        return "critical";
    }

    if (score >= levels.high) {
        return "high";
    }

    if (score >= levels.medium) {
        return "medium";
    }

    return "low";
}


// ========================================
// Calculate Priority Score
// ========================================

export function calculatePriorityScore(
    statistics: SubcategoryStatistics,
    totalReviews: number
): {
    score: number;
    level: PriorityLevel;
    breakdown: PriorityBreakdown;
} {

    const config = INSIGHT_CONFIG.priority;

    const negativeRate = clampScore(
        statistics.negativeRate
    );

    const volumeScore = clampScore(
        (
            statistics.negativeReviews /
            config.volumeTarget
        ) * 100
    );

    const affectedRate = totalReviews > 0

        ? clampScore(
            (
                statistics.negativeReviews /
                totalReviews
            ) * 100
        )

        : 0;


    // Weighted Contributions

    const negativeRateContribution =
        negativeRate *
        config.weights.negativeRate;

    const volumeContribution =
        volumeScore *
        config.weights.volume;

    const affectedRateContribution =
        affectedRate *
        config.weights.affectedRate;


    // Final Priority Score

    const score = roundScore(
        clampScore(
            negativeRateContribution +
            volumeContribution +
            affectedRateContribution
        )
    );


    return {

        score,

        level: getPriorityLevel(score),

        breakdown: {

            negativeRate:
                roundScore(negativeRate),

            volumeScore:
                roundScore(volumeScore),

            affectedRate:
                roundScore(affectedRate),

            negativeRateContribution:
                roundScore(
                    negativeRateContribution
                ),

            volumeContribution:
                roundScore(
                    volumeContribution
                ),

            affectedRateContribution:
                roundScore(
                    affectedRateContribution
                ),
        },
    };
}


// ========================================
// Apply Priority Scoring
// ========================================

export function rankImprovementOpportunities(
    improvements: BusinessImprovement[],
    totalReviews: number
): BusinessImprovement[] {

    return improvements

        .map((improvement) => {

            const priority =
                calculatePriorityScore(
                    improvement.statistics,
                    totalReviews
                );

            return {

                ...improvement,

                priorityScore:
                    priority.score,

                priorityLevel:
                    priority.level,

                priorityBreakdown:
                    priority.breakdown,
            };
        })

        .sort(
            (a, b) =>

                b.priorityScore -
                a.priorityScore ||

                b.statistics.negativeReviews -
                a.statistics.negativeReviews ||

                b.statistics.negativeRate -
                a.statistics.negativeRate ||

                a.category.localeCompare(
                    b.category
                ) ||

                a.subcategory.localeCompare(
                    b.subcategory
                )
        );
}