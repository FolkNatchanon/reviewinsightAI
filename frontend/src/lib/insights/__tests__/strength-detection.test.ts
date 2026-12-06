import {
    describe,
    it,
    expect,
} from "vitest";

import {
    detectBusinessStrengths,
} from "@/lib/insights/strength-detection";

import type {
    SubcategoryStatistics,
    InsightEvidence,
} from "@/types/insights";

import {
    createStatistics,
    createAspect,
} from "./fixtures";


function createStrengthStatistics(
    overrides: Partial<SubcategoryStatistics> = {}
): SubcategoryStatistics {

    return createStatistics({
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

        averageConfidence: 0.9838841319084167,

        explicitAspects: 5,
        implicitAspects: 0,

        lowConfidenceAspects: 0,
        lowConfidenceRate: 0,

        evidence: [],

        ...overrides,
    });
}


function createEvidence(
    reviewId: string,
    confidence: number,
    sentiment: "positive" | "neutral" | "negative" = "positive"
): InsightEvidence {

    return {
        reviewId,

        review: sentiment === "positive"
            ? "The food was delicious."
            : sentiment === "negative"
                ? "The food tasted terrible."
                : "The food was average.",

        analyzedAt: "2026-12-06T00:00:00.000Z",

        aspect: createAspect({
            id: `${reviewId}-${confidence}`,
            category: "Food",
            subcategory: "Taste",
            sentiment,
            confidence,
        }),
    };
}


describe("Business Strength Detection Engine", () => {

    describe("Strength eligibility", () => {

        it("returns an empty array for empty input", () => {

            expect(
                detectBusinessStrengths([])
            ).toEqual([]);

        });


        it("detects a valid business strength", () => {

            const statistics = createStrengthStatistics();

            const result = detectBusinessStrengths([
                statistics,
            ]);

            expect(result).toHaveLength(1);

            expect(result[0]).toMatchObject({
                type: "strength",
                category: "Food",
                subcategory: "Taste",
            });

        });


        it("rejects insufficient total mentions", () => {

            const statistics = createStrengthStatistics({
                total: 4,
                positive: 4,
                uniqueReviews: 4,
                positiveReviews: 4,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toEqual([]);

        });


        it("rejects insufficient unique reviews", () => {

            const statistics = createStrengthStatistics({
                uniqueReviews: 2,
                positiveReviews: 2,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toEqual([]);

        });


        it("rejects insufficient positive reviews", () => {

            const statistics = createStrengthStatistics({
                positiveReviews: 2,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toEqual([]);

        });


        it("rejects a positive rate below the threshold", () => {

            const statistics = createStrengthStatistics({
                total: 10,
                positive: 6,
                neutral: 3,
                negative: 1,

                positiveRate: 60,
                neutralRate: 30,
                negativeRate: 10,

                uniqueReviews: 10,
                positiveReviews: 6,
                negativeReviews: 1,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toEqual([]);

        });


        it("rejects a negative rate above the threshold", () => {

            const statistics = createStrengthStatistics({
                total: 10,
                positive: 7,
                neutral: 0,
                negative: 3,

                positiveRate: 70,
                neutralRate: 0,
                negativeRate: 30,

                uniqueReviews: 10,
                positiveReviews: 7,
                negativeReviews: 3,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toEqual([]);

        });


        it("rejects insufficient average confidence", () => {

            const statistics = createStrengthStatistics({
                averageConfidence: 0.69,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toEqual([]);

        });


        it("rejects excessive low confidence aspects", () => {

            const statistics = createStrengthStatistics({
                averageConfidence: 0.8,
                lowConfidenceAspects: 2,
                lowConfidenceRate: 40,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toEqual([]);

        });


        it("accepts values at the eligibility boundaries", () => {

            const statistics = createStrengthStatistics({
                total: 10,

                positive: 7,
                neutral: 1,
                negative: 2,

                positiveRate: 70,
                neutralRate: 10,
                negativeRate: 20,

                uniqueReviews: 3,
                positiveReviews: 3,
                negativeReviews: 2,

                averageConfidence: 0.7,

                lowConfidenceAspects: 3,
                lowConfidenceRate: 30,
            });

            expect(
                detectBusinessStrengths([statistics])
            ).toHaveLength(1);

        });

    });


    describe("Strength score calculation", () => {

        it("calculates the expected taste strength score", () => {

            const result = detectBusinessStrengths([
                createStrengthStatistics(),
            ]);

            expect(result[0].strengthScore)
                .toBeCloseTo(77.18, 2);

        });


        it("returns a maximum strength score of 100", () => {

            const statistics = createStrengthStatistics({
                total: 20,
                positive: 20,
                uniqueReviews: 20,
                positiveReviews: 20,
                averageConfidence: 1,
            });

            const result = detectBusinessStrengths([
                statistics,
            ]);

            expect(result[0].strengthScore).toBe(100);

        });


        it("caps the volume contribution", () => {

            const statistics = createStrengthStatistics({
                total: 50,
                positive: 50,
                uniqueReviews: 50,
                positiveReviews: 50,
                averageConfidence: 1,
            });

            const result = detectBusinessStrengths([
                statistics,
            ]);

            expect(result[0].strengthScore).toBe(100);

        });


        it("sorts strengths by score in descending order", () => {

            const taste = createStrengthStatistics({
                subcategory: "Taste",
                averageConfidence: 0.8,
            });

            const staff = createStrengthStatistics({
                category: "Service",
                subcategory: "Staff Attitude",

                total: 10,
                positive: 10,
                uniqueReviews: 10,
                positiveReviews: 10,

                averageConfidence: 0.95,
            });

            const result = detectBusinessStrengths([
                taste,
                staff,
            ]);

            expect(result).toHaveLength(2);

            expect(result[0].subcategory)
                .toBe("Staff Attitude");

            expect(result[1].subcategory)
                .toBe("Taste");

            expect(result[0].strengthScore)
                .toBeGreaterThan(result[1].strengthScore);

        });

    });


    describe("Supporting evidence selection", () => {

        it("selects only positive evidence", () => {

            const statistics = createStrengthStatistics({
                evidence: [
                    createEvidence("review-1", 0.95, "positive"),
                    createEvidence("review-2", 0.99, "negative"),
                    createEvidence("review-3", 0.98, "neutral"),
                ],
            });

            const result = detectBusinessStrengths([
                statistics,
            ]);

            expect(result[0].evidence).toHaveLength(1);

            expect(result[0].evidence[0].aspect.sentiment)
                .toBe("positive");

        });


        it("sorts evidence by confidence", () => {

            const statistics = createStrengthStatistics({
                evidence: [
                    createEvidence("review-1", 0.8),
                    createEvidence("review-2", 0.99),
                    createEvidence("review-3", 0.9),
                ],
            });

            const result = detectBusinessStrengths([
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

            const statistics = createStrengthStatistics({
                evidence: [
                    createEvidence("review-1", 0.99),
                    createEvidence("review-1", 0.98),
                    createEvidence("review-2", 0.97),
                    createEvidence("review-3", 0.96),
                ],
            });

            const result = detectBusinessStrengths([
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

            const statistics = createStrengthStatistics({
                evidence: [
                    createEvidence("review-1", 0.99),
                    createEvidence("review-2", 0.98),
                    createEvidence("review-3", 0.97),
                    createEvidence("review-4", 0.96),
                    createEvidence("review-5", 0.95),
                ],
            });

            const result = detectBusinessStrengths([
                statistics,
            ]);

            expect(result[0].evidence).toHaveLength(3);

        });


        it("handles empty supporting evidence", () => {

            const result = detectBusinessStrengths([
                createStrengthStatistics({
                    evidence: [],
                }),
            ]);

            expect(result[0].evidence).toEqual([]);

        });

    });


    describe("Business insight structure", () => {

        it("initializes strength-specific fields correctly", () => {

            const result = detectBusinessStrengths([
                createStrengthStatistics(),
            ]);

            expect(result[0]).toMatchObject({
                type: "strength",
                priorityScore: null,
                priorityLevel: null,
                recommendations: [],
            });

            expect(result[0].id).toBeTruthy();

            expect(result[0].title).toBeTruthy();

            expect(result[0].description).toBeTruthy();

        });


        it("filters invalid topics while retaining valid strengths", () => {

            const valid = createStrengthStatistics();

            const invalid = createStrengthStatistics({
                category: "Facilities",
                subcategory: "Parking",

                total: 1,
                positive: 1,
                uniqueReviews: 1,
                positiveReviews: 1,
            });

            const result = detectBusinessStrengths([
                invalid,
                valid,
            ]);

            expect(result).toHaveLength(1);

            expect(result[0].subcategory).toBe("Taste");

        });

    });

});