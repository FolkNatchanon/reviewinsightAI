import {
    describe,
    it,
    expect,
} from "vitest";

import {
    detectImprovementOpportunities,
} from "@/lib/insights/improvement-detection";

import type {
    InsightEvidence,
    SubcategoryStatistics,
} from "@/types/insights";

import {
    createStatistics,
    createAspect,
} from "./fixtures";


function createImprovementStatistics(
    overrides: Partial<SubcategoryStatistics> = {}
): SubcategoryStatistics {

    return createStatistics({
        ...overrides,
    });

}


function createEvidence(
    reviewId: string,
    confidence: number,
    sentiment: "positive" | "neutral" | "negative" = "negative"
): InsightEvidence {

    return {
        reviewId,

        review: sentiment === "negative"
            ? "The food was cold."
            : sentiment === "positive"
                ? "The food was hot."
                : "The food was lukewarm.",

        analyzedAt: "2026-12-06T00:00:00.000Z",

        aspect: createAspect({
            id: `${reviewId}-${confidence}`,

            category: "Food",
            subcategory: "Temperature",

            sentiment,
            confidence,
        }),
    };

}


describe("Improvement Detection Engine", () => {

    describe("Improvement eligibility", () => {

        it("returns an empty array for empty input", () => {

            expect(
                detectImprovementOpportunities([])
            ).toEqual([]);

        });


        it("detects a valid improvement opportunity", () => {

            const statistics =
                createImprovementStatistics();

            const result =
                detectImprovementOpportunities([
                    statistics,
                ]);

            expect(result).toHaveLength(1);

            expect(result[0]).toMatchObject({
                type: "improvement",
                category: "Food",
                subcategory: "Temperature",
            });

        });


        it("rejects insufficient total mentions", () => {

            const statistics =
                createImprovementStatistics({
                    total: 4,
                    positive: 0,
                    neutral: 0,
                    negative: 4,

                    positiveRate: 0,
                    neutralRate: 0,
                    negativeRate: 100,

                    uniqueReviews: 4,
                    positiveReviews: 0,
                    negativeReviews: 4,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toEqual([]);

        });


        it("rejects insufficient unique reviews", () => {

            const statistics =
                createImprovementStatistics({
                    uniqueReviews: 4,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toEqual([]);

        });


        it("rejects insufficient negative reviews", () => {

            const statistics =
                createImprovementStatistics({
                    negativeReviews: 2,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toEqual([]);

        });


        it("rejects a negative rate below the threshold", () => {

            const statistics =
                createImprovementStatistics({
                    total: 10,

                    positive: 5,
                    neutral: 2,
                    negative: 3,

                    positiveRate: 50,
                    neutralRate: 20,
                    negativeRate: 30,

                    uniqueReviews: 10,
                    positiveReviews: 5,
                    negativeReviews: 3,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toEqual([]);

        });


        it("rejects insufficient average confidence", () => {

            const statistics =
                createImprovementStatistics({
                    averageConfidence: 0.69,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toEqual([]);

        });


        it("rejects excessive low confidence aspects", () => {

            const statistics =
                createImprovementStatistics({
                    averageConfidence: 0.75,

                    lowConfidenceAspects: 2,
                    lowConfidenceRate: (2 / 6) * 100,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toEqual([]);

        });


        it("accepts minimum review and mention boundaries", () => {

            const statistics =
                createImprovementStatistics({
                    total: 5,

                    positive: 2,
                    neutral: 0,
                    negative: 3,

                    positiveRate: 40,
                    neutralRate: 0,
                    negativeRate: 60,

                    uniqueReviews: 5,
                    positiveReviews: 2,
                    negativeReviews: 3,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toHaveLength(1);

        });


        it("accepts sentiment and confidence boundaries", () => {

            const statistics =
                createImprovementStatistics({
                    total: 10,

                    positive: 5,
                    neutral: 1,
                    negative: 4,

                    positiveRate: 50,
                    neutralRate: 10,
                    negativeRate: 40,

                    uniqueReviews: 10,
                    positiveReviews: 5,
                    negativeReviews: 4,

                    averageConfidence: 0.7,

                    lowConfidenceAspects: 3,
                    lowConfidenceRate: 30,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toHaveLength(1);

        });


        it("does not flag a single negative parking review", () => {

            const statistics =
                createImprovementStatistics({
                    category: "Facilities",
                    subcategory: "Parking",

                    total: 1,

                    positive: 0,
                    neutral: 0,
                    negative: 1,

                    positiveRate: 0,
                    neutralRate: 0,
                    negativeRate: 100,

                    uniqueReviews: 1,
                    positiveReviews: 0,
                    negativeReviews: 1,

                    averageConfidence: 0.99,
                });

            expect(
                detectImprovementOpportunities([
                    statistics,
                ])
            ).toEqual([]);

        });

    });


    describe("Supporting evidence selection", () => {

        it("selects only negative evidence", () => {

            const statistics =
                createImprovementStatistics({
                    evidence: [
                        createEvidence(
                            "review-1", 0.95, "negative"
                        ),

                        createEvidence(
                            "review-2", 0.99, "positive"
                        ),

                        createEvidence(
                            "review-3", 0.98, "neutral"
                        ),
                    ],
                });

            const result =
                detectImprovementOpportunities([
                    statistics,
                ]);

            expect(result[0].evidence).toHaveLength(1);

            expect(
                result[0].evidence[0].aspect.sentiment
            ).toBe("negative");

        });


        it("sorts evidence by confidence", () => {

            const statistics =
                createImprovementStatistics({
                    evidence: [
                        createEvidence("review-1", 0.8),
                        createEvidence("review-2", 0.99),
                        createEvidence("review-3", 0.9),
                    ],
                });

            const result =
                detectImprovementOpportunities([
                    statistics,
                ]);

            expect(
                result[0].evidence.map(
                    (item) => item.aspect.confidence
                )
            ).toEqual([
                0.99,
                0.9,
                0.8,
            ]);

        });


        it("selects evidence from unique reviews", () => {

            const statistics =
                createImprovementStatistics({
                    evidence: [
                        createEvidence("review-1", 0.99),
                        createEvidence("review-1", 0.98),
                        createEvidence("review-2", 0.97),
                        createEvidence("review-3", 0.96),
                    ],
                });

            const result =
                detectImprovementOpportunities([
                    statistics,
                ]);

            expect(
                result[0].evidence.map(
                    (item) => item.reviewId
                )
            ).toEqual([
                "review-1",
                "review-2",
                "review-3",
            ]);

        });


        it("limits supporting evidence to three items", () => {

            const statistics =
                createImprovementStatistics({
                    evidence: [
                        createEvidence("review-1", 0.99),
                        createEvidence("review-2", 0.98),
                        createEvidence("review-3", 0.97),
                        createEvidence("review-4", 0.96),
                        createEvidence("review-5", 0.95),
                    ],
                });

            const result =
                detectImprovementOpportunities([
                    statistics,
                ]);

            expect(result[0].evidence).toHaveLength(3);

        });


        it("handles empty supporting evidence", () => {

            const result =
                detectImprovementOpportunities([
                    createImprovementStatistics({
                        evidence: [],
                    }),
                ]);

            expect(result[0].evidence).toEqual([]);

        });

    });


    describe("Business insight structure", () => {

        it("initializes improvement-specific fields correctly", () => {

            const result =
                detectImprovementOpportunities([
                    createImprovementStatistics(),
                ]);

            expect(result[0]).toMatchObject({
                type: "improvement",

                strengthScore: null,
                priorityScore: null,
                priorityLevel: null,

                recommendations: [],
            });

            expect(result[0].id).toBeTruthy();

            expect(result[0].title).toBeTruthy();

            expect(result[0].description).toBeTruthy();

        });


        it("filters invalid topics while retaining valid improvements", () => {

            const valid =
                createImprovementStatistics();

            const invalid =
                createImprovementStatistics({
                    category: "Food",
                    subcategory: "Taste",

                    total: 5,

                    positive: 5,
                    neutral: 0,
                    negative: 0,

                    positiveRate: 100,
                    neutralRate: 0,
                    negativeRate: 0,

                    uniqueReviews: 5,
                    positiveReviews: 5,
                    negativeReviews: 0,
                });

            const result =
                detectImprovementOpportunities([
                    invalid,
                    valid,
                ]);

            expect(result).toHaveLength(1);

            expect(result[0].subcategory)
                .toBe("Temperature");

        });


        it("preserves the original subcategory statistics", () => {

            const statistics =
                createImprovementStatistics();

            const result =
                detectImprovementOpportunities([
                    statistics,
                ]);

            expect(result[0].statistics)
                .toEqual(statistics);

        });

    });


    describe("Improvement ordering", () => {

        it("sorts improvements by negative rate", () => {

            const temperature =
                createImprovementStatistics();

            const staff =
                createImprovementStatistics({
                    category: "Service",
                    subcategory: "Staff Attitude",

                    total: 5,

                    positive: 2,
                    neutral: 0,
                    negative: 3,

                    positiveRate: 40,
                    neutralRate: 0,
                    negativeRate: 60,

                    uniqueReviews: 5,
                    positiveReviews: 2,
                    negativeReviews: 3,
                });

            const result =
                detectImprovementOpportunities([
                    staff,
                    temperature,
                ]);

            expect(result).toHaveLength(2);

            expect(
                result.map((item) => item.subcategory)
            ).toEqual([
                "Temperature",
                "Staff Attitude",
            ]);

        });


        it("uses negative review count when rates are equal", () => {

            const first =
                createImprovementStatistics({
                    subcategory: "Temperature",

                    total: 5,
                    positive: 2,
                    neutral: 0,
                    negative: 3,

                    positiveRate: 40,
                    neutralRate: 0,
                    negativeRate: 60,

                    uniqueReviews: 5,
                    positiveReviews: 2,
                    negativeReviews: 3,
                });

            const second =
                createImprovementStatistics({
                    category: "Service",
                    subcategory: "Staff Attitude",

                    total: 10,
                    positive: 4,
                    neutral: 0,
                    negative: 6,

                    positiveRate: 40,
                    neutralRate: 0,
                    negativeRate: 60,

                    uniqueReviews: 10,
                    positiveReviews: 4,
                    negativeReviews: 6,
                });

            const result =
                detectImprovementOpportunities([
                    first,
                    second,
                ]);

            expect(result[0].subcategory)
                .toBe("Staff Attitude");

            expect(result[1].subcategory)
                .toBe("Temperature");

        });

    });

});