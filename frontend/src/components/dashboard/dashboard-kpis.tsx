import {
    MessageSquareText,
    Tags,
    ThumbsUp,
    ThumbsDown,
} from "lucide-react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import type { calculateAnalytics } from "@/lib/analytics";

interface DashboardKpisProps {
    analytics: ReturnType<typeof calculateAnalytics>;
}

export function DashboardKpis({
    analytics,
}: DashboardKpisProps) {
    const items = [
        {
            title: "Total Reviews",
            value: analytics.totalReviews.toLocaleString(),
            description: "Reviews processed",
            icon: MessageSquareText,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Detected Aspects",
            value: analytics.totalAspects.toLocaleString(),
            description: "Aspects extracted",
            icon: Tags,
            color: "bg-violet-50 text-violet-600",
        },
        {
            title: "Positive Sentiment",
            value:
                analytics.totalAspects > 0
                    ? `${analytics.positiveRate.toFixed(1)}%`
                    : "—",
            description: "Positive aspect ratio",
            icon: ThumbsUp,
            color: "bg-green-50 text-green-600",
        },
        {
            title: "Negative Sentiment",
            value:
                analytics.totalAspects > 0
                    ? `${analytics.negativeRate.toFixed(1)}%`
                    : "—",
            description: "Negative aspect ratio",
            icon: ThumbsDown,
            color: "bg-red-50 text-red-600",
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => (
                <Card key={item.title}>
                    <CardContent className="space-y-4 p-5">

                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium">
                                {item.title}
                            </p>

                            <div className={`rounded-xl p-2.5 ${item.color}`}>
                                <item.icon className="size-5" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <p className="text-3xl font-bold tracking-tight">
                                {item.value}
                            </p>

                            <p className="text-xs text-muted-foreground">
                                {item.description}
                            </p>
                        </div>

                    </CardContent>
                </Card>
            ))}
        </div>
    );
}