import type {
    AspectDictionary,
    DefaultDictionary,
    CustomDictionary,
} from "@/types/categories";


// ========================================
// Constants
// ========================================

const MAX_NAME_LENGTH = 50;
const MAX_KEYWORD_LENGTH = 80;

const RESERVED_NAMES = new Set([
    "__proto__",
    "constructor",
    "prototype",
]);


// ========================================
// Error
// ========================================

export class DictionaryOperationError extends Error {

    constructor(message: string) {

        super(message);

        this.name = "DictionaryOperationError";

    }

}


// ========================================
// Helper Functions
// ========================================

function normalizeText(value: string): string {

    return value.trim().replace(/\s+/g, " ");

}


function normalizeName(value: string): string {

    const normalized = normalizeText(value);

    if (!normalized) {

        throw new DictionaryOperationError(
            "Name is required."
        );

    }

    if (Array.from(normalized).length > MAX_NAME_LENGTH) {

        throw new DictionaryOperationError(
            `Name must not exceed ${MAX_NAME_LENGTH} characters.`
        );

    }

    if (!/[\p{L}\p{N}]/u.test(normalized)) {

        throw new DictionaryOperationError(
            "Name must contain at least one letter or number."
        );

    }

    if (RESERVED_NAMES.has(normalized.toLowerCase())) {

        throw new DictionaryOperationError(
            "This name is reserved."
        );

    }

    return normalized;

}


function normalizeKeyword(value: string): string {

    const normalized =
        normalizeText(value).toLowerCase();

    if (!normalized) {

        throw new DictionaryOperationError(
            "Keyword is required."
        );

    }

    if (Array.from(normalized).length > MAX_KEYWORD_LENGTH) {

        throw new DictionaryOperationError(
            `Keyword must not exceed ${MAX_KEYWORD_LENGTH} characters.`
        );

    }

    if (!/[\p{L}\p{N}]/u.test(normalized)) {

        throw new DictionaryOperationError(
            "Keyword must contain at least one letter or number."
        );

    }

    return normalized;

}


function sameText(
    first: string,
    second: string
): boolean {

    return (
        normalizeText(first).toLowerCase() ===
        normalizeText(second).toLowerCase()
    );

}


function findKey(
    object: object,
    value: string
): string | undefined {

    return Object.keys(object).find(
        (key) => sameText(key, value)
    );

}


function cloneDictionary(
    dictionary: CustomDictionary
): CustomDictionary {

    return structuredClone(dictionary);

}


// ========================================
// Safe Object Property Access
// ========================================

function getOwnValue<T>(
    object: Record<string, T>,
    key: string
): T | undefined {

    return Object.prototype.hasOwnProperty.call(
        object,
        key
    )
        ? object[key]
        : undefined;

}


function getCategory(
    dictionary: AspectDictionary,
    category: string
): Record<string, string[]> {

    const key = findKey(dictionary, category);

    if (key === undefined) {

        return {};

    }

    return getOwnValue(dictionary, key) ?? {};

}


function getOwnKeywords(
    dictionary: AspectDictionary,
    category: string,
    subcategory: string
): string[] {

    const subcategories = getCategory(
        dictionary,
        category
    );

    const key = findKey(
        subcategories,
        subcategory
    );

    if (key === undefined) {

        return [];

    }

    return getOwnValue(
        subcategories,
        key
    ) ?? [];

}


// ========================================
// Ensure Own Category
// ========================================

function ensureOwnCategory(
    dictionary: CustomDictionary,
    category: string
): Record<string, string[]> {

    const existing = getOwnValue(
        dictionary,
        category
    );

    if (existing !== undefined) {

        return existing;

    }

    const created: Record<string, string[]> = {};

    dictionary[category] = created;

    return created;

}


// ========================================
// Ensure Own Subcategory
// ========================================

function ensureOwnSubcategory(
    subcategories: Record<string, string[]>,
    subcategory: string
): string[] {

    const existing = getOwnValue(
        subcategories,
        subcategory
    );

    if (existing !== undefined) {

        return existing;

    }

    const created: string[] = [];

    subcategories[subcategory] = created;

    return created;

}


// ========================================
// Resolve Existing Category
// ========================================

function resolveCategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    category: string
): string {

    const key =
        findKey(defaultDictionary, category) ??
        findKey(customDictionary, category);

    if (key === undefined) {

        throw new DictionaryOperationError(
            `Category "${category}" does not exist.`
        );

    }

    return key;

}


// ========================================
// Resolve Existing Subcategory
// ========================================

function resolveSubcategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    category: string,
    subcategory: string
): string {

    const key =
        findKey(
            getCategory(defaultDictionary, category),
            subcategory
        ) ??
        findKey(
            getCategory(customDictionary, category),
            subcategory
        );

    if (key === undefined) {

        throw new DictionaryOperationError(
            `Subcategory "${subcategory}" does not exist.`
        );

    }

    return key;

}


// ========================================
// Duplicate Keyword Validation
// ========================================

function assertUniqueKeyword(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    keyword: string
): void {

    for (const dictionary of [
        defaultDictionary,
        customDictionary,
    ]) {

        for (const [category, subcategories]
            of Object.entries(dictionary)) {

            for (const [subcategory, keywords]
                of Object.entries(subcategories)) {

                const exists = keywords.some(
                    (existing) => sameText(existing, keyword)
                );

                if (exists) {

                    throw new DictionaryOperationError(
                        `Keyword "${keyword}" already exists in ` +
                        `${category} / ${subcategory}.`
                    );

                }

            }

        }

    }

}


// ========================================
// Clean Empty Default Extensions
// ========================================

function cleanupExtensions(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary
): CustomDictionary {

    for (const category of Object.keys(customDictionary)) {

        const defaultCategoryKey =
            findKey(defaultDictionary, category);

        // Keep intentionally empty custom categories.

        if (defaultCategoryKey === undefined) {

            continue;

        }

        const defaultSubcategories =
            defaultDictionary[defaultCategoryKey];

        const customSubcategories =
            customDictionary[category];

        for (const subcategory of Object.keys(
            customSubcategories
        )) {

            const isDefaultSubcategory =
                findKey(
                    defaultSubcategories,
                    subcategory
                ) !== undefined;

            if (
                isDefaultSubcategory &&
                customSubcategories[subcategory].length === 0
            ) {

                delete customSubcategories[subcategory];

            }

        }

        if (
            Object.keys(customSubcategories).length === 0
        ) {

            delete customDictionary[category];

        }

    }

    return customDictionary;

}


// ========================================
// 1. Add Category
// ========================================

export function addCategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    name: string
): CustomDictionary {

    const category = normalizeName(name);

    if (
        findKey(defaultDictionary, category) !== undefined ||
        findKey(customDictionary, category) !== undefined
    ) {

        throw new DictionaryOperationError(
            `Category "${category}" already exists.`
        );

    }

    const next = cloneDictionary(customDictionary);

    next[category] = {};

    return next;

}


// ========================================
// 2. Rename Category
// ========================================

export function renameCategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    oldName: string,
    newName: string
): CustomDictionary {

    if (findKey(defaultDictionary, oldName) !== undefined) {

        throw new DictionaryOperationError(
            "Default categories cannot be renamed."
        );

    }

    const oldKey = findKey(customDictionary, oldName);

    if (oldKey === undefined) {

        throw new DictionaryOperationError(
            "Custom category does not exist."
        );

    }

    const name = normalizeName(newName);

    const existingCustomKey =
        findKey(customDictionary, name);

    if (
        findKey(defaultDictionary, name) !== undefined ||
        (
            existingCustomKey !== undefined &&
            existingCustomKey !== oldKey
        )
    ) {

        throw new DictionaryOperationError(
            `Category "${name}" already exists.`
        );

    }

    const next = cloneDictionary(customDictionary);

    if (oldKey === name) {

        return next;

    }

    next[name] = next[oldKey];

    delete next[oldKey];

    return next;

}


// ========================================
// 3. Delete Category
// ========================================

export function deleteCategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    name: string
): CustomDictionary {

    if (findKey(defaultDictionary, name) !== undefined) {

        throw new DictionaryOperationError(
            "Default categories cannot be deleted."
        );

    }

    const key = findKey(customDictionary, name);

    if (key === undefined) {

        throw new DictionaryOperationError(
            "Custom category does not exist."
        );

    }

    const next = cloneDictionary(customDictionary);

    delete next[key];

    return next;

}


// ========================================
// 4. Add Subcategory
// ========================================

export function addSubcategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    categoryName: string,
    subcategoryName: string
): CustomDictionary {

    const category = resolveCategory(
        defaultDictionary,
        customDictionary,
        categoryName
    );

    const subcategory =
        normalizeName(subcategoryName);

    if (
        findKey(
            getCategory(defaultDictionary, category),
            subcategory
        ) !== undefined ||
        findKey(
            getCategory(customDictionary, category),
            subcategory
        ) !== undefined
    ) {

        throw new DictionaryOperationError(
            `Subcategory "${subcategory}" already exists.`
        );

    }

    const next = cloneDictionary(customDictionary);

    const customSubcategories = ensureOwnCategory(
        next,
        category
    );

    customSubcategories[subcategory] = [];

    return next;

}


// ========================================
// 5. Rename Subcategory
// ========================================

export function renameSubcategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    categoryName: string,
    oldName: string,
    newName: string
): CustomDictionary {

    const category = resolveCategory(
        defaultDictionary,
        customDictionary,
        categoryName
    );

    const defaultSubcategories =
        getCategory(defaultDictionary, category);

    const customSubcategories =
        getCategory(customDictionary, category);

    if (
        findKey(defaultSubcategories, oldName) !== undefined
    ) {

        throw new DictionaryOperationError(
            "Default subcategories cannot be renamed."
        );

    }

    const oldKey =
        findKey(customSubcategories, oldName);

    if (oldKey === undefined) {

        throw new DictionaryOperationError(
            "Custom subcategory does not exist."
        );

    }

    const name = normalizeName(newName);

    const existingCustomKey =
        findKey(customSubcategories, name);

    if (
        findKey(defaultSubcategories, name) !== undefined ||
        (
            existingCustomKey !== undefined &&
            existingCustomKey !== oldKey
        )
    ) {

        throw new DictionaryOperationError(
            `Subcategory "${name}" already exists.`
        );

    }

    const next = cloneDictionary(customDictionary);

    if (oldKey === name) {

        return next;

    }

    next[category][name] =
        next[category][oldKey];

    delete next[category][oldKey];

    return next;

}


// ========================================
// 6. Delete Subcategory
// ========================================

export function deleteSubcategory(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    categoryName: string,
    subcategoryName: string
): CustomDictionary {

    const category = resolveCategory(
        defaultDictionary,
        customDictionary,
        categoryName
    );

    if (
        findKey(
            getCategory(defaultDictionary, category),
            subcategoryName
        ) !== undefined
    ) {

        throw new DictionaryOperationError(
            "Default subcategories cannot be deleted."
        );

    }

    const key = findKey(
        getCategory(customDictionary, category),
        subcategoryName
    );

    if (key === undefined) {

        throw new DictionaryOperationError(
            "Custom subcategory does not exist."
        );

    }

    const next = cloneDictionary(customDictionary);

    delete next[category][key];

    return cleanupExtensions(
        defaultDictionary,
        next
    );

}


// ========================================
// 7. Add Keyword
// ========================================

export function addKeyword(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    categoryName: string,
    subcategoryName: string,
    value: string
): CustomDictionary {

    const category = resolveCategory(
        defaultDictionary,
        customDictionary,
        categoryName
    );

    const subcategory = resolveSubcategory(
        defaultDictionary,
        customDictionary,
        category,
        subcategoryName
    );

    const keyword = normalizeKeyword(value);

    assertUniqueKeyword(
        defaultDictionary,
        customDictionary,
        keyword
    );

    const next = cloneDictionary(customDictionary);

    const customSubcategories = ensureOwnCategory(
        next,
        category
    );

    const customKeywords = ensureOwnSubcategory(
        customSubcategories,
        subcategory
    );

    customKeywords.push(keyword);

    return next;

}


// ========================================
// 8. Rename Keyword
// ========================================

export function renameKeyword(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    categoryName: string,
    subcategoryName: string,
    oldValue: string,
    newValue: string
): CustomDictionary {

    const category = resolveCategory(
        defaultDictionary,
        customDictionary,
        categoryName
    );

    const subcategory = resolveSubcategory(
        defaultDictionary,
        customDictionary,
        category,
        subcategoryName
    );

    const defaultKeywords = getOwnKeywords(
        defaultDictionary,
        category,
        subcategory
    );

    if (
        defaultKeywords.some(
            (keyword) => sameText(keyword, oldValue)
        )
    ) {

        throw new DictionaryOperationError(
            "Default keywords cannot be renamed."
        );

    }

    const customKeywords = getOwnKeywords(
        customDictionary,
        category,
        subcategory
    );

    const index = customKeywords.findIndex(
        (keyword) => sameText(keyword, oldValue)
    );

    if (index === -1) {

        throw new DictionaryOperationError(
            "Custom keyword does not exist."
        );

    }

    const keyword = normalizeKeyword(newValue);

    const next = cloneDictionary(customDictionary);

    // Remove the original before checking duplicates.

    const nextKeywords = getOwnKeywords(
        next,
        category,
        subcategory
    );

    nextKeywords.splice(index, 1);

    assertUniqueKeyword(
        defaultDictionary,
        next,
        keyword
    );

    nextKeywords.splice(
        index,
        0,
        keyword
    );

    return next;

}


// ========================================
// 9. Delete Keyword
// ========================================

export function deleteKeyword(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary,
    categoryName: string,
    subcategoryName: string,
    value: string
): CustomDictionary {

    const category = resolveCategory(
        defaultDictionary,
        customDictionary,
        categoryName
    );

    const subcategory = resolveSubcategory(
        defaultDictionary,
        customDictionary,
        category,
        subcategoryName
    );

    const defaultKeywords = getOwnKeywords(
        defaultDictionary,
        category,
        subcategory
    );

    if (
        defaultKeywords.some(
            (keyword) => sameText(keyword, value)
        )
    ) {

        throw new DictionaryOperationError(
            "Default keywords cannot be deleted."
        );

    }

    const customKeywords = getOwnKeywords(
        customDictionary,
        category,
        subcategory
    );

    const index = customKeywords.findIndex(
        (keyword) => sameText(keyword, value)
    );

    if (index === -1) {

        throw new DictionaryOperationError(
            "Custom keyword does not exist."
        );

    }

    const next = cloneDictionary(customDictionary);

    const nextKeywords = getOwnKeywords(
        next,
        category,
        subcategory
    );

    nextKeywords.splice(index, 1);

    return cleanupExtensions(
        defaultDictionary,
        next
    );

}