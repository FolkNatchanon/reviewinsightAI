export type Sentiment = "positive" | "neutral" | "negative";

export type AnalysisStatus = "analyzed" | "no_aspects";

export interface AspectResult {
    id: string;
    target: string;
    start: number;
    end: number;
    category: string;
    subcategory: string;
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