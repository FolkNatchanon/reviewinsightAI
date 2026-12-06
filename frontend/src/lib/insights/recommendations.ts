import type {
    BusinessStrength,
    BusinessImprovement,
} from "@/types/insights";

import {
    DEFAULT_RECOMMENDATIONS,
    RECOMMENDATION_RULES,
    type RecommendationRule,
} from "@/lib/insights/recommendation-rules";

type RecommendableInsight =
    | BusinessStrength
    | BusinessImprovement;


// ========================================
// Resolve Recommendation Rule
// ========================================

function resolveRecommendationRule(
    category: string,
    subcategory: string
): RecommendationRule {

    const categoryRules = Object.hasOwn(
        RECOMMENDATION_RULES,
        category
    )
        ? RECOMMENDATION_RULES[category]
        : undefined;

    if (!categoryRules) {
        return DEFAULT_RECOMMENDATIONS;
    }

    if (
        Object.hasOwn(
            categoryRules.subcategories,
            subcategory
        )
    ) {
        return categoryRules.subcategories[subcategory];
    }

    return categoryRules.fallback;
}


// ========================================
// Generate Recommendations
// ========================================

export function generateRecommendations(
    insight: RecommendableInsight
): string[] {

    const rule = resolveRecommendationRule(
        insight.category,
        insight.subcategory
    );

    const recommendations =
        insight.type === "strength"
            ? rule.strength
            : rule.improvement;

    return [...new Set(recommendations)];
}


// ========================================
// Attach Recommendations
// ========================================

export function attachRecommendations<
    T extends RecommendableInsight
>(
    insights: T[]
): T[] {

    return insights.map((insight) => ({
        ...insight,

        recommendations:
            generateRecommendations(insight),
    }));
}