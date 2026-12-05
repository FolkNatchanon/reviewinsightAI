"use client";

import {
    Eye,
    Trash2,
    SearchX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import type { AnalysisResult } from "@/types/analysis";

interface ExplorerTableProps {
    results: AnalysisResult[];
    onView: (result: AnalysisResult) => void;
    onDelete: (id: string) => void;
}

export function ExplorerTable({
    results,
    onView,
    onDelete,
}: ExplorerTableProps) {
    if (results.length === 0) {
        return (
            <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 text-center">

                <SearchX className="size-10 text-muted-foreground" />

                <h3 className="font-semibold">
                    No reviews found
                </h3>

                <p className="text-sm text-muted-foreground">
                    Analyze a review or adjust your filters.
                </p>

            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Review</TableHead>
                        <TableHead>Status</TableHead>

                        <TableHead className="text-center">
                            Aspects
                        </TableHead>

                        <TableHead className="text-center">
                            Positive
                        </TableHead>

                        <TableHead className="text-center">
                            Neutral
                        </TableHead>

                        <TableHead className="text-center">
                            Negative
                        </TableHead>

                        <TableHead>Analyzed At</TableHead>

                        <TableHead className="text-right">
                            Actions
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {results.map((result) => (
                        <TableRow key={result.id}>

                            {/* Review */}

                            <TableCell>
                                <p
                                    className="max-w-[300px] truncate font-medium"
                                    title={result.review}
                                >
                                    {result.review}
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    {result.review.length} characters
                                </p>
                            </TableCell>

                            {/* Status */}

                            <TableCell>
                                <Badge
                                    variant="outline"
                                    className={
                                        result.status === "analyzed"
                                            ? "bg-green-50 text-green-700"
                                            : "bg-slate-100 text-slate-600"
                                    }
                                >
                                    {result.status === "analyzed"
                                        ? "Analyzed"
                                        : "No Aspects"}
                                </Badge>
                            </TableCell>

                            {/* Total Aspects */}

                            <TableCell className="text-center font-semibold">
                                {result.summary.totalAspects}
                            </TableCell>

                            {/* Sentiment Counts */}

                            <TableCell className="text-center font-semibold text-green-600">
                                {result.summary.positive}
                            </TableCell>

                            <TableCell className="text-center font-semibold text-amber-600">
                                {result.summary.neutral}
                            </TableCell>

                            <TableCell className="text-center font-semibold text-red-600">
                                {result.summary.negative}
                            </TableCell>

                            {/* Date */}

                            <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                                {new Date(
                                    result.analyzedAt
                                ).toLocaleString()}
                            </TableCell>

                            {/* Actions */}

                            <TableCell>
                                <div className="flex justify-end gap-1">

                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        title="View review"
                                        aria-label="View review"
                                        onClick={() => onView(result)}
                                    >
                                        <Eye className="size-4" />
                                    </Button>

                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        title="Delete review"
                                        aria-label="Delete review"
                                        className="text-red-600 hover:text-red-700"
                                        onClick={() => onDelete(result.id)}
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>

                                </div>
                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}