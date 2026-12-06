import {
    describe,
    it,
    expect,
} from "vitest";

import {
    calculateSubcategoryAnalytics,
} from "@/lib/insights/subcategory-analytics";

import {
    createAspect,
    createReview,
} from "./fixtures";


describe("Subcategory Analytics Engine", () => {

    it("returns an empty array for empty input", () => {

        expect(
            calculateSubcategoryAnalytics([])
        ).toEqual([]);

    });


    it("returns an empty array for reviews without aspects", () => {

        const reviews = [
            createReview(
                "review-1",
                "I visited yesterday."
            ),
        ];

        expect(
            calculateSubcategoryAnalytics(reviews)
        ).toEqual([]);

    });


    it("groups aspects by category and subcategory", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food was cold.",
                [
                    createAspect({
                        id: "aspect-1",
                    }),
                ]
            ),

            createReview(
                "review-2",
                "The staff were rude.",
                [
                    createAspect({
                        id: "aspect-2",
                        target: "staff",
                        start: 4,
                        end: 9,
                        category: "Service",
                        subcategory: "Staff Attitude",
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result).toHaveLength(2);

        expect(result).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    category: "Food",
                    subcategory: "Temperature",
                    total: 1,
                }),

                expect.objectContaining({
                    category: "Service",
                    subcategory: "Staff Attitude",
                    total: 1,
                }),
            ])
        );

    });


    it("keeps different subcategories separate", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food was cold but the pizza was tasty.",
                [
                    createAspect({
                        id: "aspect-1",
                        subcategory: "Temperature",
                    }),

                    createAspect({
                        id: "aspect-2",
                        target: "pizza",
                        start: 26,
                        end: 31,
                        subcategory: "Taste",
                        sentiment: "positive",
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result).toHaveLength(2);

    });


    it("calculates sentiment counts and rates correctly", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food was cold.",
                [
                    createAspect({
                        id: "aspect-1",
                        sentiment: "negative",
                    }),
                ]
            ),

            createReview(
                "review-2",
                "The food was hot.",
                [
                    createAspect({
                        id: "aspect-2",
                        sentiment: "positive",
                    }),
                ]
            ),

            createReview(
                "review-3",
                "The food was lukewarm.",
                [
                    createAspect({
                        id: "aspect-3",
                        sentiment: "neutral",
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        const statistics = result[0];

        expect(statistics.total).toBe(3);

        expect(statistics.positive).toBe(1);
        expect(statistics.neutral).toBe(1);
        expect(statistics.negative).toBe(1);

        expect(statistics.positiveRate)
            .toBeCloseTo(33.3333, 2);

        expect(statistics.neutralRate)
            .toBeCloseTo(33.3333, 2);

        expect(statistics.negativeRate)
            .toBeCloseTo(33.3333, 2);

    });


    it("counts unique reviews instead of aspect mentions", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food and soup were cold.",
                [
                    createAspect({
                        id: "aspect-1",
                        target: "food",
                    }),

                    createAspect({
                        id: "aspect-2",
                        target: "soup",
                        start: 13,
                        end: 17,
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result[0].total).toBe(2);

        expect(result[0].uniqueReviews).toBe(1);

        expect(result[0].negativeReviews).toBe(1);

    });


    it("counts positive and negative reviews independently", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food was cold but the soup was hot.",
                [
                    createAspect({
                        id: "aspect-1",
                        sentiment: "negative",
                    }),

                    createAspect({
                        id: "aspect-2",
                        target: "soup",
                        start: 26,
                        end: 30,
                        sentiment: "positive",
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result[0].uniqueReviews).toBe(1);

        expect(result[0].positiveReviews).toBe(1);

        expect(result[0].negativeReviews).toBe(1);

    });


    it("calculates average confidence correctly", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food was cold.",
                [
                    createAspect({
                        id: "aspect-1",
                        confidence: 0.9,
                    }),
                ]
            ),

            createReview(
                "review-2",
                "The food was hot.",
                [
                    createAspect({
                        id: "aspect-2",
                        confidence: 0.7,
                        sentiment: "positive",
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result[0].averageConfidence)
            .toBeCloseTo(0.8, 5);

    });


    it("counts explicit and implicit aspects", () => {

        const reviews = [
            createReview(
                "review-1",
                "The staff were rude.",
                [
                    createAspect({
                        id: "aspect-1",
                        target: "staff",
                        start: 4,
                        end: 9,
                        category: "Service",
                        subcategory: "Staff Attitude",
                        aspectType: "explicit",
                    }),
                ]
            ),

            createReview(
                "review-2",
                "Very unfriendly.",
                [
                    createAspect({
                        id: "aspect-2",
                        target: "unfriendly",
                        start: 5,
                        end: 15,
                        category: "Service",
                        subcategory: "Staff Attitude",
                        aspectType: "implicit",
                        categorizationMethod:
                            "implicit_pattern",
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result[0].explicitAspects).toBe(1);

        expect(result[0].implicitAspects).toBe(1);

    });


    it("calculates low confidence statistics", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food was cold.",
                [
                    createAspect({
                        id: "aspect-1",
                        confidence: 0.95,
                    }),
                ]
            ),

            createReview(
                "review-2",
                "The food was lukewarm.",
                [
                    createAspect({
                        id: "aspect-2",
                        confidence: 0.4,
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result[0].lowConfidenceAspects)
            .toBe(1);

        expect(result[0].lowConfidenceRate)
            .toBe(50);

    });


    it("calculates mention share across subcategories", () => {

        const reviews = [
            createReview(
                "review-1",
                "The food and soup were cold.",
                [
                    createAspect({
                        id: "aspect-1",
                    }),

                    createAspect({
                        id: "aspect-2",
                        target: "soup",
                        start: 13,
                        end: 17,
                    }),
                ]
            ),

            createReview(
                "review-2",
                "The staff were rude.",
                [
                    createAspect({
                        id: "aspect-3",
                        target: "staff",
                        start: 4,
                        end: 9,
                        category: "Service",
                        subcategory: "Staff Attitude",
                    }),
                ]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        const temperature = result.find(
            (item) =>
                item.category === "Food" &&
                item.subcategory === "Temperature"
        );

        const staff = result.find(
            (item) =>
                item.category === "Service" &&
                item.subcategory === "Staff Attitude"
        );

        expect(temperature?.mentionShare)
            .toBeCloseTo(66.6667, 2);

        expect(staff?.mentionShare)
            .toBeCloseTo(33.3333, 2);

    });


    it("preserves supporting evidence", () => {

        const aspect = createAspect();

        const reviews = [
            createReview(
                "review-1",
                "The food was cold.",
                [aspect]
            ),
        ];

        const result =
            calculateSubcategoryAnalytics(reviews);

        expect(result[0].evidence).toHaveLength(1);

        expect(result[0].evidence[0])
            .toMatchObject({
                reviewId: "review-1",
                review: "The food was cold.",
                aspect,
                analyzedAt:
                    "2026-12-06T00:00:00.000Z",
            });

    });

});