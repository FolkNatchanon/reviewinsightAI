import {
    TrendingUp,
    Target,
    CheckCircle2,
    Lightbulb,
} from "lucide-react";

import type {
    BusinessStrength,
    BusinessImprovement,
} from "@/types/insights";

import {
    SentimentBar,
} from "@/components/insights/sentiment-bar";

import {
    InsightEvidence,
} from "@/components/insights/insight-evidence";

interface InsightCardProps {
    insight: BusinessStrength | BusinessImprovement;
    rank?: number;
}

function getPriorityStyle(level: string | null) {

    switch (level) {

        case "critical":
            return "bg-red-100 text-red-800";

        case "high":
            return "bg-orange-100 text-orange-700";

        case "medium":
            return "bg-amber-100 text-amber-700";

        case "low":
            return "bg-slate-100 text-slate-700";

        default:
            return "bg-muted text-muted-foreground";
    }
}

export function InsightCard({
    insight,
    rank,
}: InsightCardProps) {

    const isStrength = insight.type === "strength";

    const statistics = insight.statistics;

    const score = isStrength
        ? insight.strengthScore
        : insight.priorityScore;

    const sentimentRate = isStrength
        ? statistics.positiveRate
        : statistics.negativeRate;

    const sentimentReviews = isStrength
        ? statistics.positiveReviews
        : statistics.negativeReviews;

    const Icon = isStrength
        ? TrendingUp
        : Target;

    return (
        <article className="space-y-5 rounded-xl border bg-card p-5 shadow-sm sm:p-6">

            {/* Header */}

            <div className="flex flex-wrap items-start justify-between gap-4">

                <div className="flex min-w-0 flex-1 items-start gap-3">

                    <div
                        className={`shrink-0 rounded-lg p-3 ${isStrength
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-orange-50 text-orange-600"
                            }`}
                    >
                        <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 space-y-1">

                        <p className="text-xs font-medium text-muted-foreground">
                            {rank !== undefined && `Rank #${rank} · `}
                            {insight.category} / {insight.subcategory}
                        </p>

                        <h3 className="break-words text-lg font-semibold">
                            {insight.title}
                        </h3>

                        {!isStrength && insight.priorityLevel && (

                            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${getPriorityStyle(insight.priorityLevel)}`}>
                                {insight.priorityLevel} Priority
                            </span>

                        )}

                    </div>

                </div>

                <div className="shrink-0 text-right">

                    <p className={`text-3xl font-bold tabular-nums ${isStrength
                        ? "text-emerald-600"
                        : "text-orange-600"
                        }`}>
                        {score === null ? "—" : score.toFixed(2)}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        {isStrength ? "Strength Score" : "Priority Score"}
                    </p>

                </div>

            </div>


            {/* Description */}

            <p className="text-sm leading-relaxed text-muted-foreground">
                {insight.description}
            </p>


            {/* Statistics */}

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                <div className="rounded-lg bg-muted/50 p-3">

                    <p className="text-xs text-muted-foreground">
                        {isStrength ? "Positive Rate" : "Negative Rate"}
                    </p>

                    <p className={`mt-1 text-xl font-semibold ${isStrength
                        ? "text-emerald-600"
                        : "text-red-600"
                        }`}>
                        {sentimentRate.toFixed(1)}%
                    </p>

                </div>

                <div className="rounded-lg bg-muted/50 p-3">

                    <p className="text-xs text-muted-foreground">
                        {isStrength ? "Positive Reviews" : "Negative Reviews"}
                    </p>

                    <p className="mt-1 text-xl font-semibold">
                        {sentimentReviews}
                    </p>

                </div>

                <div className="rounded-lg bg-muted/50 p-3">

                    <p className="text-xs text-muted-foreground">
                        Total Mentions
                    </p>

                    <p className="mt-1 text-xl font-semibold">
                        {statistics.total}
                    </p>

                </div>

                <div className="rounded-lg bg-muted/50 p-3">

                    <p className="text-xs text-muted-foreground">
                        Avg. Confidence
                    </p>

                    <p className="mt-1 text-xl font-semibold">
                        {(statistics.averageConfidence * 100).toFixed(1)}%
                    </p>

                </div>

            </div>


            {/* Sentiment Distribution */}

            <SentimentBar
                positive={statistics.positive}
                neutral={statistics.neutral}
                negative={statistics.negative}
            />


            {/* Recommendations */}

            {insight.recommendations.length > 0 && (

                <div className="space-y-3 border-t pt-5">

                    <div className="flex items-center gap-2">

                        <Lightbulb className="h-4 w-4 text-amber-500" />

                        <h4 className="text-sm font-semibold">
                            Recommended Actions
                        </h4>

                    </div>

                    <ul className="space-y-3">

                        {insight.recommendations.map((recommendation) => (

                            <li
                                key={recommendation}
                                className="flex items-start gap-2 text-sm leading-relaxed"
                            >

                                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${isStrength
                                    ? "text-emerald-600"
                                    : "text-muted-foreground"
                                    }`} />

                                <span>{recommendation}</span>

                            </li>

                        ))}

                    </ul>

                </div>

            )}


            {/* Supporting Evidence */}

            <InsightEvidence evidence={insight.evidence} />

        </article>
    );
}