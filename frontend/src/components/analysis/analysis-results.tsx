import { Clock, Tags, SearchX } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { AspectCard } from "./aspect-card";
import { HighlightedReview } from "./highlighted-review";

import type { AnalysisResult } from "@/types/analysis";

interface AnalysisResultsProps {
    result: AnalysisResult;
}

export function AnalysisResults({
    result,
}: AnalysisResultsProps) {
    return (
        <Card>

            <CardHeader>
                <div className="flex items-center justify-between gap-2">
                    <CardTitle>Analysis Results</CardTitle>

                    <Badge
                        variant="outline"
                        className={
                            result.status === "analyzed"
                                ? "bg-green-50 text-green-700"
                                : "bg-slate-50 text-slate-700"
                        }
                    >
                        {result.status === "analyzed"
                            ? "Completed"
                            : "No aspects"}
                    </Badge>
                </div>

                <CardDescription>
                    Aspect-level sentiment analysis
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">

                {/* Processing information */}

                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">

                    <div className="flex items-center gap-2">
                        <Tags className="size-4" />
                        {result.summary.totalAspects} aspects detected
                    </div>

                    <div className="flex items-center gap-2">
                        <Clock className="size-4" />
                        {result.processingTimeMs.toFixed(2)} ms
                    </div>

                </div>

                {/* Sentiment summary */}

                <div className="grid grid-cols-3 gap-3">

                    <div className="rounded-lg bg-green-50 p-3 text-center">
                        <p className="text-2xl font-bold text-green-700">
                            {result.summary.positive}
                        </p>

                        <p className="text-xs text-green-700">
                            Positive
                        </p>
                    </div>

                    <div className="rounded-lg bg-amber-50 p-3 text-center">
                        <p className="text-2xl font-bold text-amber-700">
                            {result.summary.neutral}
                        </p>

                        <p className="text-xs text-amber-700">
                            Neutral
                        </p>
                    </div>

                    <div className="rounded-lg bg-red-50 p-3 text-center">
                        <p className="text-2xl font-bold text-red-700">
                            {result.summary.negative}
                        </p>

                        <p className="text-xs text-red-700">
                            Negative
                        </p>
                    </div>

                </div>

                {/* Highlighted review */}

                <div className="space-y-3">

                    <h3 className="text-sm font-semibold">
                        Highlighted Review
                    </h3>

                    <HighlightedReview
                        review={result.review}
                        aspects={result.aspects}
                    />

                </div>

                {/* Detected aspects */}

                <div className="space-y-3">

                    <h3 className="text-sm font-semibold">
                        Detected Aspects
                    </h3>

                    {result.aspects.length === 0 ? (

                        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-8 text-center">

                            <SearchX className="size-8 text-muted-foreground" />

                            <p className="text-sm font-medium">
                                No matching aspects found
                            </p>

                            <p className="text-xs text-muted-foreground">
                                The review contains no aspects recognized
                                by the current extraction dictionary.
                            </p>

                        </div>

                    ) : (

                        result.aspects.map((aspect) => (
                            <AspectCard
                                key={aspect.id}
                                aspect={aspect}
                            />
                        ))

                    )}

                </div>

                <p className="text-xs text-muted-foreground">
                    Confidence scores are model estimates and do not
                    guarantee prediction accuracy.
                </p>

            </CardContent>

        </Card>
    );
}