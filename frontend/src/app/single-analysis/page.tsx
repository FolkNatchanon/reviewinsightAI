"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { ReviewInput } from "@/components/analysis/review-input";
import { AnalysisEmptyState } from "@/components/analysis/analysis-empty-state";
import { AnalysisResults } from "@/components/analysis/analysis-results";
import { AnalysisLoading } from "@/components/analysis/analysis-loading";

import { analyzeReview } from "@/lib/api";

import type { AnalysisResult } from "@/types/analysis";

import { useAnalysis } from "@/contexts/analysis-context";

export default function SingleAnalysisPage() {
    const [review, setReview] = useState("");

    const [result, setResult] =
        useState<AnalysisResult | null>(null);

    const [isAnalyzing, setIsAnalyzing] =
        useState(false);

    const [error, setError] = useState("");

    const { addResult } = useAnalysis();

    function handleReviewChange(value: string) {
        setReview(value);
        setError("");
        setResult(null);
    }

    async function handleAnalyze() {
        if (!review.trim() || isAnalyzing) return;

        setIsAnalyzing(true);
        setError("");
        setResult(null);

        try {
            const response = await analyzeReview(review);

            setResult(response);

            addResult(response);

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "An unexpected error occurred."
            );

        } finally {
            setIsAnalyzing(false);
        }
    }

    return (
        <div className="space-y-6">

            <PageHeader
                title="Single Analysis"
                description="Analyze individual customer reviews and identify aspect-level sentiments."
            />

            {error && (
                <div
                    role="alert"
                    className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                    <AlertCircle className="size-5 shrink-0" />

                    <div>
                        <p className="font-semibold">
                            Analysis failed
                        </p>

                        <p>{error}</p>
                    </div>
                </div>
            )}

            <div className="grid items-start gap-6 xl:grid-cols-2">

                <ReviewInput
                    review={review}
                    onReviewChange={handleReviewChange}
                    onAnalyze={handleAnalyze}
                    isAnalyzing={isAnalyzing}
                />

                {isAnalyzing ? (

                    <AnalysisLoading />

                ) : result ? (

                    <AnalysisResults result={result} />

                ) : (

                    <AnalysisEmptyState />

                )}

            </div>

        </div>
    );
}