import {
    describe,
    it,
    expect,
} from "vitest";

import {
    generateRecommendations,
    attachRecommendations,
} from "@/lib/insights/recommendations";

import {
    DEFAULT_RECOMMENDATIONS,
    RECOMMENDATION_RULES,
} from "@/lib/insights/recommendation-rules";

import type {
    BusinessStrength,
    BusinessImprovement,
} from "@/types/insights";

import {
    createStatistics,
} from "./fixtures";


// ========================================
// Test Fixtures
// ========================================

function createStrength(
    category = "Food",
    subcategory = "Taste"
): BusinessStrength {

    return {
        id: `strength-${category}-${subcategory}`,

        type: "strength",

        category,
        subcategory,

        title: `Strong performance in ${subcategory}`,

        description: "Positive customer feedback.",

        statistics: createStatistics({
            category,
            subcategory,
        }),

        strengthScore: 77.18,

        priorityScore: null,
        priorityLevel: null,

        recommendations: [],

        evidence: [],
    };

}


function createImprovement(
    category = "Food",
    subcategory = "Temperature"
): BusinessImprovement {

    return {
        id: `improvement-${category}-${subcategory}`,

        type: "improvement",

        category,
        subcategory,

        title: `Improvement needed in ${subcategory}`,

        description: "Recurring negative customer feedback.",

        statistics: createStatistics({
            category,
            subcategory,
        }),

        strengthScore: null,

        priorityScore: 43.78,
        priorityLevel: "medium",

        recommendations: [],

        evidence: [],
    };

}


// ========================================
// Parameterized Test Data
// ========================================

const specificRuleCases = Object.entries(
    RECOMMENDATION_RULES
).flatMap(([category, categoryRules]) =>

    Object.entries(
        categoryRules.subcategories
    ).map(([subcategory, rule]) => ({
        category,
        subcategory,
        rule,
    }))

);


const categoryFallbackCases = Object.entries(
    RECOMMENDATION_RULES
).map(([category, categoryRules]) => ({
    category,
    rule: categoryRules.fallback,
}));


// ========================================
// Recommendation Engine Tests
// ========================================

describe("Recommendation Engine", () => {

    // ========================================
    // Specific Recommendations
    // ========================================

    describe("Specific recommendation rules", () => {

        it("generates temperature improvement recommendations", () => {

            const insight = createImprovement(
                "Food",
                "Temperature"
            );

            expect(
                generateRecommendations(insight)
            ).toEqual([
                "Review food holding and serving procedures.",
                "Reduce delays between food preparation and serving.",
                "Implement temperature checks before serving.",
            ]);

        });


        it("generates staff attitude improvement recommendations", () => {

            const insight = createImprovement(
                "Service",
                "Staff Attitude"
            );

            expect(
                generateRecommendations(insight)
            ).toEqual([
                "Provide customer service training.",
                "Establish clear service behavior standards.",
                "Monitor recurring customer complaints.",
            ]);

        });


        it("generates taste strength recommendations", () => {

            const insight = createStrength(
                "Food",
                "Taste"
            );

            expect(
                generateRecommendations(insight)
            ).toEqual([
                "Maintain consistent recipes and seasoning standards.",
                "Promote menu items receiving consistently positive feedback.",
                "Conduct regular taste checks to maintain food consistency.",
            ]);

        });

    });


    // ========================================
    // All Specific Rules
    // ========================================

    describe("All configured subcategory rules", () => {

        it.each(specificRuleCases)(
            "generates strength recommendations for $category / $subcategory",

            ({ category, subcategory, rule }) => {

                const insight = createStrength(
                    category,
                    subcategory
                );

                const result =
                    generateRecommendations(insight);

                expect(result).toEqual(rule.strength);

                expect(result).toHaveLength(3);

            }

        );


        it.each(specificRuleCases)(
            "generates improvement recommendations for $category / $subcategory",

            ({ category, subcategory, rule }) => {

                const insight = createImprovement(
                    category,
                    subcategory
                );

                const result =
                    generateRecommendations(insight);

                expect(result).toEqual(rule.improvement);

                expect(result).toHaveLength(3);

            }

        );

    });


    // ========================================
    // Category Fallback
    // ========================================

    describe("Category fallback recommendations", () => {

        it.each(categoryFallbackCases)(
            "uses strength fallback for $category",

            ({ category, rule }) => {

                const insight = createStrength(
                    category,
                    "Unknown Subcategory"
                );

                expect(
                    generateRecommendations(insight)
                ).toEqual(rule.strength);

            }

        );


        it.each(categoryFallbackCases)(
            "uses improvement fallback for $category",

            ({ category, rule }) => {

                const insight = createImprovement(
                    category,
                    "Unknown Subcategory"
                );

                expect(
                    generateRecommendations(insight)
                ).toEqual(rule.improvement);

            }

        );


        it("uses Food fallback for an unknown food topic", () => {

            const insight = createImprovement(
                "Food",
                "Unknown Topic"
            );

            expect(
                generateRecommendations(insight)
            ).toEqual([
                "Review food-related customer complaints.",
                "Inspect current food preparation procedures.",
                "Monitor food quality after implementing improvements.",
            ]);

        });

    });


    // ========================================
    // Default Fallback
    // ========================================

    describe("Default recommendations", () => {

        it("uses default strength recommendations for an unknown category", () => {

            const insight = createStrength(
                "Unknown Category",
                "Unknown Topic"
            );

            expect(
                generateRecommendations(insight)
            ).toEqual(
                DEFAULT_RECOMMENDATIONS.strength
            );

        });


        it("uses default improvement recommendations for an unknown category", () => {

            const insight = createImprovement(
                "Unknown Category",
                "Unknown Topic"
            );

            expect(
                generateRecommendations(insight)
            ).toEqual(
                DEFAULT_RECOMMENDATIONS.improvement
            );

        });


        it("handles empty category and subcategory names", () => {

            const insight = createImprovement(
                "",
                ""
            );

            expect(
                generateRecommendations(insight)
            ).toEqual(
                DEFAULT_RECOMMENDATIONS.improvement
            );

        });


        it("does not match a subcategory from another category", () => {

            const insight = createImprovement(
                "Service",
                "Temperature"
            );

            expect(
                generateRecommendations(insight)
            ).toEqual(
                RECOMMENDATION_RULES.Service
                    .fallback.improvement
            );

        });

    });


    // ========================================
    // Safe Property Lookup
    // ========================================

    describe("Safe recommendation rule lookup", () => {

        it.each([
            "constructor",
            "toString",
            "__proto__",
        ])(
            "handles inherited category property %s safely",

            (category) => {

                const insight = createImprovement(
                    category,
                    "Unknown Topic"
                );

                expect(
                    generateRecommendations(insight)
                ).toEqual(
                    DEFAULT_RECOMMENDATIONS.improvement
                );

            }

        );


        it.each([
            "constructor",
            "toString",
            "__proto__",
        ])(
            "handles inherited subcategory property %s safely",

            (subcategory) => {

                const insight = createImprovement(
                    "Food",
                    subcategory
                );

                expect(
                    generateRecommendations(insight)
                ).toEqual(
                    RECOMMENDATION_RULES.Food
                        .fallback.improvement
                );

            }

        );

    });


    // ========================================
    // Recommendation Content
    // ========================================

    describe("Recommendation content quality", () => {

        it("contains no empty recommendation strings", () => {

            const allRules = [

                DEFAULT_RECOMMENDATIONS,

                ...categoryFallbackCases.map(
                    ({ rule }) => rule
                ),

                ...specificRuleCases.map(
                    ({ rule }) => rule
                ),

            ];

            for (const rule of allRules) {

                const recommendations = [
                    ...rule.strength,
                    ...rule.improvement,
                ];

                for (
                    const recommendation
                    of recommendations
                ) {

                    expect(
                        typeof recommendation
                    ).toBe("string");

                    expect(
                        recommendation.trim().length
                    ).toBeGreaterThan(0);

                }

            }

        });


        it("contains three actions for every configured rule and insight type", () => {

            const allRules = [

                DEFAULT_RECOMMENDATIONS,

                ...categoryFallbackCases.map(
                    ({ rule }) => rule
                ),

                ...specificRuleCases.map(
                    ({ rule }) => rule
                ),

            ];

            for (const rule of allRules) {

                expect(rule.strength)
                    .toHaveLength(3);

                expect(rule.improvement)
                    .toHaveLength(3);

            }

        });


        it("contains no duplicate actions within configured rules", () => {

            const allRules = [

                DEFAULT_RECOMMENDATIONS,

                ...categoryFallbackCases.map(
                    ({ rule }) => rule
                ),

                ...specificRuleCases.map(
                    ({ rule }) => rule
                ),

            ];

            for (const rule of allRules) {

                expect(
                    new Set(rule.strength).size
                ).toBe(rule.strength.length);

                expect(
                    new Set(rule.improvement).size
                ).toBe(rule.improvement.length);

            }

        });


        it("removes duplicate recommendations", () => {

            const original =
                DEFAULT_RECOMMENDATIONS.improvement;

            try {

                DEFAULT_RECOMMENDATIONS.improvement = [
                    "Action A",
                    "Action A",
                    "Action B",
                    "Action B",
                ];

                const insight = createImprovement(
                    "Unknown Category",
                    "Unknown Topic"
                );

                expect(
                    generateRecommendations(insight)
                ).toEqual([
                    "Action A",
                    "Action B",
                ]);

            } finally {

                DEFAULT_RECOMMENDATIONS.improvement =
                    original;

            }

        });


        it("returns an independent recommendation array", () => {

            const insight = createImprovement();

            const first =
                generateRecommendations(insight);

            const second =
                generateRecommendations(insight);

            expect(first).toEqual(second);

            expect(first).not.toBe(second);

            first.push("Temporary action");

            expect(second).toHaveLength(3);

            expect(
                generateRecommendations(insight)
            ).toHaveLength(3);

        });


        it("generates deterministic recommendations", () => {

            const insight = createStrength();

            expect(
                generateRecommendations(insight)
            ).toEqual(
                generateRecommendations(insight)
            );

        });

    });


    // ========================================
    // Attach Recommendations
    // ========================================

    describe("Attach recommendations to insights", () => {

        it("returns an empty array for empty input", () => {

            expect(
                attachRecommendations([])
            ).toEqual([]);

        });


        it("attaches recommendations to a strength", () => {

            const result =
                attachRecommendations([
                    createStrength(),
                ]);

            expect(result).toHaveLength(1);

            expect(
                result[0].recommendations
            ).toHaveLength(3);

            expect(result[0].type)
                .toBe("strength");

        });


        it("attaches recommendations to an improvement", () => {

            const result =
                attachRecommendations([
                    createImprovement(),
                ]);

            expect(result).toHaveLength(1);

            expect(
                result[0].recommendations
            ).toHaveLength(3);

            expect(result[0].type)
                .toBe("improvement");

        });


        it("attaches recommendations to multiple insights", () => {

            const insights = [

                createStrength(
                    "Food",
                    "Taste"
                ),

                createImprovement(
                    "Food",
                    "Temperature"
                ),

                createImprovement(
                    "Service",
                    "Staff Attitude"
                ),

            ];

            const result =
                attachRecommendations(insights);

            expect(result).toHaveLength(3);

            for (const insight of result) {

                expect(
                    insight.recommendations
                ).toHaveLength(3);

            }

        });


        it("preserves the original insight order", () => {

            const insights = [

                createImprovement(
                    "Food",
                    "Temperature"
                ),

                createImprovement(
                    "Service",
                    "Staff Attitude"
                ),

                createStrength(
                    "Food",
                    "Taste"
                ),

            ];

            const result =
                attachRecommendations(insights);

            expect(
                result.map((item) => item.id)
            ).toEqual(
                insights.map((item) => item.id)
            );

        });


        it("does not mutate the original insights", () => {

            const insight = createImprovement();

            const original =
                structuredClone(insight);

            const result =
                attachRecommendations([
                    insight,
                ]);

            expect(insight).toEqual(original);

            expect(
                insight.recommendations
            ).toEqual([]);

            expect(result[0]).not.toBe(insight);

        });


        it("preserves all fields except recommendations", () => {

            const insight = createImprovement();

            const result =
                attachRecommendations([
                    insight,
                ]);

            expect(result[0]).toEqual({

                ...insight,

                recommendations:
                    generateRecommendations(insight),

            });

        });


        it("preserves the strength score", () => {

            const insight = createStrength();

            const result =
                attachRecommendations([
                    insight,
                ]);

            expect(result[0].strengthScore)
                .toBe(77.18);

        });


        it("preserves priority score and level", () => {

            const insight = createImprovement();

            const result =
                attachRecommendations([
                    insight,
                ]);

            expect(result[0].priorityScore)
                .toBe(43.78);

            expect(result[0].priorityLevel)
                .toBe("medium");

        });


        it("replaces previously generated recommendations", () => {

            const insight = createImprovement();

            insight.recommendations = [
                "Old recommendation",
            ];

            const result =
                attachRecommendations([
                    insight,
                ]);

            expect(
                result[0].recommendations
            ).not.toContain(
                "Old recommendation"
            );

            expect(
                result[0].recommendations
            ).toHaveLength(3);

        });


        it("preserves statistics and supporting evidence", () => {

            const insight = createImprovement();

            const result =
                attachRecommendations([
                    insight,
                ]);

            expect(result[0].statistics)
                .toEqual(insight.statistics);

            expect(result[0].evidence)
                .toEqual(insight.evidence);

        });


        it("does not accumulate recommendations when called repeatedly", () => {

            const insights = [
                createImprovement(),
            ];

            const first =
                attachRecommendations(insights);

            const second =
                attachRecommendations(first);

            expect(second).toEqual(first);

            expect(
                second[0].recommendations
            ).toHaveLength(3);

        });

    });

});