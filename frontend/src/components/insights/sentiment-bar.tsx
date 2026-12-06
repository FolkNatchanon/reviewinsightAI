interface SentimentBarProps {
    positive: number;
    neutral: number;
    negative: number;
    showLegend?: boolean;
}

export function SentimentBar({
    positive,
    neutral,
    negative,
    showLegend = true,
}: SentimentBarProps) {

    const total = positive + neutral + negative;

    const positiveRate =
        total > 0 ? (positive / total) * 100 : 0;

    const neutralRate =
        total > 0 ? (neutral / total) * 100 : 0;

    const negativeRate =
        total > 0 ? (negative / total) * 100 : 0;

    return (
        <div className="space-y-2">

            <div
                className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
                role="img"
                aria-label={`Positive ${positiveRate.toFixed(1)}%, Neutral ${neutralRate.toFixed(1)}%, Negative ${negativeRate.toFixed(1)}%`}
            >

                <div
                    className="bg-emerald-500"
                    style={{ width: `${positiveRate}%` }}
                />

                <div
                    className="bg-slate-400"
                    style={{ width: `${neutralRate}%` }}
                />

                <div
                    className="bg-red-500"
                    style={{ width: `${negativeRate}%` }}
                />

            </div>

            {showLegend && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">

                    <span className="text-emerald-600">
                        Positive {positiveRate.toFixed(1)}%
                    </span>

                    <span className="text-muted-foreground">
                        Neutral {neutralRate.toFixed(1)}%
                    </span>

                    <span className="text-red-600">
                        Negative {negativeRate.toFixed(1)}%
                    </span>

                </div>
            )}

        </div>
    );
}