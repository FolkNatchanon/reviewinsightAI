export type Sentiment =
    | "positive"
    | "neutral"
    | "negative";

export type AnalysisStatus =
    | "analyzed"
    | "no_aspects";

export type AspectType =
    | "explicit"
    | "implicit";

export type CategorizationMethod =
    | "dictionary"
    | "context_rule"
    | "semantic"
    | "implicit_pattern"
    | "dictionary_fallback"
    | "ambiguous_fallback";

export interface AspectResult {
    id: string;
    target: string;
    start: number;
    end: number;

    category: string;
    subcategory: string;

    aspectType: AspectType;
    categorizationMethod: CategorizationMethod;

    sentiment: Sentiment;
    confidence: number;

    probabilities: Record<Sentiment, number>;
}

export interface AnalysisSummary {
    totalAspects: number;
    positive: number;
    neutral: number;
    negative: number;
}

export interface AnalysisResult {
    id: string;
    review: string;
    status: AnalysisStatus;

    aspects: AspectResult[];
    summary: AnalysisSummary;

    analyzedAt: string;
    processingTimeMs: number;
}