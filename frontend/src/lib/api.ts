import type { AnalysisResult } from "@/types/analysis";

import type {
    BulkReviewItem,
    BulkAnalyzeResponse,
} from "@/types/bulk";

import type {
    CustomDictionary,
} from "@/types/categories";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function analyzeReview(
    review: string,
    customDictionary: CustomDictionary = {}
): Promise<AnalysisResult> {
    if (!API_URL) {
        throw new Error("Backend API URL is not configured.");
    }

    const response = await fetch(
        `${API_URL}/api/analyze`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                review,
                customDictionary,
            }),

            signal: AbortSignal.timeout(30000),
        }
    );

    if (!response.ok) {
        const error = await response.json().catch(() => null);

        throw new Error(
            typeof error?.detail === "string"
                ? error.detail
                : `Analysis failed (${response.status})`
        );
    }

    return response.json();
}

export async function analyzeBulkReviews(
    reviews: BulkReviewItem[],
    customDictionary: CustomDictionary = {}
): Promise<BulkAnalyzeResponse> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
        throw new Error(
            "API URL is not configured."
        );
    }

    const response = await fetch(
        `${apiUrl}/api/analyze/bulk`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                reviews,
                customDictionary,
            }),

            signal: AbortSignal.timeout(120000),
        }
    );

    if (!response.ok) {
        const error = await response
            .json()
            .catch(() => null);

        throw new Error(
            typeof error?.detail === "string"
                ? error.detail
                : `Bulk analysis failed (${response.status})`
        );
    }

    return response.json();
}