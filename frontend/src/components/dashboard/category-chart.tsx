"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import type { calculateAnalytics } from "@/lib/analytics";

interface CategoryChartProps {
    analytics: ReturnType<typeof calculateAnalytics>;
}

export function CategoryChart({
    analytics,
}: CategoryChartProps) {
    const data = analytics.categoryStatistics;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Sentiment by Category</CardTitle>

                <CardDescription>
                    Compare customer feedback across categories
                </CardDescription>
            </CardHeader>

            <CardContent>

                {data.length === 0 ? (

                    <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
                        No category data available.
                    </div>

                ) : (

                    <div className="h-[360px]">

                        <ResponsiveContainer width="100%" height="100%">

                            <BarChart data={data}>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                />

                                <XAxis
                                    dataKey="category"
                                    tickLine={false}
                                    axisLine={false}
                                    fontSize={12}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    tickLine={false}
                                    axisLine={false}
                                    fontSize={12}
                                />

                                <Tooltip />

                                <Legend />

                                <Bar
                                    dataKey="positive"
                                    name="Positive"
                                    stackId="sentiment"
                                    fill="#22c55e"
                                />

                                <Bar
                                    dataKey="neutral"
                                    name="Neutral"
                                    stackId="sentiment"
                                    fill="#f59e0b"
                                />

                                <Bar
                                    dataKey="negative"
                                    name="Negative"
                                    stackId="sentiment"
                                    fill="#ef4444"
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                )}

            </CardContent>
        </Card>
    );
}