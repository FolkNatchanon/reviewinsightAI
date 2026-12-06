"use client";

import { useMemo } from "react";

import Link from "next/link";

import {
    TrendingUp,
    Target,
    ChartNoAxesCombined,
    Info,
    ArrowRight,
} from "lucide-react";

import {
    PageHeader,
} from "@/components/layout/page-header";

import {
    useAnalysis,
} from "@/contexts/analysis-context";

import {
    generateBusinessInsights,
} from "@/lib/insights/business-insights";

import {
    InsightSummary,
} from "@/components/insights/insight-summary";

import {
    InsightCard,
} from "@/components/insights/insight-card";

import {
    SubcategoryTable,
} from "@/components/insights/subcategory-table";


export default function BusinessInsightsPage() {

    const { results } = useAnalysis();

    const {
        statistics,
        strengths,
        improvements,
    } = useMemo(
        () => generateBusinessInsights(results),
        [results]
    );


    return (

        <div className="min-w-0 space-y-8">

            {/* Page Header */}

            <PageHeader
                title="Business Insights"
                description="Turn customer feedback into actionable business decisions."
            />


            {/* Summary Cards */}

            <InsightSummary
                totalReviews={results.length}
                totalStrengths={strengths.length}
                totalImprovements={improvements.length}
                totalSubcategories={statistics.length}
            />


            {/* Empty Dataset */}

            {results.length === 0 ? (

                <div className="flex flex-col items-center rounded-xl border border-dashed bg-card px-6 py-16 text-center">

                    <div className="rounded-full bg-muted p-4">

                        <ChartNoAxesCombined className="h-8 w-8 text-muted-foreground" />

                    </div>

                    <h2 className="mt-5 text-xl font-semibold">
                        No review data available
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                        Analyze customer reviews to discover business
                        strengths, improvement opportunities, and
                        actionable recommendations.
                    </p>

                    <Link
                        href="/bulk-analysis"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        Analyze Reviews
                        <ArrowRight className="h-4 w-4" />
                    </Link>

                </div>

            ) : (

                <>

                    {/* Business Strengths */}

                    <section className="min-w-0 space-y-4">

                        <div>

                            <div className="flex items-center gap-2">

                                <TrendingUp className="h-5 w-5 shrink-0 text-emerald-600" />

                                <h2 className="text-xl font-semibold">
                                    Business Strengths
                                </h2>

                                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                    {strengths.length}
                                </span>

                            </div>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Areas receiving consistently positive customer feedback.
                            </p>

                        </div>

                        {strengths.length === 0 ? (

                            <div className="rounded-xl border border-dashed bg-card p-10 text-center">

                                <TrendingUp className="mx-auto mb-3 h-7 w-7 text-muted-foreground" />

                                <p className="font-medium">
                                    No business strengths identified
                                </p>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    No topics currently meet the strength
                                    detection thresholds.
                                </p>

                            </div>

                        ) : (

                            <div
                                className={`grid min-w-0 grid-cols-1 gap-4 ${strengths.length > 1
                                    ? "2xl:grid-cols-2"
                                    : ""
                                    }`}
                            >

                                {strengths.map((insight) => (

                                    <InsightCard
                                        key={insight.id}
                                        insight={insight}
                                    />

                                ))}

                            </div>

                        )}

                    </section>


                    {/* Improvement Opportunities */}

                    <section className="min-w-0 space-y-4">

                        <div>

                            <div className="flex items-center gap-2">

                                <Target className="h-5 w-5 shrink-0 text-orange-600" />

                                <h2 className="text-xl font-semibold">
                                    Improvement Opportunities
                                </h2>

                                <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
                                    {improvements.length}
                                </span>

                            </div>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Recurring customer concerns ranked by
                                their calculated priority scores.
                            </p>

                        </div>

                        {improvements.length === 0 ? (

                            <div className="rounded-xl border border-dashed bg-card p-10 text-center">

                                <Target className="mx-auto mb-3 h-7 w-7 text-muted-foreground" />

                                <p className="font-medium">
                                    No improvement opportunities identified
                                </p>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    No topics currently meet the improvement
                                    detection thresholds.
                                </p>

                            </div>

                        ) : (

                            <div
                                className={`grid min-w-0 grid-cols-1 gap-4 ${improvements.length > 1
                                    ? "2xl:grid-cols-2"
                                    : ""
                                    }`}
                            >

                                {improvements.map((insight, index) => (

                                    <InsightCard
                                        key={insight.id}
                                        insight={insight}
                                        rank={index + 1}
                                    />

                                ))}

                            </div>

                        )}

                    </section>


                    {/* Subcategory Analytics */}

                    <SubcategoryTable
                        statistics={statistics}
                        strengths={strengths}
                        improvements={improvements}
                    />


                    {/* Methodology Disclaimer */}

                    <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-4">

                        <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />

                        <div className="space-y-1">

                            <p className="text-sm font-medium">
                                About these insights
                            </p>

                            <p className="text-xs leading-relaxed text-muted-foreground">
                                Business insights are generated from AI-based
                                aspect sentiment analysis and predefined
                                business rules. Strength and priority scores
                                are heuristic indicators, not validated
                                measures of business performance or urgency.
                                Recommendations are rule-based suggestions
                                and should be reviewed alongside the original
                                customer feedback. Model confidence does not
                                guarantee prediction accuracy.
                            </p>

                        </div>

                    </div>

                </>

            )}

        </div>

    );
}