import Link from "next/link";

import {
    LayoutDashboard,
    ListChecks,
    AlertCircle,
} from "lucide-react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
    Table,
    TableHeader,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
} from "@/components/ui/table";

import type {
    BulkProcessingResult,
} from "@/types/bulk";

interface BulkResultsProps {
    result: BulkProcessingResult;
}

export function BulkResults({
    result,
}: BulkResultsProps) {
    const { progress, errors } = result;

    const unprocessed =
        progress.totalReviews -
        progress.processedReviews;

    const sentiments = [
        {
            label: "Positive",
            value: progress.positive,
            color: "bg-green-50 text-green-700",
        },
        {
            label: "Neutral",
            value: progress.neutral,
            color: "bg-amber-50 text-amber-700",
        },
        {
            label: "Negative",
            value: progress.negative,
            color: "bg-red-50 text-red-700",
        },
    ];

    return (
        <div className="space-y-6">

            <Card>
                <CardHeader>
                    <CardTitle>Analysis Results</CardTitle>

                    <CardDescription>
                        Summary of the current bulk analysis session.
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">

                    {/* Summary */}

                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                        <div className="rounded-xl border p-4">
                            <p className="text-3xl font-bold">
                                {progress.successfulReviews}
                            </p>

                            <p className="text-sm text-muted-foreground">
                                Successful Reviews
                            </p>
                        </div>

                        <div className="rounded-xl border p-4">
                            <p className="text-3xl font-bold">
                                {progress.totalAspects}
                            </p>

                            <p className="text-sm text-muted-foreground">
                                Detected Aspects
                            </p>
                        </div>

                        <div className="rounded-xl border p-4">
                            <p className="text-3xl font-bold">
                                {progress.unmatchedReviews}
                            </p>

                            <p className="text-sm text-muted-foreground">
                                Unmatched Reviews
                            </p>
                        </div>

                        <div className="rounded-xl border p-4">
                            <p className="text-3xl font-bold">
                                {unprocessed}
                            </p>

                            <p className="text-sm text-muted-foreground">
                                Unprocessed Reviews
                            </p>
                        </div>

                    </div>

                    {/* Sentiment Summary */}

                    <div className="grid grid-cols-3 gap-3">

                        {sentiments.map((item) => (
                            <div
                                key={item.label}
                                className={`rounded-xl p-4 ${item.color}`}
                            >
                                <p className="text-3xl font-bold">
                                    {item.value}
                                </p>

                                <p className="text-sm">
                                    {item.label}
                                </p>

                                <p className="mt-2 text-xs">
                                    {progress.totalAspects > 0
                                        ? `${(
                                            (item.value /
                                                progress.totalAspects) *
                                            100
                                        ).toFixed(1)}%`
                                        : "—"}
                                </p>
                            </div>
                        ))}

                    </div>

                    {/* Navigation */}

                    <div className="flex flex-wrap gap-3 border-t pt-4">

                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            <LayoutDashboard className="size-4" />
                            View Dashboard
                        </Link>

                        <Link
                            href="/review-explorer"
                            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50"
                        >
                            <ListChecks className="size-4" />
                            Explore Reviews
                        </Link>

                    </div>

                </CardContent>
            </Card>

            {/* Failed Reviews */}

            {errors.length > 0 && (
                <Card>
                    <CardHeader>

                        <CardTitle className="flex items-center gap-2">

                            <AlertCircle className="size-5 text-red-600" />

                            Failed Reviews

                            <Badge
                                variant="outline"
                                className="text-red-600"
                            >
                                {errors.length}
                            </Badge>

                        </CardTitle>

                        <CardDescription>
                            Reviews that could not be processed.
                        </CardDescription>

                    </CardHeader>

                    <CardContent>

                        <div className="max-h-[400px] overflow-auto">

                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Row</TableHead>
                                        <TableHead>Review</TableHead>
                                        <TableHead>Error</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>

                                    {errors.map((item, index) => (
                                        <TableRow
                                            key={`${item.rowNumber}-${index}`}
                                        >
                                            <TableCell>
                                                {item.rowNumber}
                                            </TableCell>

                                            <TableCell>
                                                <p
                                                    className="max-w-[300px] truncate"
                                                    title={item.review}
                                                >
                                                    {item.review || "Empty review"}
                                                </p>
                                            </TableCell>

                                            <TableCell className="whitespace-normal text-sm text-red-600">
                                                {item.error}
                                            </TableCell>

                                        </TableRow>
                                    ))}

                                </TableBody>
                            </Table>

                        </div>

                    </CardContent>
                </Card>
            )}

        </div>
    );
}