"use client";

import {
    PieChart,
    Pie,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import type {
    DashboardAnalytics,
} from "@/lib/analytics";

interface AspectTypeChartProps {
    analytics: DashboardAnalytics;
}

export function AspectTypeChart({
    analytics,
}: AspectTypeChartProps) {

    const data = analytics.aspectTypeDistribution;

    return (
        <Card className="min-w-0 border-slate-200 shadow-sm">

            <CardHeader>
                <CardTitle>
                    Aspect Type Distribution
                </CardTitle>

                <CardDescription>
                    Directly mentioned and inferred aspects
                </CardDescription>
            </CardHeader>

            <CardContent>

                {analytics.totalAspects === 0 ? (

                    <div className="flex h-[260px] items-center justify-center text-sm text-slate-500">
                        No aspect data available
                    </div>

                ) : (

                    <>
                        <div className="relative h-[240px] w-full min-w-0">

                            <ResponsiveContainer
                                width="100%"
                                height="100%"
                                minWidth={0}
                            >
                                <PieChart>

                                    <Pie
                                        data={data}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={65}
                                        outerRadius={95}
                                        paddingAngle={3}
                                        stroke="none"
                                    />

                                    <Tooltip />

                                </PieChart>
                            </ResponsiveContainer>

                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

                                <p className="text-3xl font-bold text-slate-900">
                                    {analytics.totalAspects.toLocaleString()}
                                </p>

                                <p className="text-xs text-slate-500">
                                    Total Aspects
                                </p>

                            </div>

                        </div>

                        <div className="space-y-3">

                            {data.map((item) => (

                                <div
                                    key={item.name}
                                    className="flex items-center justify-between gap-3"
                                >

                                    <div className="flex items-center gap-2">

                                        <div
                                            className="size-3 rounded-full"
                                            style={{
                                                backgroundColor: item.fill,
                                            }}
                                        />

                                        <span className="text-sm text-slate-600">
                                            {item.name}
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        <span className="text-sm font-semibold">
                                            {item.value.toLocaleString()}
                                        </span>

                                        <span className="w-14 text-right text-xs text-slate-500">
                                            {item.rate.toFixed(1)}%
                                        </span>

                                    </div>

                                </div>

                            ))}

                        </div>
                    </>

                )}

            </CardContent>
        </Card>
    );
}