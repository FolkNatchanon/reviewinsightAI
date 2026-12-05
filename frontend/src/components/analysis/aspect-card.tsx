import { Badge } from "@/components/ui/badge";

import type { AspectResult } from "@/types/analysis";
import { sentimentConfig } from "@/lib/sentiment";

interface AspectCardProps {
    aspect: AspectResult;
}

export function AspectCard({
    aspect,
}: AspectCardProps) {
    const config = sentimentConfig[aspect.sentiment];

    const confidence = aspect.confidence * 100;

    return (
        <div className="space-y-4 rounded-xl border p-4">

            <div className="flex items-start justify-between gap-3">

                <div className="space-y-1">
                    <h3 className="text-lg font-semibold">
                        {aspect.target}
                    </h3>

                    <p className="text-xs text-muted-foreground">
                        {aspect.category} / {aspect.subcategory}
                    </p>
                </div>

                <Badge
                    variant="outline"
                    className={config.badge}
                >
                    {config.label}
                </Badge>

            </div>

            <div className="space-y-2">

                <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                        Model Confidence
                    </span>

                    <span className="font-semibold">
                        {confidence.toFixed(2)}%
                    </span>
                </div>

                <div
                    role="progressbar"
                    aria-label="Model confidence"
                    aria-valuenow={confidence}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2 overflow-hidden rounded-full bg-slate-100"
                >
                    <div
                        className={`h-full rounded-full ${config.bar}`}
                        style={{
                            width: `${confidence}%`,
                        }}
                    />
                </div>

            </div>

        </div>
    );
}