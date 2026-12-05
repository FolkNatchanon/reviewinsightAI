import { MessageSquareWarning } from "lucide-react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import type { calculateAnalytics } from "@/lib/analytics";

interface TopComplaintsProps {
    analytics: ReturnType<typeof calculateAnalytics>;
}

export function TopComplaints({
    analytics,
}: TopComplaintsProps) {
    const complaints = analytics.topComplaints;

    const maxCount = complaints[0]?.count ?? 1;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MessageSquareWarning className="size-5 text-red-500" />
                    Top Complaints
                </CardTitle>

                <CardDescription>
                    Most frequently mentioned negative aspects
                </CardDescription>
            </CardHeader>

            <CardContent>
                {complaints.length === 0 ? (
                    <div className="flex h-[250px] items-center justify-center text-sm text-muted-foreground">
                        No negative aspects available.
                    </div>
                ) : (
                    <div className="space-y-5">
                        {complaints.map((item, index) => (
                            <div
                                key={JSON.stringify([
                                    item.category,
                                    item.subcategory,
                                    item.target,
                                ])}
                                className="space-y-2"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-8 items-center justify-center rounded-lg bg-red-50 text-sm font-semibold text-red-600">
                                            {index + 1}
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold capitalize">
                                                {item.target}
                                            </p>

                                            <p className="text-xs text-muted-foreground">
                                                {item.category} / {item.subcategory}
                                            </p>
                                        </div>
                                    </div>

                                    <Badge
                                        variant="outline"
                                        className="bg-red-50 text-red-700"
                                    >
                                        {item.count} mentions
                                    </Badge>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-red-500"
                                        style={{
                                            width: `${(item.count / maxCount) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}