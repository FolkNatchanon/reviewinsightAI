import type {
    AspectDictionary,
    DefaultDictionary,
    CustomDictionary,
    DictionarySummary,
    DictionarySource,
    DictionaryFilter,
    DictionaryKeywordView,
    DictionarySubcategoryView,
    DictionaryCategoryView,
} from "@/types/categories";


// ========================================
// Normalize Text
// ========================================

export function normalizeDictionaryText(
    value: string
): string {
    return value
        .trim()
        .replace(/\s+/g, " ");
}


// ========================================
// Calculate Dictionary Summary
// ========================================

export function calculateDictionarySummary(
    dictionary: AspectDictionary
): DictionarySummary {

    let totalSubcategories = 0;
    let totalKeywords = 0;

    for (
        const subcategories
        of Object.values(dictionary)
    ) {

        totalSubcategories +=
            Object.keys(subcategories).length;

        for (
            const keywords
            of Object.values(subcategories)
        ) {

            totalKeywords += keywords.length;

        }

    }

    return {
        totalCategories:
            Object.keys(dictionary).length,

        totalSubcategories,

        totalKeywords,
    };
}


// ========================================
// Determine Dictionary Source
// ========================================

export function getDictionarySource(
    hasDefault: boolean,
    hasCustom: boolean
): DictionarySource {

    if (hasDefault && hasCustom) {
        return "mixed";
    }

    if (hasDefault) {
        return "default";
    }

    return "custom";
}


// ========================================
// Safe Object Access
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


// ========================================
// Build Dictionary View
// ========================================

export function buildDictionaryView(
    defaultDictionary: DefaultDictionary,
    customDictionary: CustomDictionary
): DictionaryCategoryView[] {

    const categoryNames = new Set([
        ...Object.keys(defaultDictionary),
        ...Object.keys(customDictionary),
    ]);

    const categories: DictionaryCategoryView[] = [];

    for (const categoryName of categoryNames) {

        const defaultCategory =
            getOwnValue(
                defaultDictionary,
                categoryName
            );

        const customCategory =
            getOwnValue(
                customDictionary,
                categoryName
            );

        const isDefaultCategory =
            defaultCategory !== undefined;

        const hasCustomCategory =
            customCategory !== undefined;


        const subcategoryNames = new Set([
            ...Object.keys(defaultCategory ?? {}),
            ...Object.keys(customCategory ?? {}),
        ]);

        const subcategories:
            DictionarySubcategoryView[] = [];


        // Build subcategories

        for (
            const subcategoryName
            of subcategoryNames
        ) {

            const defaultKeywords =
                getOwnValue(
                    defaultCategory ?? {},
                    subcategoryName
                );

            const customKeywords =
                getOwnValue(
                    customCategory ?? {},
                    subcategoryName
                );

            const isDefaultSubcategory =
                defaultKeywords !== undefined;

            const hasCustomSubcategory =
                customKeywords !== undefined;


            // Build keyword views

            const keywords:
                DictionaryKeywordView[] = [

                    ...(defaultKeywords ?? []).map(
                        (keyword) => ({
                            value: keyword,
                            source: "default" as const,
                        })
                    ),

                    ...(customKeywords ?? []).map(
                        (keyword) => ({
                            value: keyword,
                            source: "custom" as const,
                        })
                    ),

                ];


            subcategories.push({

                name: subcategoryName,

                source: getDictionarySource(
                    isDefaultSubcategory,
                    hasCustomSubcategory
                ),

                keywords,

                defaultKeywordCount:
                    defaultKeywords?.length ?? 0,

                customKeywordCount:
                    customKeywords?.length ?? 0,

                totalKeywords:
                    keywords.length,

                isDefault:
                    isDefaultSubcategory,

                isEditable:
                    !isDefaultSubcategory,

            });

        }


        // Calculate category statistics

        const defaultKeywordCount =
            subcategories.reduce(
                (total, item) =>
                    total + item.defaultKeywordCount,
                0
            );

        const customKeywordCount =
            subcategories.reduce(
                (total, item) =>
                    total + item.customKeywordCount,
                0
            );


        categories.push({

            name: categoryName,

            source: getDictionarySource(
                isDefaultCategory,
                hasCustomCategory
            ),

            subcategories,

            totalSubcategories:
                subcategories.length,

            totalKeywords:
                defaultKeywordCount +
                customKeywordCount,

            defaultKeywordCount,

            customKeywordCount,

            isDefault:
                isDefaultCategory,

            isEditable:
                !isDefaultCategory,

        });

    }

    return categories;
}


// ========================================
// Filter Dictionary View
// ========================================

export function filterDictionaryView(
    categories: DictionaryCategoryView[],
    filter: DictionaryFilter,
    search: string = ""
): DictionaryCategoryView[] {

    const query =
        normalizeDictionaryText(search)
            .toLowerCase();

    return categories.filter((category) => {

        // Filter by source

        if (
            filter === "default" &&
            category.source === "custom"
        ) {
            return false;
        }

        if (
            filter === "custom" &&
            category.source === "default"
        ) {
            return false;
        }


        // No search query

        if (!query) {
            return true;
        }


        // Search category name

        if (
            category.name
                .toLowerCase()
                .includes(query)
        ) {
            return true;
        }


        // Search subcategories and keywords

        return category.subcategories.some(
            (subcategory) => {

                if (
                    subcategory.name
                        .toLowerCase()
                        .includes(query)
                ) {
                    return true;
                }

                return subcategory.keywords.some(
                    (keyword) =>
                        keyword.value
                            .toLowerCase()
                            .includes(query)
                );

            }
        );

    });

}


// ========================================
// Check Existing Keyword
// ========================================

export function keywordExists(
    dictionary: AspectDictionary,
    keyword: string
): boolean {

    const normalizedKeyword =
        normalizeDictionaryText(keyword)
            .toLowerCase();

    return Object.values(dictionary).some(
        (subcategories) =>

            Object.values(subcategories).some(
                (keywords) =>

                    keywords.some(
                        (existingKeyword) =>

                            normalizeDictionaryText(
                                existingKeyword
                            ).toLowerCase() ===
                            normalizedKeyword
                    )

            )

    );
}