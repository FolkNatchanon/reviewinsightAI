export type AspectDictionary = Record<
    string,
    Record<string, string[]>
>;

export type DefaultDictionary = AspectDictionary;

export type CustomDictionary = AspectDictionary;

export interface DictionarySummary {
    totalCategories: number;
    totalSubcategories: number;
    totalKeywords: number;
}

export interface CustomDictionaryRequest {
    categories: CustomDictionary;
}

export interface DictionaryResponse {
    categories: AspectDictionary;
    summary: DictionarySummary;
}

export type DefaultDictionaryResponse =
    DictionaryResponse;

export interface CustomDictionaryValidationResponse
    extends DictionaryResponse {
    valid: boolean;
}

export type DictionaryPreviewResponse =
    DictionaryResponse;

// ========================================
// Category Management UI Types
// ========================================

export type DictionarySource =
    | "default"
    | "custom"
    | "mixed";

export type DictionaryFilter =
    | "all"
    | "default"
    | "custom";

export interface DictionaryKeywordView {
    value: string;
    source: "default" | "custom";
}

export interface DictionarySubcategoryView {
    name: string;

    source: DictionarySource;

    keywords: DictionaryKeywordView[];

    defaultKeywordCount: number;

    customKeywordCount: number;

    totalKeywords: number;

    isDefault: boolean;

    isEditable: boolean;
}

export interface DictionaryCategoryView {
    name: string;

    source: DictionarySource;

    subcategories: DictionarySubcategoryView[];

    totalSubcategories: number;

    totalKeywords: number;

    defaultKeywordCount: number;

    customKeywordCount: number;

    isDefault: boolean;

    isEditable: boolean;
}