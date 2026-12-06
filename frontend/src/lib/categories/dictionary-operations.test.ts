import {
    describe,
    it,
    expect,
    beforeEach,
} from "vitest";

import {
    addCategory,
    renameCategory,
    deleteCategory,
    addSubcategory,
    renameSubcategory,
    deleteSubcategory,
    addKeyword,
    renameKeyword,
    deleteKeyword,
} from "./dictionary-operations";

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
// 1. Category Operations
// ========================================

describe("Category Operations", () => {

    it("creates a new custom category", () => {
        const result = addCategory(
            defaultDictionary,
            customDictionary,
            "Payment"
        );

        expect(result.Payment).toEqual({});
    });

    it("rejects an existing default category", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "Food"
            )
        ).toThrow();
    });

    it("rejects an existing custom category", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "Delivery"
            )
        ).toThrow();
    });

    it("rejects case-insensitive category duplicates", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "DELIVERY"
            )
        ).toThrow();
    });

    it("renames a custom category", () => {
        const result = renameCategory(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Delivery Service"
        );

        expect(result.Delivery).toBeUndefined();

        expect(result["Delivery Service"]).toEqual(
            customDictionary.Delivery
        );
    });

    it("prevents renaming a default category", () => {
        expect(() =>
            renameCategory(
                defaultDictionary,
                customDictionary,
                "Food",
                "Restaurant Food"
            )
        ).toThrow();
    });

    it("rejects renaming to an existing category", () => {
        expect(() =>
            renameCategory(
                defaultDictionary,
                customDictionary,
                "Delivery",
                "Service"
            )
        ).toThrow();
    });

    it("deletes a custom category and its descendants", () => {
        const result = deleteCategory(
            defaultDictionary,
            customDictionary,
            "Delivery"
        );

        expect(result.Delivery).toBeUndefined();
        expect(result.Food).toEqual(customDictionary.Food);
    });

    it("prevents deleting a default category", () => {
        expect(() =>
            deleteCategory(
                defaultDictionary,
                customDictionary,
                "Food"
            )
        ).toThrow();
    });

    it("rejects deleting a nonexistent category", () => {
        expect(() =>
            deleteCategory(
                defaultDictionary,
                customDictionary,
                "Unknown Category"
            )
        ).toThrow();
    });

});


// ========================================
// 2. Subcategory Operations
// ========================================

describe("Subcategory Operations", () => {

    it("adds a subcategory to a custom category", () => {
        const result = addSubcategory(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Tracking"
        );

        expect(result.Delivery.Tracking).toEqual([]);
    });

    it("adds a subcategory to a default category", () => {
        const result = addSubcategory(
            defaultDictionary,
            customDictionary,
            "Food",
            "Presentation"
        );

        expect(result.Food.Presentation).toEqual([]);
    });

    it("creates an extension for an untouched default category", () => {
        const result = addSubcategory(
            defaultDictionary,
            customDictionary,
            "Service",
            "Communication"
        );

        expect(result.Service).toEqual({
            Communication: [],
        });
    });

    it("rejects a duplicate default subcategory", () => {
        expect(() =>
            addSubcategory(
                defaultDictionary,
                customDictionary,
                "Food",
                "Taste"
            )
        ).toThrow();
    });

    it("rejects a duplicate custom subcategory", () => {
        expect(() =>
            addSubcategory(
                defaultDictionary,
                customDictionary,
                "Delivery",
                "PACKAGING"
            )
        ).toThrow();
    });

    it("rejects adding to a nonexistent category", () => {
        expect(() =>
            addSubcategory(
                defaultDictionary,
                customDictionary,
                "Unknown",
                "Example"
            )
        ).toThrow();
    });

    it("renames a custom subcategory", () => {
        const result = renameSubcategory(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Packaging",
            "Packaging Quality"
        );

        expect(result.Delivery.Packaging).toBeUndefined();

        expect(
            result.Delivery["Packaging Quality"]
        ).toEqual(["packaging", "container"]);
    });

    it("prevents renaming a default subcategory", () => {
        expect(() =>
            renameSubcategory(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "Dishes"
            )
        ).toThrow();
    });

    it("rejects renaming to an existing subcategory", () => {
        expect(() =>
            renameSubcategory(
                defaultDictionary,
                customDictionary,
                "Delivery",
                "Packaging",
                "Delivery Speed"
            )
        ).toThrow();
    });

    it("deletes a custom subcategory and its keywords", () => {
        const result = deleteSubcategory(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Packaging"
        );

        expect(result.Delivery.Packaging).toBeUndefined();

        expect(
            result.Delivery["Delivery Speed"]
        ).toEqual(["courier"]);
    });

    it("prevents deleting a default subcategory", () => {
        expect(() =>
            deleteSubcategory(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items"
            )
        ).toThrow();
    });

    it("rejects deleting a nonexistent subcategory", () => {
        expect(() =>
            deleteSubcategory(
                defaultDictionary,
                customDictionary,
                "Food",
                "Unknown"
            )
        ).toThrow();
    });

});


// ========================================
// 3. Keyword Operations
// ========================================

describe("Keyword Operations", () => {

    it("adds a keyword to a custom subcategory", () => {
        const result = addKeyword(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Packaging",
            "delivery box"
        );

        expect(result.Delivery.Packaging).toEqual([
            "packaging",
            "container",
            "delivery box",
        ]);
    });

    it("adds a keyword to a default subcategory", () => {
        const result = addKeyword(
            defaultDictionary,
            customDictionary,
            "Food",
            "Menu Items",
            "udon"
        );

        expect(result.Food["Menu Items"]).toEqual([
            "ramen",
            "udon",
        ]);
    });

    it("creates an extension for a default subcategory", () => {
        const result = addKeyword(
            defaultDictionary,
            customDictionary,
            "Service",
            "Staff Attitude",
            "receptionist"
        );

        expect(result.Service).toEqual({
            "Staff Attitude": ["receptionist"],
        });
    });

    it("normalizes keywords to lowercase", () => {
        const result = addKeyword(
            defaultDictionary,
            customDictionary,
            "Food",
            "Menu Items",
            "UDON"
        );

        expect(result.Food["Menu Items"]).toContain("udon");
    });

    it("normalizes whitespace in multi-word keywords", () => {
        const result = addKeyword(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Delivery Speed",
            "  Delivery    Driver  "
        );

        expect(
            result.Delivery["Delivery Speed"]
        ).toContain("delivery driver");
    });

    it("rejects duplicate default keywords globally", () => {
        expect(() =>
            addKeyword(
                defaultDictionary,
                customDictionary,
                "Delivery",
                "Packaging",
                "pizza"
            )
        ).toThrow();
    });

    it("rejects duplicate custom keywords globally", () => {
        expect(() =>
            addKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "packaging"
            )
        ).toThrow();
    });

    it("rejects case-insensitive keyword duplicates", () => {
        expect(() =>
            addKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "RAMEN"
            )
        ).toThrow();
    });

    it("renames a custom keyword", () => {
        const result = renameKeyword(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Delivery Speed",
            "courier",
            "delivery driver"
        );

        expect(
            result.Delivery["Delivery Speed"]
        ).toEqual(["delivery driver"]);
    });

    it("prevents renaming a default keyword", () => {
        expect(() =>
            renameKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "pizza",
                "flatbread"
            )
        ).toThrow();
    });

    it("rejects renaming to a duplicate keyword", () => {
        expect(() =>
            renameKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "ramen",
                "pizza"
            )
        ).toThrow();
    });

    it("deletes a custom keyword", () => {
        const result = deleteKeyword(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Packaging",
            "container"
        );

        expect(result.Delivery.Packaging).toEqual([
            "packaging",
        ]);
    });

    it("prevents deleting a default keyword", () => {
        expect(() =>
            deleteKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "pizza"
            )
        ).toThrow();
    });

    it("rejects deleting a nonexistent keyword", () => {
        expect(() =>
            deleteKeyword(
                defaultDictionary,
                customDictionary,
                "Delivery",
                "Packaging",
                "unknown keyword"
            )
        ).toThrow();
    });

});


// ========================================
// 4. Input Validation
// ========================================

describe("Input Validation", () => {

    it("rejects an empty category name", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                ""
            )
        ).toThrow();
    });

    it("rejects a whitespace-only category name", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "     "
            )
        ).toThrow();
    });

    it("rejects a category containing only symbols", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "!!!"
            )
        ).toThrow();
    });

    it("rejects category names longer than 50 characters", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "A".repeat(51)
            )
        ).toThrow();
    });

    it("rejects subcategory names longer than 50 characters", () => {
        expect(() =>
            addSubcategory(
                defaultDictionary,
                customDictionary,
                "Food",
                "A".repeat(51)
            )
        ).toThrow();
    });

    it("rejects keywords longer than 80 characters", () => {
        expect(() =>
            addKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "a".repeat(81)
            )
        ).toThrow();
    });

    it("rejects empty keywords", () => {
        expect(() =>
            addKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                ""
            )
        ).toThrow();
    });

    it("rejects keywords containing only symbols", () => {
        expect(() =>
            addKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "@#$%"
            )
        ).toThrow();
    });

    it("normalizes whitespace in category names", () => {
        const result = addCategory(
            defaultDictionary,
            customDictionary,
            "   Payment    Service   "
        );

        expect(result["Payment Service"]).toEqual({});
    });

    it("accepts a category name at the maximum length", () => {
        const name = "A".repeat(50);

        const result = addCategory(
            defaultDictionary,
            customDictionary,
            name
        );

        expect(result[name]).toEqual({});
    });

});


// ========================================
// 5. Dictionary Immutability
// ========================================

describe("Dictionary Immutability", () => {

    it("does not mutate the default dictionary", () => {
        const original = structuredClone(defaultDictionary);

        addKeyword(
            defaultDictionary,
            customDictionary,
            "Food",
            "Menu Items",
            "udon"
        );

        expect(defaultDictionary).toEqual(original);
    });

    it("does not mutate the original custom dictionary", () => {
        const original = structuredClone(customDictionary);

        renameCategory(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Delivery Service"
        );

        expect(customDictionary).toEqual(original);
    });

    it("returns an independent dictionary object", () => {
        const result = addKeyword(
            defaultDictionary,
            customDictionary,
            "Food",
            "Menu Items",
            "udon"
        );

        expect(result).not.toBe(customDictionary);

        expect(result.Food).not.toBe(
            customDictionary.Food
        );

        expect(result.Food["Menu Items"]).not.toBe(
            customDictionary.Food["Menu Items"]
        );

        expect(customDictionary.Food["Menu Items"]).toEqual([
            "ramen",
        ]);
    });

});


// ========================================
// 6. Object Property Edge Cases
// ========================================

describe("Object Property Edge Cases", () => {

    it("rejects __proto__ as a category name", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "__proto__"
            )
        ).toThrow();
    });

    it("rejects constructor as a category name", () => {
        expect(() =>
            addCategory(
                defaultDictionary,
                customDictionary,
                "constructor"
            )
        ).toThrow();
    });

    it("rejects prototype as a subcategory name", () => {
        expect(() =>
            addSubcategory(
                defaultDictionary,
                customDictionary,
                "Food",
                "prototype"
            )
        ).toThrow();
    });

});

// ========================================
// 7. Additional Regression Tests
// ========================================

describe("Additional Regression Tests", () => {

    it("removes empty extensions from default subcategories", () => {
        const result = deleteKeyword(
            defaultDictionary,
            {
                Food: {
                    "Menu Items": ["ramen"],
                },
            },
            "Food",
            "Menu Items",
            "ramen"
        );

        expect(result).toEqual({});
    });

    it("preserves other extensions after deleting the last keyword", () => {
        const result = deleteKeyword(
            defaultDictionary,
            customDictionary,
            "Food",
            "Menu Items",
            "ramen"
        );

        expect(result.Food["Menu Items"]).toBeUndefined();

        expect(result.Food["Dietary Options"]).toEqual([
            "vegan options",
        ]);
    });

    it("preserves empty custom subcategories", () => {
        const result = deleteKeyword(
            defaultDictionary,
            {
                Delivery: {
                    Packaging: ["packaging"],
                },
            },
            "Delivery",
            "Packaging",
            "packaging"
        );

        expect(result).toEqual({
            Delivery: {
                Packaging: [],
            },
        });
    });

    it("preserves empty custom categories", () => {
        const result = deleteSubcategory(
            defaultDictionary,
            {
                Delivery: {
                    Packaging: ["packaging"],
                },
            },
            "Delivery",
            "Packaging"
        );

        expect(result).toEqual({
            Delivery: {},
        });
    });

    it("removes an empty default category extension", () => {
        const result = deleteSubcategory(
            defaultDictionary,
            {
                Food: {
                    "Dietary Options": ["vegan options"],
                },
            },
            "Food",
            "Dietary Options"
        );

        expect(result).toEqual({});
    });

    it("supports case-only category renaming", () => {
        const result = renameCategory(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "DELIVERY"
        );

        expect(result.Delivery).toBeUndefined();

        expect(result.DELIVERY).toEqual(
            customDictionary.Delivery
        );
    });

    it("supports case-only subcategory renaming", () => {
        const result = renameSubcategory(
            defaultDictionary,
            customDictionary,
            "Delivery",
            "Packaging",
            "PACKAGING"
        );

        expect(result.Delivery.Packaging).toBeUndefined();

        expect(result.Delivery.PACKAGING).toEqual([
            "packaging",
            "container",
        ]);
    });

    it("supports renaming a keyword to its normalized value", () => {
        const result = renameKeyword(
            defaultDictionary,
            customDictionary,
            "Food",
            "Menu Items",
            "ramen",
            "RAMEN"
        );

        expect(result).toEqual(customDictionary);
    });

    it("preserves the original dictionary after a failed operation", () => {
        const original = structuredClone(customDictionary);

        expect(() =>
            renameKeyword(
                defaultDictionary,
                customDictionary,
                "Food",
                "Menu Items",
                "ramen",
                "pizza"
            )
        ).toThrow();

        expect(customDictionary).toEqual(original);
    });

    it("allows a deleted keyword to be added again", () => {
        const removed = deleteKeyword(
            defaultDictionary,
            customDictionary,
            "Food",
            "Menu Items",
            "ramen"
        );

        const restored = addKeyword(
            defaultDictionary,
            removed,
            "Food",
            "Menu Items",
            "ramen"
        );

        expect(restored).toEqual(customDictionary);
    });

});


// ========================================
// 8. Object Property Regression Tests
// ========================================

describe("Object Property Regression Tests", () => {

    it("supports custom categories named toString", () => {
        const result = addCategory(
            defaultDictionary,
            customDictionary,
            "toString"
        );

        expect(
            Object.prototype.hasOwnProperty.call(
                result,
                "toString"
            )
        ).toBe(true);

        expect(result["toString"]).toEqual({});
    });

    it("supports custom subcategories named hasOwnProperty", () => {
        const result = addSubcategory(
            defaultDictionary,
            customDictionary,
            "Food",
            "hasOwnProperty"
        );

        expect(
            result.Food["hasOwnProperty"]
        ).toEqual([]);
    });

    it("adds keywords to subcategories named toString", () => {
        const created = addSubcategory(
            defaultDictionary,
            customDictionary,
            "Food",
            "toString"
        );

        const result = addKeyword(
            defaultDictionary,
            created,
            "Food",
            "toString",
            "custom example"
        );

        expect(result.Food["toString"]).toEqual([
            "custom example",
        ]);
    });

    it("renames keywords inside inherited-property subcategories", () => {
        const created = addSubcategory(
            defaultDictionary,
            customDictionary,
            "Food",
            "toString"
        );

        const added = addKeyword(
            defaultDictionary,
            created,
            "Food",
            "toString",
            "custom example"
        );

        const result = renameKeyword(
            defaultDictionary,
            added,
            "Food",
            "toString",
            "custom example",
            "new example"
        );

        expect(result.Food["toString"]).toEqual([
            "new example",
        ]);
    });

    it("deletes keywords inside inherited-property subcategories", () => {
        const created = addSubcategory(
            defaultDictionary,
            customDictionary,
            "Food",
            "toString"
        );

        const added = addKeyword(
            defaultDictionary,
            created,
            "Food",
            "toString",
            "custom example"
        );

        const result = deleteKeyword(
            defaultDictionary,
            added,
            "Food",
            "toString",
            "custom example"
        );

        expect(result.Food["toString"]).toEqual([]);
    });

});

// ========================================
// 9. Safe Initialization Tests
// ========================================

describe("Safe Initialization Tests", () => {

    it("creates an own category extension for an inherited property name", () => {
        const defaults = {
            toString: {
                General: ["original keyword"],
            },
        };

        const result = addSubcategory(
            defaults,
            {},
            "toString",
            "Custom Items"
        );

        expect(Object.keys(result)).toContain("toString");

        expect(result["toString"]).toEqual({
            "Custom Items": [],
        });
    });

    it("creates an own keyword extension for an inherited subcategory name", () => {
        const defaults = {
            Food: {
                toString: ["original keyword"],
            },
        };

        const result = addKeyword(
            defaults,
            {},
            "Food",
            "toString",
            "custom keyword"
        );

        expect(Object.keys(result.Food)).toContain(
            "toString"
        );

        expect(result.Food["toString"]).toEqual([
            "custom keyword",
        ]);
    });

    it("supports keyword CRUD inside inherited-property categories", () => {
        const created = addCategory(
            defaultDictionary,
            {},
            "toString"
        );

        const withSubcategory = addSubcategory(
            defaultDictionary,
            created,
            "toString",
            "hasOwnProperty"
        );

        const added = addKeyword(
            defaultDictionary,
            withSubcategory,
            "toString",
            "hasOwnProperty",
            "custom keyword"
        );

        const renamed = renameKeyword(
            defaultDictionary,
            added,
            "toString",
            "hasOwnProperty",
            "custom keyword",
            "updated keyword"
        );

        expect(
            renamed["toString"]["hasOwnProperty"]
        ).toEqual(["updated keyword"]);

        const deleted = deleteKeyword(
            defaultDictionary,
            renamed,
            "toString",
            "hasOwnProperty",
            "updated keyword"
        );

        expect(deleted).toEqual({
            toString: {
                hasOwnProperty: [],
            },
        });
    });

    it("does not modify Object.prototype during dictionary operations", () => {
        const before = Object.getOwnPropertyDescriptors(
            Object.prototype
        );

        const created = addCategory(
            defaultDictionary,
            {},
            "toString"
        );

        const withSubcategory = addSubcategory(
            defaultDictionary,
            created,
            "toString",
            "valueOf"
        );

        addKeyword(
            defaultDictionary,
            withSubcategory,
            "toString",
            "valueOf",
            "custom keyword"
        );

        expect(
            Object.getOwnPropertyDescriptors(
                Object.prototype
            )
        ).toEqual(before);
    });

});