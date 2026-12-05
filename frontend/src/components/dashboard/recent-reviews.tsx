import { History } from "lucide-react";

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
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import type { calculateAnalytics } from "@/lib/analytics";

interface RecentReviewsProps {
    analytics: ReturnType<typeof calculateAnalytics>;
}

export function RecentReviews({
    analytics,
}: RecentReviewsProps) {
    const reviews = analytics.recentReviews;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <History className="size-5 text-blue-600" />
                    Recent Reviews
                </CardTitle>

                <CardDescription>
                    Latest customer reviews processed by ReviewInsight AI
                </CardDescription>
            </CardHeader>

            <CardContent>
                {reviews.length === 0 ? (
                    <div className="flex h-[180px] items-center justify-center text-sm text-muted-foreground">
                        No reviews have been analyzed yet.
                    </div>
                ) : (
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
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {reviews.map((result) => (
                                    <TableRow key={result.id}>
                                        <TableCell>
                                            <p
                                                className="max-w-[350px] truncate text-sm"
                                                title={result.review}
                                            >
                                                {result.review}
                                            </p>
                                        </TableCell>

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

                                        <TableCell className="text-center font-medium">
                                            {result.summary.totalAspects}
                                        </TableCell>

                                        <TableCell className="text-center font-medium text-green-600">
                                            {result.summary.positive}
                                        </TableCell>

                                        <TableCell className="text-center font-medium text-amber-600">
                                            {result.summary.neutral}
                                        </TableCell>

                                        <TableCell className="text-center font-medium text-red-600">
                                            {result.summary.negative}
                                        </TableCell>

                                        <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                                            {new Date(
                                                result.analyzedAt
                                            ).toLocaleString()}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}