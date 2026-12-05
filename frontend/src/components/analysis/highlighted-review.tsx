import type { AspectResult } from "@/types/analysis";
import { sentimentConfig } from "@/lib/sentiment";

interface HighlightedReviewProps {
    review: string;
    aspects: AspectResult[];
}

export function HighlightedReview({
    review,
    aspects,
}: HighlightedReviewProps) {
    const characters = Array.from(review);

    const sortedAspects = [...aspects].sort(
        (a, b) => a.start - b.start
    );

    const elements: React.ReactNode[] = [];

    let cursor = 0;

    for (const aspect of sortedAspects) {
        elements.push(
            characters.slice(cursor, aspect.start).join("")
        );

        elements.push(
            <mark
                key={aspect.id}
                title={`${aspect.category} - ${aspect.sentiment}`}
                className={`rounded px-1 py-0.5 font-semibold ${sentimentConfig[aspect.sentiment].highlight
                    }`}
            >
                {characters.slice(aspect.start, aspect.end).join("")}
            </mark>
        );

        cursor = aspect.end;
    }

    elements.push(
        characters.slice(cursor).join("")
    );

    return (
        <div className="whitespace-pre-wrap rounded-lg border bg-slate-50 p-4 text-sm leading-8">
            {elements}
        </div>
    );
}