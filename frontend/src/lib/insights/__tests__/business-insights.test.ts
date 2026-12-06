import { describe, it, expect } from "vitest";

import {
    generateBusinessInsights,
} from "@/lib/insights/business-insights";

import type {
    AnalysisResult,
    AspectResult,
    Sentiment,
} from "@/types/analysis";


// ========================================
// Integration Test Fixtures
// ========================================

function createReview(
    id: number,
    review: string,
    category?: string,
    subcategory?: string,
    sentiment: Sentiment = "positive",
    confidence = 0.95,
    target = "food"
): AnalysisResult {

    const aspects: AspectResult[] = [];

    if (category && subcategory) {

        const start = review
            .toLowerCase()
            .indexOf(target.toLowerCase());

        const remainingProbability =
            (1 - confidence) / 2;

        aspects.push({
            id: `aspect-${id}`,

            target,
            start,
            end: start + target.length,

            category,
            subcategory,

            sentiment,
            confidence,

            probabilities: {
                positive: sentiment === "positive"
                    ? confidence
                    : remainingProbability,

                neutral: sentiment === "neutral"
                    ? confidence
                    : remainingProbability,

                negative: sentiment === "negative"
                    ? confidence
                    : remainingProbability,
            },

            aspectType: "explicit",
            categorizationMethod: "dictionary",
        });

    }

    return {
        id: `review-${id}`,

        review,

        status: aspects.length > 0
            ? "analyzed"
            : "no_aspects",

        aspects,

        summary: {
            totalAspects: aspects.length,

            positive: aspects.filter(
                (item) => item.sentiment === "positive"
            ).length,

            neutral: aspects.filter(
                (item) => item.sentiment === "neutral"
            ).length,

            negative: aspects.filter(
                (item) => item.sentiment === "negative"
            ).length,
        },

        analyzedAt: "2026-12-06T00:00:00.000Z",

        processingTimeMs: 40,
    };

}


// ========================================
// Complete Business Dataset
// ========================================

function createBusinessDataset(): AnalysisResult[] {

    return [

        // Food / Temperature

        createReview(
            1, "The food was cold.",
            "Food", "Temperature",
            "negative", 0.922, "food"
        ),

        createReview(
            2, "The soup was cold.",
            "Food", "Temperature",
            "negative", 0.919, "soup"
        ),

        createReview(
            3, "The pizza was cold.",
            "Food", "Temperature",
            "negative", 0.916, "pizza"
        ),

        createReview(
            4, "The coffee was lukewarm.",
            "Food", "Temperature",
            "neutral", 0.51, "coffee"
        ),

        createReview(
            5, "The pasta was cold.",
            "Food", "Temperature",
            "negative", 0.915, "pasta"
        ),

        createReview(
            6, "The soup was hot.",
            "Food", "Temperature",
            "positive", 0.977, "soup"
        ),


        // Service / Staff Attitude

        createReview(
            7, "The staff were rude.",
            "Service", "Staff Attitude",
            "negative", 0.932, "staff"
        ),

        createReview(
            8, "The waiter was unfriendly.",
            "Service", "Staff Attitude",
            "negative", 0.934, "waiter"
        ),

        createReview(
            9, "The employees were rude.",
            "Service", "Staff Attitude",
            "negative", 0.929, "employees"
        ),

        createReview(
            10, "The staff were helpful.",
            "Service", "Staff Attitude",
            "positive", 0.975, "staff"
        ),

        createReview(
            11, "The waiter was friendly.",
            "Service", "Staff Attitude",
            "positive", 0.976, "waiter"
        ),


        // Facilities / Parking

        createReview(
            12, "The parking was difficult.",
            "Facilities", "Parking",
            "negative", 0.94, "parking"
        ),


        // Food / Taste

        createReview(
            13, "The food was delicious.",
            "Food", "Taste",
            "positive", 0.9852, "food"
        ),

        createReview(
            14, "The pizza was tasty.",
            "Food", "Taste",
            "positive", 0.982, "pizza"
        ),

        createReview(
            15, "The dessert was delicious.",
            "Food", "Taste",
            "positive", 0.9849, "dessert"
        ),

        createReview(
            16, "The pasta was delicious.",
            "Food", "Taste",
            "positive", 0.9851, "pasta"
        ),

        createReview(
            17, "The burger was tasty.",
            "Food", "Taste",
            "positive", 0.9822, "burger"
        ),


        // Unmatched Review

        createReview(
            18, "I visited yesterday."
        ),

    ];

}


// ========================================
// Integration Tests
// ========================================

describe("Business Insights Integration", () => {

    describe("Empty and unmatched datasets", () => {

        it("returns empty results for an empty dataset", () => {

            expect(
                generateBusinessInsights([])
            ).toEqual({
                statistics: [],
                strengths: [],
                improvements: [],
            });

        });


        it("handles datasets containing only unmatched reviews", () => {

            const results = [
                createReview(1, "I visited yesterday."),
                createReview(2, "I went there last week."),
            ];

            expect(
                generateBusinessInsights(results)
            ).toEqual({
                statistics: [],
                strengths: [],
                improvements: [],
            });

        });


        it("does not generate insights from a single negative review", () => {

            const results = [
                createReview(
                    1, "The food was cold.",
                    "Food", "Temperature",
                    "negative", 0.99
                ),
            ];

            const output =
                generateBusinessInsights(results);

            expect(output.statistics).toHaveLength(1);

            expect(output.strengths).toEqual([]);

            expect(output.improvements).toEqual([]);

        });

    });


    describe("Complete business dataset", () => {

        it("generates the expected number of business topics", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            expect(output.statistics).toHaveLength(4);

            expect(output.strengths).toHaveLength(1);

            expect(output.improvements).toHaveLength(2);

        });


        it("aggregates all detected aspects correctly", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            const totals = output.statistics.reduce(
                (acc, item) => ({
                    total: acc.total + item.total,
                    positive: acc.positive + item.positive,
                    neutral: acc.neutral + item.neutral,
                    negative: acc.negative + item.negative,
                }),
                {
                    total: 0,
                    positive: 0,
                    neutral: 0,
                    negative: 0,
                }
            );

            expect(totals).toEqual({
                total: 17,
                positive: 8,
                neutral: 1,
                negative: 8,
            });

        });


        it("detects Food Taste as a business strength", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            expect(output.strengths[0]).toMatchObject({
                type: "strength",
                category: "Food",
                subcategory: "Taste",
                strengthScore: 77.18,
            });

            expect(
                output.strengths[0].statistics.positiveRate
            ).toBe(100);

        });


        it("detects and ranks both improvement opportunities", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            expect(
                output.improvements.map(
                    (item) => item.subcategory
                )
            ).toEqual([
                "Temperature",
                "Staff Attitude",
            ]);

        });


        it("calculates the expected priority scores and levels", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            expect(output.improvements[0]).toMatchObject({
                category: "Food",
                subcategory: "Temperature",
                priorityScore: 43.78,
                priorityLevel: "medium",
            });

            expect(output.improvements[1]).toMatchObject({
                category: "Service",
                subcategory: "Staff Attitude",
                priorityScore: 37.83,
                priorityLevel: "low",
            });

        });


        it("includes unmatched reviews in the priority denominator", () => {

            const results = createBusinessDataset();

            const output =
                generateBusinessInsights(results);

            const temperature = output.improvements.find(
                (item) => item.subcategory === "Temperature"
            );

            expect(
                temperature?.priorityBreakdown?.affectedRate
            ).toBeCloseTo(22.22, 2);

        });


        it("does not flag parking with insufficient evidence", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            const parking = output.statistics.find(
                (item) => item.subcategory === "Parking"
            );

            expect(parking).toBeDefined();

            expect(parking?.negativeRate).toBe(100);

            expect(
                output.improvements.some(
                    (item) => item.subcategory === "Parking"
                )
            ).toBe(false);

        });

    });


    describe("Recommendation integration", () => {

        it("attaches recommendations to every detected insight", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            const insights = [
                ...output.strengths,
                ...output.improvements,
            ];

            expect(insights).toHaveLength(3);

            for (const insight of insights) {

                expect(insight.recommendations)
                    .toHaveLength(3);

            }

        });


        it("attaches the correct temperature recommendations", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            expect(
                output.improvements[0].recommendations
            ).toEqual([
                "Review food holding and serving procedures.",
                "Reduce delays between food preparation and serving.",
                "Implement temperature checks before serving.",
            ]);

        });


        it("attaches the correct staff attitude recommendations", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            expect(
                output.improvements[1].recommendations
            ).toContain(
                "Provide customer service training."
            );

        });


        it("attaches the correct taste strength recommendations", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            expect(
                output.strengths[0].recommendations
            ).toContain(
                "Maintain consistent recipes and seasoning standards."
            );

        });

    });


    describe("Supporting evidence integration", () => {

        it("includes positive evidence for strengths", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            const evidence = output.strengths[0].evidence;

            expect(evidence).toHaveLength(3);

            for (const item of evidence) {

                expect(item.aspect.sentiment)
                    .toBe("positive");

            }

        });


        it("includes negative evidence for improvements", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            for (const insight of output.improvements) {

                expect(insight.evidence).toHaveLength(3);

                for (const item of insight.evidence) {

                    expect(item.aspect.sentiment)
                        .toBe("negative");

                }

            }

        });


        it("references existing reviews in supporting evidence", () => {

            const results = createBusinessDataset();

            const output =
                generateBusinessInsights(results);

            const reviewIds = new Set(
                results.map((item) => item.id)
            );

            const insights = [
                ...output.strengths,
                ...output.improvements,
            ];

            for (const insight of insights) {

                for (const evidence of insight.evidence) {

                    expect(
                        reviewIds.has(evidence.reviewId)
                    ).toBe(true);

                }

            }

        });


        it("uses unique reviews within each insight", () => {

            const output = generateBusinessInsights(
                createBusinessDataset()
            );

            const insights = [
                ...output.strengths,
                ...output.improvements,
            ];

            for (const insight of insights) {

                const ids = insight.evidence.map(
                    (item) => item.reviewId
                );

                expect(new Set(ids).size)
                    .toBe(ids.length);

            }

        });

    });


    describe("Dataset changes and data integrity", () => {

        it("recalculates insights when a positive review is removed", () => {

            const results = createBusinessDataset();

            const before =
                generateBusinessInsights(results);

            const updatedResults = results.filter(
                (item) => item.id !== "review-13"
            );

            const after =
                generateBusinessInsights(updatedResults);

            expect(before.strengths).toHaveLength(1);

            expect(after.strengths).toHaveLength(0);

            expect(after.improvements).toHaveLength(2);

        });


        it("removes an improvement when it no longer meets thresholds", () => {

            const results = createBusinessDataset();

            const updatedResults = results.filter(
                (item) => item.id !== "review-7"
            );

            const output =
                generateBusinessInsights(updatedResults);

            expect(output.improvements).toHaveLength(1);

            expect(
                output.improvements[0].subcategory
            ).toBe("Temperature");

        });


        it("recalculates priority after unmatched reviews are removed", () => {

            const results = createBusinessDataset();

            const before =
                generateBusinessInsights(results);

            const after = generateBusinessInsights(
                results.filter(
                    (item) => item.status !== "no_aspects"
                )
            );

            expect(
                after.improvements[0].priorityScore!
            ).toBeGreaterThan(
                before.improvements[0].priorityScore!
            );

        });


        it("does not mutate the original analysis results", () => {

            const results = createBusinessDataset();

            const original = structuredClone(results);

            generateBusinessInsights(results);

            expect(results).toEqual(original);

        });


        it("generates deterministic business insights", () => {

            const results = createBusinessDataset();

            const first =
                generateBusinessInsights(results);

            const second =
                generateBusinessInsights(results);

            expect(first).toEqual(second);

        });


        it("returns empty insights after all reviews are cleared", () => {

            const results = createBusinessDataset();

            expect(
                generateBusinessInsights(results).strengths
            ).toHaveLength(1);

            expect(
                generateBusinessInsights([])
            ).toEqual({
                statistics: [],
                strengths: [],
                improvements: [],
            });

        });

    });

});