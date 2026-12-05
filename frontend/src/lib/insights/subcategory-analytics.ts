import type {
    AnalysisResult,
} from "@/types/analysis";

import type {
    InsightEvidence,
    SubcategoryStatistics,
} from "@/types/insights";

import {
    LOW_CONFIDENCE_THRESHOLD,
} from "@/lib/analytics";

interface SubcategoryAccumulator {
    category: string;
    subcategory: string;

    total: number;

    positive: number;
    neutral: number;
    negative: number;

    confidenceSum: number;

    explicitAspects: number;
    implicitAspects: number;

    lowConfidenceAspects: number;

    reviewIds: Set<string>;
    negativeReviewIds: Set<string>;
    positiveReviewIds: Set<string>;

    evidence: InsightEvidence[];
}

function percentage(
    value: number,
    total: number
): number {
    return total > 0
        ? (value / total) * 100
        : 0;
}

export function calculateSubcategoryAnalytics(
    results: AnalysisResult[]
): SubcategoryStatistics[] {

    const totalAspects = results.reduce(
        (sum, result) =>
            sum + result.aspects.length,
        0
    );

    const subcategoryMap = new Map<
        string,
        SubcategoryAccumulator
    >();

    // Aggregate aspects by category and subcategory

    for (const result of results) {

        for (const aspect of result.aspects) {

            const key = JSON.stringify([
                aspect.category,
                aspect.subcategory,
            ]);

            if (!subcategoryMap.has(key)) {

                subcategoryMap.set(key, {
                    category: aspect.category,
                    subcategory: aspect.subcategory,

                    total: 0,

                    positive: 0,
                    neutral: 0,
                    negative: 0,

                    confidenceSum: 0,

                    explicitAspects: 0,
                    implicitAspects: 0,

                    lowConfidenceAspects: 0,

                    reviewIds: new Set<string>(),

                    negativeReviewIds:
                        new Set<string>(),

                    positiveReviewIds:
                        new Set<string>(),

                    evidence: [],
                });
            }

            const item = subcategoryMap.get(key)!;

            // Count mentions

            item.total += 1;

            item[aspect.sentiment] += 1;

            // Track unique reviews

            item.reviewIds.add(result.id);

            if (aspect.sentiment === "negative") {
                item.negativeReviewIds.add(
                    result.id
                );
            }

            if (aspect.sentiment === "positive") {
                item.positiveReviewIds.add(
                    result.id
                );
            }

            // Confidence statistics

            item.confidenceSum += aspect.confidence;

            if (
                aspect.confidence <
                LOW_CONFIDENCE_THRESHOLD
            ) {
                item.lowConfidenceAspects += 1;
            }

            // Aspect type statistics

            if (aspect.aspectType === "explicit") {
                item.explicitAspects += 1;
            }

            if (aspect.aspectType === "implicit") {
                item.implicitAspects += 1;
            }

            // Supporting evidence

            item.evidence.push({
                reviewId: result.id,
                review: result.review,
                aspect,
                analyzedAt: result.analyzedAt,
            });
        }
    }

    // Convert aggregated data into statistics

    const statistics: SubcategoryStatistics[] =
        Array.from(subcategoryMap.values()).map(
            (item) => ({

                category: item.category,
                subcategory: item.subcategory,

                total: item.total,

                positive: item.positive,
                neutral: item.neutral,
                negative: item.negative,

                positiveRate: percentage(
                    item.positive,
                    item.total
                ),

                neutralRate: percentage(
                    item.neutral,
                    item.total
                ),

                negativeRate: percentage(
                    item.negative,
                    item.total
                ),

                mentionShare: percentage(
                    item.total,
                    totalAspects
                ),

                uniqueReviews:
                    item.reviewIds.size,

                negativeReviews:
                    item.negativeReviewIds.size,

                positiveReviews:
                    item.positiveReviewIds.size,

                averageConfidence:
                    item.total > 0
                        ? item.confidenceSum /
                        item.total
                        : 0,

                explicitAspects:
                    item.explicitAspects,

                implicitAspects:
                    item.implicitAspects,

                lowConfidenceAspects:
                    item.lowConfidenceAspects,

                lowConfidenceRate: percentage(
                    item.lowConfidenceAspects,
                    item.total
                ),

                evidence: item.evidence,
            })
        );

    // Sort by mention frequency

    return statistics.sort(
        (a, b) =>
            b.total - a.total ||
            b.negative - a.negative ||
            a.category.localeCompare(b.category) ||
            a.subcategory.localeCompare(b.subcategory)
    );
}