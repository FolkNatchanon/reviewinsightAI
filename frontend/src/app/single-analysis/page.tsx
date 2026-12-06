"use client";

import { useState } from "react";
import {
    AlertCircle,
    Loader2,
    Tags,
} from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { ReviewInput } from "@/components/analysis/review-input";
import { AnalysisEmptyState } from "@/components/analysis/analysis-empty-state";
import { AnalysisResults } from "@/components/analysis/analysis-results";
import { AnalysisLoading } from "@/components/analysis/analysis-loading";

import { analyzeReview } from "@/lib/api";

import type { AnalysisResult } from "@/types/analysis";

import { useAnalysis } from "@/contexts/analysis-context";
import { useCategories } from "@/contexts/category-context";


export default function SingleAnalysisPage() {

    const [review, setReview] = useState("");

    const [result, setResult] =
        useState<AnalysisResult | null>(null);

    const [isAnalyzing, setIsAnalyzing] =
        useState(false);

    const [error, setError] = useState("");

    const { addResult } = useAnalysis();

    const {
        customDictionary,
        customSummary,
        isReady,
        isLoading: isCategoryLoading,
        isSaving: isCategorySaving,
        error: categoryError,
        refreshCategories,
    } = useCategories();


    const categoriesBusy =
        isCategoryLoading || isCategorySaving;

    const canAnalyze =
        isReady && !categoriesBusy;


    // ========================================
    // Review Input
    // ========================================

    function handleReviewChange(value: string) {

        setReview(value);
        setError("");
        setResult(null);

    }


    // ========================================
    // Analyze Review
    // ========================================

    async function handleAnalyze() {

        if (
            !review.trim() ||
            isAnalyzing ||
            !canAnalyze
        ) {
            return;
        }

        setIsAnalyzing(true);
        setError("");
        setResult(null);

        try {

            // Capture the current dictionary

            const dictionarySnapshot =
                structuredClone(customDictionary);

            const response = await analyzeReview(
                review,
                dictionarySnapshot
            );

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


            {/* Category Loading */}

            {categoriesBusy && (

                <div
                    role="status"
                    className="flex items-center gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700"
                >

                    <Loader2 className="size-5 shrink-0 animate-spin" />

                    {isCategorySaving
                        ? "Updating category dictionary..."
                        : "Loading category dictionary..."}

                </div>

            )}


            {/* Category Error */}

            {!isReady && !categoriesBusy && (

                <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                >

                    <div className="flex items-center gap-3">

                        <AlertCircle className="size-5 shrink-0" />

                        <div>

                            <p className="font-semibold">
                                Category dictionary unavailable
                            </p>

                            <p>
                                {categoryError ||
                                    "Please reload the category dictionary before analyzing."}
                            </p>

                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={() => void refreshCategories()}
                        className="rounded-md border border-amber-300 px-3 py-2 font-medium hover:bg-amber-100"
                    >
                        Retry
                    </button>

                </div>

            )}


            {/* Active Custom Dictionary */}

            {isReady &&
                !categoriesBusy &&
                customSummary.totalKeywords > 0 && (

                    <div className="flex items-center gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700">

                        <Tags className="size-5 shrink-0" />

                        <div>

                            <p className="font-semibold">
                                Custom dictionary active
                            </p>

                            <p>
                                {customSummary.totalKeywords} custom keywords
                                will be included in this analysis.
                            </p>

                        </div>

                    </div>

                )}


            {/* Analysis Error */}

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


            {/* Analysis Workspace */}

            <div className="grid items-start gap-6 xl:grid-cols-2">

                <fieldset
                    disabled={!canAnalyze || isAnalyzing}
                    className="min-w-0 disabled:opacity-70"
                >

                    <ReviewInput
                        review={review}
                        onReviewChange={handleReviewChange}
                        onAnalyze={handleAnalyze}
                        isAnalyzing={isAnalyzing}
                    />

                </fieldset>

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