import type {
    AnalysisResult,
} from "@/types/analysis";

import type {
    BusinessStrength,
    BusinessImprovement,
    SubcategoryStatistics,
} from "@/types/insights";

import {
    calculateSubcategoryAnalytics,
} from "@/lib/insights/subcategory-analytics";

import {
    detectBusinessStrengths,
} from "@/lib/insights/strength-detection";

import {
    detectImprovementOpportunities,
} from "@/lib/insights/improvement-detection";

import {
    rankImprovementOpportunities,
} from "@/lib/insights/priority-scoring";

import {
    attachRecommendations,
} from "@/lib/insights/recommendations";


export interface BusinessInsightsResult {
    statistics: SubcategoryStatistics[];
    strengths: BusinessStrength[];
    improvements: BusinessImprovement[];
}


export function generateBusinessInsights(
    results: AnalysisResult[]
): BusinessInsightsResult {

    // 1. Calculate Statistics

    const statistics =
        calculateSubcategoryAnalytics(results);


    // 2. Detect Business Strengths

    const detectedStrengths =
        detectBusinessStrengths(statistics);


    // 3. Detect Improvement Opportunities

    const detectedImprovements =
        detectImprovementOpportunities(statistics);


    // 4. Calculate Priority and Ranking

    const rankedImprovements =
        rankImprovementOpportunities(
            detectedImprovements,
            results.length
        );


    // 5. Attach Recommendations

    const strengths =
        attachRecommendations(detectedStrengths);

    const improvements =
        attachRecommendations(rankedImprovements);


    // 6. Return Final Results

    return {
        statistics,
        strengths,
        improvements,
    };
}