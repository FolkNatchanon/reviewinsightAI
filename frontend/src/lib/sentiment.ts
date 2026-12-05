import type { Sentiment } from "@/types/analysis";

export const sentimentConfig: Record<
    Sentiment,
    {
        label: string;
        badge: string;
        highlight: string;
        bar: string;
    }
> = {
    positive: {
        label: "Positive",
        badge: "bg-green-100 text-green-700 border-green-200",
        highlight: "bg-green-100 text-green-800",
        bar: "bg-green-500",
    },

    neutral: {
        label: "Neutral",
        badge: "bg-amber-100 text-amber-700 border-amber-200",
        highlight: "bg-amber-100 text-amber-800",
        bar: "bg-amber-500",
    },

    negative: {
        label: "Negative",
        badge: "bg-red-100 text-red-700 border-red-200",
        highlight: "bg-red-100 text-red-800",
        bar: "bg-red-500",
    },
};