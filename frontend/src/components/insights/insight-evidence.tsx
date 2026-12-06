import {
    ChevronDown,
    Quote,
} from "lucide-react";

import type {
    InsightEvidence as EvidenceItem,
} from "@/types/insights";

interface InsightEvidenceProps {
    evidence: EvidenceItem[];
}

export function InsightEvidence({
    evidence,
}: InsightEvidenceProps) {

    if (evidence.length === 0) {
        return null;
    }

    return (
        <details className="group rounded-lg border bg-muted/30">

            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 p-4">

                <div className="flex items-center gap-2">

                    <Quote className="h-4 w-4 text-muted-foreground" />

                    <span className="text-sm font-medium">
                        Supporting Evidence ({evidence.length})
                    </span>

                </div>

                <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />

            </summary>

            <div className="space-y-3 px-4 pb-4">

                {evidence.map((item) => {

                    const sentiment = item.aspect.sentiment;

                    const sentimentColor =
                        sentiment === "positive"
                            ? "bg-emerald-100 text-emerald-700"
                            : sentiment === "negative"
                                ? "bg-red-100 text-red-700"
                                : "bg-slate-100 text-slate-700";

                    return (
                        <div
                            key={`${item.reviewId}-${item.aspect.id}`}
                            className="rounded-lg border bg-card p-4"
                        >

                            <blockquote className="break-words text-sm leading-relaxed">
                                &ldquo;{item.review}&rdquo;
                            </blockquote>

                            <div className="mt-3 flex flex-wrap items-center gap-2">

                                <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${sentimentColor}`}>
                                    {sentiment}
                                </span>

                                <span className="rounded-full bg-muted px-2.5 py-1 text-xs">
                                    Target: {item.aspect.target}
                                </span>

                                <span className="text-xs text-muted-foreground">
                                    Confidence: {(item.aspect.confidence * 100).toFixed(1)}%
                                </span>

                            </div>

                        </div>
                    );
                })}

            </div>

        </details>
    );
}