import {
    FileText,
    CheckCircle2,
    AlertTriangle,
} from "lucide-react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import type {
    BulkValidationResult,
} from "@/types/bulk";

interface ValidationSummaryProps {
    validation: BulkValidationResult;
}

export function ValidationSummary({
    validation,
}: ValidationSummaryProps) {
    const items = [
        {
            title: "Total Rows",
            value: validation.totalRows,
            icon: FileText,
            color: "bg-blue-50 text-blue-700",
        },
        {
            title: "Valid Reviews",
            value: validation.validReviews.length,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-700",
        },
        {
            title: "Invalid Reviews",
            value: validation.invalidReviews.length,
            icon: AlertTriangle,
            color: "bg-red-50 text-red-700",
        },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Data Validation</CardTitle>

                <CardDescription>
                    Review quality checks before analysis.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-3">
                    {items.map((item) => (
                        <div
                            key={item.title}
                            className={`rounded-xl p-4 ${item.color}`}
                        >
                            <item.icon className="mb-3 size-5" />

                            <p className="text-3xl font-bold">
                                {item.value.toLocaleString()}
                            </p>

                            <p className="mt-1 text-sm">
                                {item.title}
                            </p>
                        </div>
                    ))}
                </div>

                {validation.invalidReviews.length > 0 && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4">

                        <p className="font-semibold text-red-700">
                            Validation Issues
                        </p>

                        <div className="mt-3 max-h-[200px] space-y-2 overflow-y-auto">
                            {validation.invalidReviews.map(
                                (item) => (
                                    <p
                                        key={item.rowNumber}
                                        className="text-sm text-red-700"
                                    >
                                        Row {item.rowNumber}:{" "}
                                        {item.error}
                                    </p>
                                )
                            )}
                        </div>

                        <p className="mt-3 text-xs text-red-600">
                            Invalid reviews will be skipped
                            during analysis.
                        </p>

                    </div>
                )}
            </CardContent>
        </Card>
    );
}