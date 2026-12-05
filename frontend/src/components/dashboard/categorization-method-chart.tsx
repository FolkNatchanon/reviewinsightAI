"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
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

interface CategorizationMethodChartProps {
    analytics: DashboardAnalytics;
}

export function CategorizationMethodChart({
    analytics,
}: CategorizationMethodChartProps) {

    const data =
        analytics.categorizationMethodDistribution;

    return (
        <Card className="min-w-0 border-slate-200 shadow-sm">

            <CardHeader>

                <CardTitle>
                    Categorization Methods
                </CardTitle>

                <CardDescription>
                    Distribution of hybrid categorization methods
                </CardDescription>

            </CardHeader>

            <CardContent>

                {analytics.totalAspects === 0 ? (

                    <div className="flex h-[320px] items-center justify-center text-sm text-slate-500">
                        No categorization data available
                    </div>

                ) : (

                    <>

                        <div className="h-[300px] w-full min-w-0">

                            <ResponsiveContainer
                                width="100%"
                                height="100%"
                                minWidth={0}
                            >

                                <BarChart
                                    data={data}
                                    layout="vertical"
                                    margin={{
                                        top: 5,
                                        right: 15,
                                        bottom: 5,
                                        left: 0,
                                    }}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        horizontal={false}
                                        stroke="#e2e8f0"
                                    />

                                    <XAxis
                                        type="number"
                                        allowDecimals={false}
                                        tickLine={false}
                                        axisLine={false}
                                        fontSize={12}
                                    />

                                    <YAxis
                                        type="category"
                                        dataKey="name"
                                        width={130}
                                        tickLine={false}
                                        axisLine={false}
                                        fontSize={11}
                                        interval={0}
                                    />

                                    <Tooltip
                                        cursor={{
                                            fill: "#f1f5f9",
                                        }}
                                    />

                                    <Bar
                                        dataKey="value"
                                        name="Aspects"
                                        radius={[0, 5, 5, 0]}
                                        barSize={22}
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                        <div className="mt-3 border-t pt-3">

                            <p className="text-xs leading-relaxed text-slate-500">
                                Each detected aspect is assigned
                                one final categorization method.
                                These counts describe pipeline usage,
                                not categorization accuracy.
                            </p>

                        </div>

                    </>

                )}

            </CardContent>

        </Card>
    );
}