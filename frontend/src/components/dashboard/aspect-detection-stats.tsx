import {
    ScanText,
    BrainCircuit,
    ChartPie,
    AlertTriangle,
} from "lucide-react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import {
    LOW_CONFIDENCE_THRESHOLD,
    type DashboardAnalytics,
} from "@/lib/analytics";

interface AspectDetectionStatsProps {
    analytics: DashboardAnalytics;
}

export function AspectDetectionStats({
    analytics,
}: AspectDetectionStatsProps) {

    const stats = [
        {
            title: "Explicit Aspects",
            value: analytics.explicitAspects.toLocaleString(),
            description: "Directly mentioned aspects",
            icon: ScanText,
            iconClass: "bg-blue-50 text-blue-600",
        },
        {
            title: "Implicit Aspects",
            value: analytics.implicitAspects.toLocaleString(),
            description: "Aspects inferred from evidence",
            icon: BrainCircuit,
            iconClass: "bg-violet-50 text-violet-600",
        },
        {
            title: "Implicit Aspect Rate",
            value:
                analytics.totalAspects > 0
                    ? `${analytics.implicitAspectRate.toFixed(1)}%`
                    : "—",
            description: "Share of detected aspects",
            icon: ChartPie,
            iconClass: "bg-indigo-50 text-indigo-600",
        },
        {
            title: "Low Confidence",
            value: analytics.lowConfidenceAspects.toLocaleString(),
            description:
                `Sentiment confidence below ${LOW_CONFIDENCE_THRESHOLD * 100
                }%`,
            icon: AlertTriangle,
            iconClass: "bg-amber-50 text-amber-600",
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <Card
                        key={stat.title}
                        className="border-slate-200 shadow-sm"
                    >
                        <CardContent className="space-y-4 p-5">

                            <div className="flex items-center justify-between gap-3">

                                <p className="text-sm font-medium text-slate-600">
                                    {stat.title}
                                </p>

                                <div
                                    className={`rounded-lg p-2 ${stat.iconClass}`}
                                >
                                    <Icon className="size-5" />
                                </div>

                            </div>

                            <div>
                                <p className="text-3xl font-bold tracking-tight text-slate-900">
                                    {stat.value}
                                </p>

                                <p className="mt-2 text-xs text-slate-500">
                                    {stat.description}
                                </p>
                            </div>

                        </CardContent>
                    </Card>
                );
            })}

        </div>
    );
}