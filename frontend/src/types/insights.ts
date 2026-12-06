import type {
    AspectResult,
} from "@/types/analysis";

export interface InsightEvidence {
    reviewId: string;
    review: string;
    aspect: AspectResult;
    analyzedAt: string;
}

export interface SubcategoryStatistics {
    category: string;
    subcategory: string;

    total: number;

    positive: number;
    neutral: number;
    negative: number;

    positiveRate: number;
    neutralRate: number;
    negativeRate: number;

    mentionShare: number;

    uniqueReviews: number;
    negativeReviews: number;
    positiveReviews: number;

    averageConfidence: number;

    explicitAspects: number;
    implicitAspects: number;

    lowConfidenceAspects: number;
    lowConfidenceRate: number;

    evidence: InsightEvidence[];
}

export type InsightType =
    | "strength"
    | "improvement"
    | "observation";

export type PriorityLevel =
    | "critical"
    | "high"
    | "medium"
    | "low";

export interface BusinessInsight {
    id: string;

    type: InsightType;

    category: string;
    subcategory: string;

    title: string;
    description: string;

    statistics: SubcategoryStatistics;

    priorityScore: number | null;
    priorityLevel: PriorityLevel | null;

    recommendations: string[];

    evidence: InsightEvidence[];
}

export interface BusinessStrength
    extends BusinessInsight {

    type: "strength";

    strengthScore: number;
}

export interface BusinessImprovement
    extends BusinessInsight {

    type: "improvement";

    strengthScore: null;

    priorityBreakdown?: PriorityBreakdown;
}


export interface PriorityBreakdown {
    negativeRate: number;
    volumeScore: number;
    affectedRate: number;

    negativeRateContribution: number;
    volumeContribution: number;
    affectedRateContribution: number;
}