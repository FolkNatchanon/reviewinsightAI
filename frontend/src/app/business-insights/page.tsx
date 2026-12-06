"use client";

import { useMemo } from "react";

import {
    PageHeader,
} from "@/components/layout/page-header";

import {
    useAnalysis,
} from "@/contexts/analysis-context";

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


export default function BusinessInsightsPage() {

    const { results } = useAnalysis();

    const statistics = useMemo(
        () => calculateSubcategoryAnalytics(results),
        [results]
    );

    const strengths = useMemo(
        () => detectBusinessStrengths(statistics),
        [statistics]
    );

    const improvements = useMemo(() => {

        const detectedImprovements =
            detectImprovementOpportunities(
                statistics
            );

        return rankImprovementOpportunities(
            detectedImprovements,
            results.length
        );

    }, [statistics, results.length]);

    return (
        <div className="space-y-6">

            <PageHeader
                title="Business Insights"
                description="Discover business strengths and improvement opportunities."
            />

            {/* Business Strengths Preview */}

            <div className="rounded-xl border bg-white p-6">

                <h2 className="mb-4 text-lg font-semibold">
                    Business Strengths — Development Preview
                </h2>

                <p className="mb-4 text-sm text-slate-500">
                    Detected strengths: {strengths.length}
                </p>

                {strengths.length === 0 ? (

                    <div className="rounded-lg border border-dashed p-8 text-center">

                        <p className="font-medium">
                            No business strengths identified
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            More positive feedback or stronger
                            supporting evidence may be needed.
                        </p>

                    </div>

                ) : (

                    <pre className="max-h-[650px] overflow-auto whitespace-pre-wrap rounded-lg bg-slate-100 p-4 text-xs">

                        {JSON.stringify(strengths, null, 2)}

                    </pre>

                )}

            </div>


            {/* Improvement Opportunities Preview */}

            <div className="rounded-xl border bg-white p-6">

                <h2 className="mb-4 text-lg font-semibold">
                    Improvement Opportunities — Development Preview
                </h2>

                <p className="mb-4 text-sm text-slate-500">
                    Detected improvements: {improvements.length}
                </p>

                {improvements.length === 0 ? (

                    <div className="rounded-lg border border-dashed p-8 text-center">

                        <p className="font-medium">
                            No improvement opportunities identified
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            More negative feedback or stronger
                            supporting evidence may be needed.
                        </p>

                    </div>

                ) : (

                    <pre className="max-h-[650px] overflow-auto whitespace-pre-wrap rounded-lg bg-slate-100 p-4 text-xs">

                        {JSON.stringify(improvements, null, 2)}

                    </pre>

                )}

            </div>


            {/* Subcategory Analytics Preview */}

            <div className="rounded-xl border bg-white p-6">

                <h2 className="mb-4 text-lg font-semibold">
                    Subcategory Analytics — Development Preview
                </h2>

                <p className="mb-4 text-sm text-slate-500">
                    Total subcategories: {statistics.length}
                </p>

                <pre className="max-h-[650px] overflow-auto whitespace-pre-wrap rounded-lg bg-slate-100 p-4 text-xs">

                    {JSON.stringify(statistics, null, 2)}

                </pre>

            </div>

        </div>
    );
}