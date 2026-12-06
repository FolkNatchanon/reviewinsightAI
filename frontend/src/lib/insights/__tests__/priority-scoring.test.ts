import {
    describe,
    it,
    expect,
} from "vitest";

import {
    calculatePriorityScore,
    getPriorityLevel,
    rankImprovementOpportunities,
} from "@/lib/insights/priority-scoring";

import {
    createStatistics,
} from "./fixtures";


describe("Priority Scoring Engine", () => {

    describe("Priority score calculation", () => {

        it("calculates the expected temperature priority score", () => {

            const statistics = createStatistics();

            const result = calculatePriorityScore(
                statistics,
                18
            );

            expect(result.score).toBe(43.78);

            expect(result.level).toBe("medium");

            expect(
                result.breakdown.negativeRate
            ).toBe(66.67);

            expect(
                result.breakdown.volumeScore
            ).toBe(20);

            expect(
                result.breakdown.affectedRate
            ).toBe(22.22);

        });


        it("calculates the expected staff attitude priority score", () => {

            const statistics = createStatistics({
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

            const result = calculatePriorityScore(
                statistics,
                18
            );

            expect(result.score).toBe(37.83);

            expect(result.level).toBe("low");

        });


        it("returns zero when there is no negative feedback", () => {

            const statistics = createStatistics({
                negative: 0,
                negativeReviews: 0,
                negativeRate: 0,
            });

            const result = calculatePriorityScore(
                statistics,
                18
            );

            expect(result.score).toBe(0);

            expect(result.level).toBe("low");

        });


        it("caps the volume score at 100", () => {

            const statistics = createStatistics({
                negativeReviews: 50,
                negativeRate: 100,
            });

            const result = calculatePriorityScore(
                statistics,
                100
            );

            expect(
                result.breakdown.volumeScore
            ).toBe(100);

        });


        it("handles zero total reviews safely", () => {

            const statistics = createStatistics();

            const result = calculatePriorityScore(
                statistics,
                0
            );

            expect(
                result.breakdown.affectedRate
            ).toBe(0);

            expect(
                Number.isFinite(result.score)
            ).toBe(true);

        });


        it("returns a maximum priority score of 100", () => {

            const statistics = createStatistics({
                negativeRate: 100,
                negativeReviews: 20,
            });

            const result = calculatePriorityScore(
                statistics,
                20
            );

            expect(result.score).toBe(100);

            expect(result.level).toBe("critical");

        });

    });


    describe("Priority level boundaries", () => {

        it.each([
            [100, "critical"],
            [80, "critical"],
            [79.99, "high"],
            [60, "high"],
            [59.99, "medium"],
            [40, "medium"],
            [39.99, "low"],
            [0, "low"],
        ] as const)(
            "classifies score %s as %s",
            (score, expectedLevel) => {

                expect(
                    getPriorityLevel(score)
                ).toBe(expectedLevel);

            }
        );

    });


    describe("Empty improvement ranking", () => {

        it("returns an empty array for empty input", () => {

            expect(
                rankImprovementOpportunities([], 0)
            ).toEqual([]);

        });

    });

});