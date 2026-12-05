"use client";

import {
    Loader2,
    CheckCircle2,
    AlertTriangle,
    Square,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import type { BulkProgress } from "@/types/bulk";

interface BulkProgressProps {
    progress: BulkProgress;
    stopRequested: boolean;
    onStop: () => void;
}

export function BulkProgressCard({
    progress,
    stopRequested,
    onStop,
}: BulkProgressProps) {
    const percentage =
        progress.totalReviews > 0
            ? Math.min(
                100,
                (progress.processedReviews /
                    progress.totalReviews) *
                100
            )
            : 0;

    const isProcessing =
        progress.status === "processing";

    const statusLabels = {
        idle: "Ready",
        processing: "Analyzing Reviews",
        completed: "Processing Completed",
        stopped: "Analysis Stopped",
        failed: "Processing Interrupted",
    };

    const items = [
        {
            title: "Processed",
            value: progress.processedReviews,
            color: "text-blue-600",
        },
        {
            title: "Successful",
            value: progress.successfulReviews,
            color: "text-green-600",
        },
        {
            title: "Failed",
            value: progress.failedReviews,
            color: "text-red-600",
        },
        {
            title: "Unmatched",
            value: progress.unmatchedReviews,
            color: "text-slate-600",
        },
    ];

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between gap-4">

                    <div className="flex items-center gap-3">

                        {isProcessing ? (
                            <Loader2 className="size-6 animate-spin text-blue-600" />
                        ) : progress.status === "completed" ? (
                            <CheckCircle2 className="size-6 text-green-600" />
                        ) : (
                            <AlertTriangle className="size-6 text-amber-600" />
                        )}

                        <div>
                            <CardTitle>
                                {statusLabels[progress.status]}
                            </CardTitle>

                            <CardDescription>
                                Batch {progress.currentBatch} of{" "}
                                {progress.totalBatches}
                            </CardDescription>
                        </div>

                    </div>

                    {isProcessing && (
                        <Button
                            variant="outline"
                            className="text-red-600"
                            disabled={stopRequested}
                            onClick={onStop}
                        >
                            <Square className="mr-2 size-4" />

                            {stopRequested
                                ? "Stopping..."
                                : "Stop Analysis"}
                        </Button>
                    )}

                </div>
            </CardHeader>

            <CardContent className="space-y-6">

                {/* Progress Bar */}

                <div className="space-y-2">

                    <div className="flex items-center justify-between">

                        <p className="text-sm font-medium">
                            {progress.processedReviews.toLocaleString()}
                            {" / "}
                            {progress.totalReviews.toLocaleString()} reviews
                        </p>

                        <p className="font-semibold">
                            {percentage.toFixed(1)}%
                        </p>

                    </div>

                    <div
                        role="progressbar"
                        aria-valuenow={percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Bulk analysis progress"
                        className="h-3 overflow-hidden rounded-full bg-slate-100"
                    >
                        <div
                            className={`h-full rounded-full transition-all duration-300 ${progress.status === "completed"
                                ? "bg-green-500"
                                : progress.status === "failed"
                                    ? "bg-red-500"
                                    : "bg-blue-600"
                                }`}
                            style={{
                                width: `${percentage}%`,
                            }}
                        />
                    </div>

                </div>

                {/* Processing Statistics */}

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                    {items.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-xl border p-4"
                        >
                            <p
                                className={`text-2xl font-bold ${item.color}`}
                            >
                                {item.value.toLocaleString()}
                            </p>

                            <p className="text-sm text-muted-foreground">
                                {item.title}
                            </p>
                        </div>
                    ))}

                </div>

                <div className="flex justify-between text-xs text-muted-foreground">

                    <span>
                        Elapsed time:{" "}
                        {(progress.elapsedTimeMs / 1000).toFixed(1)}s
                    </span>

                    <span>
                        {progress.totalAspects} aspects detected
                    </span>

                </div>

                {stopRequested && isProcessing && (
                    <p className="text-sm text-amber-600">
                        Waiting for the current batch to finish.
                        Completed results will be preserved.
                    </p>
                )}

            </CardContent>
        </Card>
    );
}