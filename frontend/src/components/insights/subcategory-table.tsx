import type {
    SubcategoryStatistics,
    BusinessStrength,
    BusinessImprovement,
} from "@/types/insights";

import {
    SentimentBar,
} from "@/components/insights/sentiment-bar";

interface SubcategoryTableProps {
    statistics: SubcategoryStatistics[];
    strengths: BusinessStrength[];
    improvements: BusinessImprovement[];
}

export function SubcategoryTable({
    statistics,
    strengths,
    improvements,
}: SubcategoryTableProps) {

    const strengthKeys = new Set(
        strengths.map((item) =>
            JSON.stringify([item.category, item.subcategory])
        )
    );

    const improvementKeys = new Set(
        improvements.map((item) =>
            JSON.stringify([item.category, item.subcategory])
        )
    );

    return (
        <section className="overflow-hidden rounded-xl border bg-card shadow-sm">

            <div className="border-b p-5">

                <h2 className="text-lg font-semibold">
                    Subcategory Analytics
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                    Detailed sentiment statistics for all detected business topics.
                </p>

            </div>

            {statistics.length === 0 ? (

                <div className="p-10 text-center text-sm text-muted-foreground">
                    No subcategory data available.
                </div>

            ) : (

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px] text-left text-sm">

                        <thead className="border-b bg-muted/50 text-xs text-muted-foreground">

                            <tr>
                                <th className="px-5 py-4 font-medium">Category</th>
                                <th className="px-5 py-4 font-medium">Subcategory</th>
                                <th className="px-5 py-4 font-medium">Mentions</th>
                                <th className="px-5 py-4 font-medium">Reviews</th>
                                <th className="px-5 py-4 font-medium">Sentiment</th>
                                <th className="px-5 py-4 font-medium">Negative Rate</th>
                                <th className="px-5 py-4 font-medium">Confidence</th>
                                <th className="px-5 py-4 font-medium">Insight</th>
                            </tr>

                        </thead>

                        <tbody className="divide-y">

                            {statistics.map((item) => {

                                const key = JSON.stringify([
                                    item.category,
                                    item.subcategory,
                                ]);

                                const isStrength = strengthKeys.has(key);

                                const isImprovement = improvementKeys.has(key);

                                return (
                                    <tr
                                        key={key}
                                        className="transition-colors hover:bg-muted/30"
                                    >

                                        <td className="px-5 py-4">
                                            {item.category}
                                        </td>

                                        <td className="px-5 py-4 font-medium">
                                            {item.subcategory}
                                        </td>

                                        <td className="px-5 py-4 tabular-nums">
                                            {item.total}
                                        </td>

                                        <td className="px-5 py-4 tabular-nums">
                                            {item.uniqueReviews}
                                        </td>

                                        <td className="min-w-[180px] px-5 py-4">

                                            <SentimentBar
                                                positive={item.positive}
                                                neutral={item.neutral}
                                                negative={item.negative}
                                                showLegend={false}
                                            />

                                            <div className="mt-1 flex gap-3 text-xs">

                                                <span className="text-emerald-600">
                                                    +{item.positive}
                                                </span>

                                                <span className="text-muted-foreground">
                                                    ={item.neutral}
                                                </span>

                                                <span className="text-red-600">
                                                    -{item.negative}
                                                </span>

                                            </div>

                                        </td>

                                        <td className="px-5 py-4 tabular-nums text-red-600">
                                            {item.negativeRate.toFixed(1)}%
                                        </td>

                                        <td className="px-5 py-4 tabular-nums">
                                            {(item.averageConfidence * 100).toFixed(1)}%
                                        </td>

                                        <td className="px-5 py-4">

                                            {isStrength ? (

                                                <span className="whitespace-nowrap rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                                    Strength
                                                </span>

                                            ) : isImprovement ? (

                                                <span className="whitespace-nowrap rounded-full bg-orange-100 px-2.5 py-1 text-xs font-medium text-orange-700">
                                                    Improvement
                                                </span>

                                            ) : (

                                                <span className="whitespace-nowrap rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                                                    Not flagged
                                                </span>

                                            )}

                                        </td>

                                    </tr>
                                );
                            })}

                        </tbody>

                    </table>

                </div>

            )}

            <div className="border-t p-4 text-xs text-muted-foreground">
                Topics are flagged only when they meet the configured
                evidence and sentiment thresholds.
            </div>

        </section>
    );
}