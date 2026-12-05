import type { AnalysisResult } from "@/types/analysis";

interface CategoryStatistics {
    category: string;
    total: number;
    positive: number;
    neutral: number;
    negative: number;
}

interface ComplaintStatistics {
    target: string;
    category: string;
    subcategory: string;
    count: number;
}

export function calculateAnalytics(
    results: AnalysisResult[]
) {
    const aspects = results.flatMap(
        (result) => result.aspects
    );

    const totalReviews = results.length;
    const totalAspects = aspects.length;

    const analyzedReviews = results.filter(
        (result) => result.status === "analyzed"
    ).length;

    const unmatchedReviews = results.filter(
        (result) => result.status === "no_aspects"
    ).length;

    const positive = aspects.filter(
        (aspect) => aspect.sentiment === "positive"
    ).length;

    const neutral = aspects.filter(
        (aspect) => aspect.sentiment === "neutral"
    ).length;

    const negative = aspects.filter(
        (aspect) => aspect.sentiment === "negative"
    ).length;

    const percentage = (value: number) =>
        totalAspects > 0
            ? (value / totalAspects) * 100
            : 0;

    const averageConfidence =
        totalAspects > 0
            ? aspects.reduce(
                (sum, aspect) => sum + aspect.confidence,
                0
            ) / totalAspects
            : 0;

    const coverageRate =
        totalReviews > 0
            ? (analyzedReviews / totalReviews) * 100
            : 0;

    // Sentiment Distribution

    const sentimentDistribution = [
        {
            name: "Positive",
            value: positive,
            fill: "#22c55e",
        },
        {
            name: "Neutral",
            value: neutral,
            fill: "#f59e0b",
        },
        {
            name: "Negative",
            value: negative,
            fill: "#ef4444",
        },
    ];

    // Category Statistics

    const categoryMap =
        new Map<string, CategoryStatistics>();

    for (const aspect of aspects) {
        if (!categoryMap.has(aspect.category)) {
            categoryMap.set(aspect.category, {
                category: aspect.category,
                total: 0,
                positive: 0,
                neutral: 0,
                negative: 0,
            });
        }

        const category = categoryMap.get(
            aspect.category
        )!;

        category.total += 1;
        category[aspect.sentiment] += 1;
    }

    const categoryStatistics = Array.from(
        categoryMap.values()
    ).sort((a, b) => b.total - a.total);

    // Top Complaints

    const complaintMap =
        new Map<string, ComplaintStatistics>();

    for (const aspect of aspects) {
        if (aspect.sentiment !== "negative") {
            continue;
        }

        const target = aspect.target.toLowerCase().trim();

        const key = JSON.stringify([
            aspect.category,
            aspect.subcategory,
            target,
        ]);

        if (!complaintMap.has(key)) {
            complaintMap.set(key, {
                target,
                category: aspect.category,
                subcategory: aspect.subcategory,
                count: 0,
            });
        }

        complaintMap.get(key)!.count += 1;
    }

    const topComplaints = Array.from(
        complaintMap.values()
    )
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    // Recent Reviews

    const recentReviews = [...results]
        .sort(
            (a, b) =>
                Date.parse(b.analyzedAt) -
                Date.parse(a.analyzedAt)
        )
        .slice(0, 5);

    return {
        totalReviews,
        totalAspects,

        analyzedReviews,
        unmatchedReviews,

        positive,
        neutral,
        negative,

        positiveRate: percentage(positive),
        neutralRate: percentage(neutral),
        negativeRate: percentage(negative),

        averageConfidence,
        coverageRate,

        sentimentDistribution,
        categoryStatistics,
        topComplaints,
        recentReviews,
    };
}