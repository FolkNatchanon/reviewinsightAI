import {
    ScanSearch,
    CheckCircle2,
    SearchX,
    BrainCircuit,
} from "lucide-react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import type { calculateAnalytics } from "@/lib/analytics";

interface AnalysisCoverageProps {
    analytics: ReturnType<typeof calculateAnalytics>;
}

export function AnalysisCoverage({
    analytics,
}: AnalysisCoverageProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ScanSearch className="size-5 text-blue-600" />
                    Analysis Coverage
                </CardTitle>

                <CardDescription>
                    Aspect detection coverage and model confidence
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* Coverage Rate */}

                <div className="space-y-3">
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                Aspect Detection Rate
                            </p>

                            <p className="mt-1 text-3xl font-bold">
                                {analytics.totalReviews > 0
                                    ? `${analytics.coverageRate.toFixed(1)}%`
                                    : "—"}
                            </p>
                        </div>

                        <span className="text-xs text-muted-foreground">
                            {analytics.analyzedReviews} /{" "}
                            {analytics.totalReviews} reviews
                        </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div
                            className="h-full rounded-full bg-blue-600 transition-all"
                            style={{
                                width: `${analytics.coverageRate}%`,
                            }}
                        />
                    </div>
                </div>

                {/* Review Statistics */}

                <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border bg-green-50/50 p-4">
                        <CheckCircle2 className="mb-3 size-5 text-green-600" />

                        <p className="text-2xl font-bold text-green-700">
                            {analytics.analyzedReviews}
                        </p>

                        <p className="text-xs text-muted-foreground">
                            Reviews with Aspects
                        </p>
                    </div>

                    <div className="rounded-xl border bg-slate-50 p-4">
                        <SearchX className="mb-3 size-5 text-slate-500" />

                        <p className="text-2xl font-bold">
                            {analytics.unmatchedReviews}
                        </p>

                        <p className="text-xs text-muted-foreground">
                            Unmatched Reviews
                        </p>
                    </div>
                </div>

                {/* Average Confidence */}

                <div className="flex items-center justify-between rounded-xl border p-4">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-violet-50 p-3">
                            <BrainCircuit className="size-5 text-violet-600" />
                        </div>

                        <div>
                            <p className="text-sm font-medium">
                                Average Confidence
                            </p>

                            <p className="text-xs text-muted-foreground">
                                Across all detected aspects
                            </p>
                        </div>
                    </div>

                    <p className="text-xl font-bold text-violet-600">
                        {analytics.totalAspects > 0
                            ? `${(analytics.averageConfidence * 100).toFixed(2)}%`
                            : "—"}
                    </p>
                </div>

                <p className="text-xs text-muted-foreground">
                    Detection coverage and model confidence are not
                    measurements of prediction accuracy.
                </p>
            </CardContent>
        </Card>
    );
}