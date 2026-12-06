import {
    describe,
    it,
    expect,
    beforeEach,
} from "vitest";

import {
    normalizeDictionaryText,
    calculateDictionarySummary,
    getDictionarySource,
    buildDictionaryView,
    filterDictionaryView,
    keywordExists,
} from "./dictionary-utils";

import type {
    DefaultDictionary,
    CustomDictionary,
} from "@/types/categories";


// ========================================
// Test Fixtures
// ========================================

let defaultDictionary: DefaultDictionary;
let customDictionary: CustomDictionary;

beforeEach(() => {
    defaultDictionary = {
        Food: {
            Taste: ["taste", "flavor"],
            "Menu Items": ["pizza", "pasta"],
        },
        Service: {
            "Staff Attitude": ["waiter", "staff"],
        },
        Price: {
            Affordability: ["price", "cost"],
        },
    };

    customDictionary = {
        Food: {
            "Menu Items": ["ramen"],
            "Dietary Options": ["vegan options"],
        },
        Delivery: {
            Packaging: ["packaging", "container"],
            "Delivery Speed": ["courier"],
        },
    };
});


// ========================================
// 1. Text Normalization (5 Tests)
// ========================================

describe("Text Normalization", () => {

    it("removes leading whitespace", () => {
        expect(
            normalizeDictionaryText("   Food")
        ).toBe("Food");
    });

    it("removes trailing whitespace", () => {
        expect(
            normalizeDictionaryText("Food   ")
        ).toBe("Food");
    });

    it("normalizes multiple spaces", () => {
        expect(
            normalizeDictionaryText("Delivery    Speed")
        ).toBe("Delivery Speed");
    });

    it("normalizes tabs and newlines", () => {
        expect(
            normalizeDictionaryText("Delivery\t\nSpeed")
        ).toBe("Delivery Speed");
    });

    it("returns an empty string for whitespace-only input", () => {
        expect(
            normalizeDictionaryText("   ")
        ).toBe("");
    });

});


// ========================================
// 2. Dictionary Summary (5 Tests)
// ========================================

describe("Dictionary Summary", () => {

    it("calculates the default dictionary summary", () => {
        const result = calculateDictionarySummary(
            defaultDictionary
        );

        expect(result).toEqual({
            totalCategories: 3,
            totalSubcategories: 4,
            totalKeywords: 8,
        });
    });

    it("calculates the custom dictionary summary", () => {
        const result = calculateDictionarySummary(
            customDictionary
        );

        expect(result).toEqual({
            totalCategories: 2,
            totalSubcategories: 4,
            totalKeywords: 5,
        });
    });

    it("returns zero counts for an empty dictionary", () => {
        const result = calculateDictionarySummary({});

        expect(result).toEqual({
            totalCategories: 0,
            totalSubcategories: 0,
            totalKeywords: 0,
        });
    });

    it("counts empty categories", () => {
        const result = calculateDictionarySummary({
            Delivery: {},
        });

        expect(result).toEqual({
            totalCategories: 1,
            totalSubcategories: 0,
            totalKeywords: 0,
        });
    });

    it("counts empty subcategories", () => {
        const result = calculateDictionarySummary({
            Delivery: {
                Packaging: [],
                Tracking: [],
            },
        });

        expect(result).toEqual({
            totalCategories: 1,
            totalSubcategories: 2,
            totalKeywords: 0,
        });
    });

});


// ========================================
// 3. Dictionary Source (3 Tests)
// ========================================

describe("Dictionary Source", () => {

    it("returns default for default-only data", () => {
        expect(
            getDictionarySource(true, false)
        ).toBe("default");
    });

    it("returns custom for custom-only data", () => {
        expect(
            getDictionarySource(false, true)
        ).toBe("custom");
    });

    it("returns mixed for combined data", () => {
        expect(
            getDictionarySource(true, true)
        ).toBe("mixed");
    });

});


// ========================================
// 4. Dictionary View (12 Tests)
// ========================================

describe("Dictionary View", () => {

    it("combines default and custom categories", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        expect(result).toHaveLength(4);

        expect(
            result.map((category) => category.name)
        ).toEqual(
            expect.arrayContaining([
                "Food",
                "Service",
                "Price",
                "Delivery",
            ])
        );
    });

    it("identifies default-only categories", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const service = result.find(
            (category) => category.name === "Service"
        );

        expect(service?.source).toBe("default");
    });

    it("identifies custom-only categories", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const delivery = result.find(
            (category) => category.name === "Delivery"
        );

        expect(delivery?.source).toBe("custom");
    });

    it("identifies mixed categories", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const food = result.find(
            (category) => category.name === "Food"
        );

        expect(food?.source).toBe("mixed");
    });

    it("protects default categories from editing", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const food = result.find(
            (category) => category.name === "Food"
        );

        expect(food?.isDefault).toBe(true);
        expect(food?.isEditable).toBe(false);
    });

    it("allows editing custom categories", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const delivery = result.find(
            (category) => category.name === "Delivery"
        );

        expect(delivery?.isDefault).toBe(false);
        expect(delivery?.isEditable).toBe(true);
    });

    it("combines default and custom subcategories", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const food = result.find(
            (category) => category.name === "Food"
        );

        expect(food?.subcategories).toHaveLength(3);

        expect(
            food?.subcategories.map(
                (subcategory) => subcategory.name
            )
        ).toEqual(
            expect.arrayContaining([
                "Taste",
                "Menu Items",
                "Dietary Options",
            ])
        );
    });

    it("combines default and custom keywords", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const food = result.find(
            (category) => category.name === "Food"
        );

        const menuItems = food?.subcategories.find(
            (subcategory) =>
                subcategory.name === "Menu Items"
        );

        expect(menuItems?.keywords).toHaveLength(3);

        expect(menuItems?.keywords).toEqual(
            expect.arrayContaining([
                {
                    value: "pizza",
                    source: "default",
                },
                {
                    value: "pasta",
                    source: "default",
                },
                {
                    value: "ramen",
                    source: "custom",
                },
            ])
        );

        expect(menuItems?.source).toBe("mixed");
    });

    it("protects default subcategories from editing", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const food = result.find(
            (category) => category.name === "Food"
        );

        const menuItems = food?.subcategories.find(
            (subcategory) =>
                subcategory.name === "Menu Items"
        );

        expect(menuItems?.isDefault).toBe(true);
        expect(menuItems?.isEditable).toBe(false);
    });

    it("allows editing custom subcategories", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const food = result.find(
            (category) => category.name === "Food"
        );

        const dietaryOptions = food?.subcategories.find(
            (subcategory) =>
                subcategory.name === "Dietary Options"
        );

        expect(dietaryOptions?.source).toBe("custom");
        expect(dietaryOptions?.isDefault).toBe(false);
        expect(dietaryOptions?.isEditable).toBe(true);
    });

    it("calculates category and subcategory keyword counts", () => {
        const result = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const food = result.find(
            (category) => category.name === "Food"
        );

        expect(food?.totalSubcategories).toBe(3);
        expect(food?.defaultKeywordCount).toBe(4);
        expect(food?.customKeywordCount).toBe(2);
        expect(food?.totalKeywords).toBe(6);

        const menuItems = food?.subcategories.find(
            (subcategory) =>
                subcategory.name === "Menu Items"
        );

        expect(menuItems?.defaultKeywordCount).toBe(2);
        expect(menuItems?.customKeywordCount).toBe(1);
        expect(menuItems?.totalKeywords).toBe(3);
    });

    it("does not mutate either input dictionary", () => {
        const originalDefault = structuredClone(
            defaultDictionary
        );

        const originalCustom = structuredClone(
            customDictionary
        );

        buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        expect(defaultDictionary).toEqual(originalDefault);
        expect(customDictionary).toEqual(originalCustom);
    });

});


// ========================================
// 5. Dictionary Filtering & Search
// (10 Tests)
// ========================================

describe("Dictionary Filtering and Search", () => {

    it("returns all categories with the all filter", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "all",
            ""
        );

        expect(result).toHaveLength(4);
    });

    it("returns default and mixed categories with the default filter", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "default",
            ""
        );

        expect(result).toHaveLength(3);

        expect(
            result.map((category) => category.name)
        ).toEqual(
            expect.arrayContaining([
                "Food",
                "Service",
                "Price",
            ])
        );

        expect(
            result.some(
                (category) => category.name === "Delivery"
            )
        ).toBe(false);
    });

    it("returns custom and mixed categories with the custom filter", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "custom",
            ""
        );

        expect(result).toHaveLength(2);

        expect(
            result.map((category) => category.name)
        ).toEqual(
            expect.arrayContaining([
                "Food",
                "Delivery",
            ])
        );
    });

    it("searches by category name", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "all",
            "Delivery"
        );

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Delivery");
    });

    it("searches by subcategory name", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "all",
            "Dietary Options"
        );

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Food");
    });

    it("searches by keyword", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "all",
            "ramen"
        );

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Food");
    });

    it("supports case-insensitive search", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "all",
            "RAMEN"
        );

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Food");
    });

    it("supports partial keyword matching", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "all",
            "veg"
        );

        expect(result).toHaveLength(1);
        expect(result[0].name).toBe("Food");
    });

    it("returns an empty array when no matches exist", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "all",
            "nonexistent keyword"
        );

        expect(result).toEqual([]);
    });

    it("applies the source filter and search together", () => {
        const view = buildDictionaryView(
            defaultDictionary,
            customDictionary
        );

        const result = filterDictionaryView(
            view,
            "custom",
            "waiter"
        );

        expect(result).toEqual([]);
    });

});


// ========================================
// 6. Keyword Existence (5 Tests)
// ========================================

describe("Keyword Existence", () => {

    it("finds an existing default keyword", () => {
        expect(
            keywordExists(
                defaultDictionary,
                "pizza"
            )
        ).toBe(true);
    });

    it("finds an existing custom keyword", () => {
        expect(
            keywordExists(
                customDictionary,
                "ramen"
            )
        ).toBe(true);
    });

    it("returns false for a nonexistent keyword", () => {
        expect(
            keywordExists(
                customDictionary,
                "unknown keyword"
            )
        ).toBe(false);
    });

    it("supports case-insensitive keyword checking", () => {
        expect(
            keywordExists(
                customDictionary,
                "RAMEN"
            )
        ).toBe(true);
    });

    it("normalizes whitespace before checking keywords", () => {
        expect(
            keywordExists(
                customDictionary,
                "   vegan    options   "
            )
        ).toBe(true);
    });

});