"use client";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import type { calculateAnalytics } from "@/lib/analytics";

interface SentimentDistributionProps {
    analytics: ReturnType<typeof calculateAnalytics>;
}

export function SentimentDistribution({
    analytics,
}: SentimentDistributionProps) {
    const data = analytics.sentimentDistribution;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Sentiment Distribution</CardTitle>

                <CardDescription>
                    Distribution of detected aspect sentiments
                </CardDescription>
            </CardHeader>

            <CardContent>

                {analytics.totalAspects === 0 ? (

                    <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
                        No analysis data available.
                    </div>

                ) : (

                    <div className="space-y-5">

                        <div className="relative h-[260px]">

                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>

                                    <Pie
                                        data={data}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={75}
                                        outerRadius={105}
                                        paddingAngle={3}
                                        stroke="none"
                                    >
                                        {data.map((item) => (
                                            <Cell
                                                key={item.name}
                                                fill={item.fill}
                                            />
                                        ))}
                                    </Pie>

                                    <Tooltip />

                                </PieChart>
                            </ResponsiveContainer>

                            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-bold">
                                    {analytics.totalAspects}
                                </span>

                                <span className="text-xs text-muted-foreground">
                                    Total Aspects
                                </span>
                            </div>

                        </div>

                        <div className="grid grid-cols-3 gap-3">

                            {data.map((item) => (
                                <div
                                    key={item.name}
                                    className="rounded-lg border p-3 text-center"
                                >
                                    <div className="flex items-center justify-center gap-2">

                                        <span
                                            className="size-2.5 rounded-full"
                                            style={{
                                                backgroundColor: item.fill,
                                            }}
                                        />

                                        <span className="text-xs text-muted-foreground">
                                            {item.name}
                                        </span>

                                    </div>

                                    <p className="mt-2 text-xl font-semibold">
                                        {(
                                            (item.value / analytics.totalAspects) *
                                            100
                                        ).toFixed(1)}%
                                    </p>

                                    <p className="text-xs text-muted-foreground">
                                        {item.value} aspects
                                    </p>

                                </div>
                            ))}

                        </div>

                    </div>

                )}

            </CardContent>
        </Card>
    );
}