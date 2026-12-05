import type { AnalysisResult } from "@/types/analysis";
import type { ExplorerFilters } from "@/types/explorer";

export function filterReviews(
    results: AnalysisResult[],
    filters: ExplorerFilters
): AnalysisResult[] {
    const search = filters.search.trim().toLowerCase();

    return results.filter((result) => {
        // Search

        const matchesSearch =
            search === "" ||
            result.review.toLowerCase().includes(search) ||
            result.aspects.some((aspect) =>
                aspect.target.toLowerCase().includes(search)
            );

        // Status

        const matchesStatus =
            filters.status === "all" ||
            result.status === filters.status;

        // Category and Sentiment

        const matchesAspect =
            (filters.category === "all" &&
                filters.sentiment === "all") ||
            result.aspects.some((aspect) => {
                const matchesCategory =
                    filters.category === "all" ||
                    aspect.category === filters.category;

                const matchesSentiment =
                    filters.sentiment === "all" ||
                    aspect.sentiment === filters.sentiment;

                return matchesCategory && matchesSentiment;
            });

        return (
            matchesSearch &&
            matchesStatus &&
            matchesAspect
        );
    });
}

export function getAvailableCategories(
    results: AnalysisResult[]
): string[] {
    const categories = new Set<string>();

    for (const result of results) {
        for (const aspect of result.aspects) {
            categories.add(aspect.category);
        }
    }

    return Array.from(categories).sort();
}