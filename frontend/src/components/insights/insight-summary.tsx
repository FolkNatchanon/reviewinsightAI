import {
    MessageSquare,
    TrendingUp,
    Target,
    Layers,
} from "lucide-react";

interface InsightSummaryProps {
    totalReviews: number;
    totalStrengths: number;
    totalImprovements: number;
    totalSubcategories: number;
}

export function InsightSummary({
    totalReviews,
    totalStrengths,
    totalImprovements,
    totalSubcategories,
}: InsightSummaryProps) {

    const items = [
        {
            label: "Total Reviews",
            value: totalReviews,
            icon: MessageSquare,
            color: "text-blue-600",
            background: "bg-blue-50",
        },
        {
            label: "Business Strengths",
            value: totalStrengths,
            icon: TrendingUp,
            color: "text-emerald-600",
            background: "bg-emerald-50",
        },
        {
            label: "Improvement Opportunities",
            value: totalImprovements,
            icon: Target,
            color: "text-orange-600",
            background: "bg-orange-50",
        },
        {
            label: "Analyzed Subcategories",
            value: totalSubcategories,
            icon: Layers,
            color: "text-violet-600",
            background: "bg-violet-50",
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {items.map((item) => {

                const Icon = item.icon;

                return (
                    <div
                        key={item.label}
                        className="rounded-xl border bg-card p-5 shadow-sm"
                    >
                        <div className="flex items-start justify-between gap-3">

                            <p className="text-sm font-medium text-muted-foreground">
                                {item.label}
                            </p>

                            <div className={`rounded-lg p-2 ${item.background}`}>
                                <Icon className={`h-5 w-5 ${item.color}`} />
                            </div>

                        </div>

                        <p className="mt-3 text-3xl font-bold tabular-nums">
                            {item.value.toLocaleString()}
                        </p>

                    </div>
                );
            })}

        </div>
    );
}