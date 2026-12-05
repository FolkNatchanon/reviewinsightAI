import {
    BrainCircuit,
    ScanText,
    Tags,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import type { AspectResult } from "@/types/analysis";

import {
    aspectTypeConfig,
    categorizationMethodConfig,
} from "@/lib/aspect";

interface AspectCardProps {
    aspect: AspectResult;
}

const sentimentStyles = {
    positive: {
        label: "Positive",
        badge: "border-green-200 bg-green-50 text-green-700",
        bar: "bg-green-500",
    },

    neutral: {
        label: "Neutral",
        badge: "border-amber-200 bg-amber-50 text-amber-700",
        bar: "bg-amber-500",
    },

    negative: {
        label: "Negative",
        badge: "border-red-200 bg-red-50 text-red-700",
        bar: "bg-red-500",
    },
};

export function AspectCard({ aspect }: AspectCardProps) {
    const sentiment = sentimentStyles[aspect.sentiment];

    const aspectType = aspectTypeConfig[aspect.aspectType];

    const method =
        categorizationMethodConfig[aspect.categorizationMethod];

    const confidence = Math.min(
        100,
        Math.max(0, aspect.confidence * 100)
    );

    const isImplicit = aspect.aspectType === "implicit";

    return (
        <Card className="border-slate-200 shadow-sm">
            <CardContent className="space-y-5 p-5">

                {/* Target and Sentiment */}
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                            {isImplicit ? "Evidence Phrase" : "Aspect Term"}
                        </p>

                        <h3 className="break-words text-lg font-semibold text-slate-900">
                            {aspect.target}
                        </h3>
                    </div>

                    <Badge
                        variant="outline"
                        className={sentiment.badge}
                    >
                        {sentiment.label}
                    </Badge>
                </div>

                {/* Category */}
                <div className="flex items-center gap-2 text-sm">
                    <Tags className="size-4 shrink-0 text-slate-400" />

                    <span className="font-medium text-slate-700">
                        {aspect.category}
                    </span>

                    <span className="text-slate-400">/</span>

                    <span className="text-slate-600">
                        {aspect.subcategory}
                    </span>
                </div>

                {/* Aspect Type and Method */}
                <div className="flex flex-wrap gap-2">
                    <Badge
                        variant="outline"
                        className={aspectType.className}
                        title={aspectType.description}
                    >
                        <ScanText className="mr-1 size-3" />
                        {aspectType.label}
                    </Badge>

                    <Badge
                        variant="outline"
                        className={method.className}
                        title={method.description}
                    >
                        <BrainCircuit className="mr-1 size-3" />
                        {method.label}
                    </Badge>
                </div>

                {/* Sentiment Confidence */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">
                            Sentiment Confidence
                        </span>

                        <span className="font-semibold text-slate-900">
                            {confidence.toFixed(2)}%
                        </span>
                    </div>

                    <div
                        className="h-2 overflow-hidden rounded-full bg-slate-100"
                        role="progressbar"
                        aria-label="Sentiment confidence"
                        aria-valuenow={confidence}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    >
                        <div
                            className={`h-full rounded-full transition-all ${sentiment.bar}`}
                            style={{ width: `${confidence}%` }}
                        />
                    </div>
                </div>

                {/* Implicit Aspect Explanation */}
                {isImplicit && (
                    <div className="rounded-lg border border-violet-100 bg-violet-50/60 p-3">
                        <p className="text-xs leading-relaxed text-violet-700">
                            This aspect was inferred from contextual
                            evidence rather than a directly mentioned
                            aspect term.
                        </p>
                    </div>
                )}

            </CardContent>
        </Card>
    );
}