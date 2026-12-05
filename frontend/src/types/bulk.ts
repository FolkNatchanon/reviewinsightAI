import type { AnalysisResult } from "@/types/analysis";

export type SupportedFileType =
    | "csv"
    | "xlsx"
    | "txt";

export interface ParsedRow {
    rowNumber: number;
    values: Record<string, string>;
}

export interface ParsedFile {
    fileName: string;
    fileType: SupportedFileType;
    fileSize: number;
    columns: string[];
    rows: ParsedRow[];
}

export interface BulkReviewItem {
    rowNumber: number;
    review: string;
}

export interface BulkValidationError {
    rowNumber: number;
    review: string;
    error: string;
}

export interface BulkValidationResult {
    totalRows: number;
    validReviews: BulkReviewItem[];
    invalidReviews: BulkValidationError[];
}

export interface BulkAnalyzeRequest {
    reviews: BulkReviewItem[];
}

export interface BulkAnalysisItem {
    rowNumber: number;
    result: AnalysisResult;
}

export interface BulkAnalysisSummary {
    totalReviews: number;
    successfulReviews: number;
    failedReviews: number;
    analyzedReviews: number;
    unmatchedReviews: number;
    totalAspects: number;
    positive: number;
    neutral: number;
    negative: number;
}

export interface BulkAnalyzeResponse {
    id: string;
    results: BulkAnalysisItem[];
    errors: BulkValidationError[];
    summary: BulkAnalysisSummary;
    analyzedAt: string;
    processingTimeMs: number;
}

export type BulkProcessingStatus =
    | "idle"
    | "processing"
    | "completed"
    | "stopped"
    | "failed";

export interface BulkProgress {
    status: BulkProcessingStatus;

    totalReviews: number;
    processedReviews: number;

    successfulReviews: number;
    failedReviews: number;

    analyzedReviews: number;
    unmatchedReviews: number;

    totalAspects: number;

    positive: number;
    neutral: number;
    negative: number;

    currentBatch: number;
    totalBatches: number;

    elapsedTimeMs: number;
}

export interface BulkProcessingResult {
    progress: BulkProgress;
    results: BulkAnalysisItem[];
    errors: BulkValidationError[];
}