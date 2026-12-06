"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef,
    type ReactNode,
} from "react";

import type {
    AspectDictionary,
    DefaultDictionary,
    CustomDictionary,
    DictionarySummary,
} from "@/types/categories";

import {
    getDefaultDictionary,
    validateCustomDictionary,
    previewDictionary,
} from "@/lib/category-api";

import {
    loadCustomDictionary,
    saveCustomDictionary,
    clearCustomDictionary,
} from "@/lib/category-storage";


// ========================================
// Default Empty Summary
// ========================================

const EMPTY_SUMMARY: DictionarySummary = {
    totalCategories: 0,
    totalSubcategories: 0,
    totalKeywords: 0,
};


// ========================================
// Context Types
// ========================================

interface CategoryContextType {

    defaultDictionary: DefaultDictionary;

    customDictionary: CustomDictionary;

    mergedDictionary: AspectDictionary;

    defaultSummary: DictionarySummary;

    customSummary: DictionarySummary;

    mergedSummary: DictionarySummary;

    isLoading: boolean;

    isSaving: boolean;

    isReady: boolean;

    error: string | null;

    updateCustomDictionary: (
        dictionary: CustomDictionary
    ) => Promise<void>;

    resetCustomDictionary: () => Promise<void>;

    refreshCategories: () => Promise<void>;

}


const CategoryContext =
    createContext<CategoryContextType | null>(
        null
    );


// ========================================
// Calculate Dictionary Summary
// ========================================

function calculateSummary(
    dictionary: AspectDictionary
): DictionarySummary {

    const categories = Object.values(
        dictionary
    );

    return {

        totalCategories: categories.length,

        totalSubcategories: categories.reduce(
            (total, subcategories) =>
                total +
                Object.keys(subcategories).length,
            0
        ),

        totalKeywords: categories.reduce(
            (total, subcategories) =>
                total +
                Object.values(subcategories).reduce(
                    (count, keywords) =>
                        count + keywords.length,
                    0
                ),
            0
        ),

    };

}


// ========================================
// Error Message Helper
// ========================================

function getErrorMessage(
    error: unknown,
    fallback: string
): string {

    return error instanceof Error
        ? error.message
        : fallback;

}


// ========================================
// Category Provider
// ========================================

export function CategoryProvider({
    children,
}: {
    children: ReactNode;
}) {

    const [
        defaultDictionary,
        setDefaultDictionary,
    ] = useState<DefaultDictionary>({});

    const [
        customDictionary,
        setCustomDictionary,
    ] = useState<CustomDictionary>({});

    const [
        mergedDictionary,
        setMergedDictionary,
    ] = useState<AspectDictionary>({});

    const [
        defaultSummary,
        setDefaultSummary,
    ] = useState<DictionarySummary>(
        EMPTY_SUMMARY
    );

    const [
        customSummary,
        setCustomSummary,
    ] = useState<DictionarySummary>(
        EMPTY_SUMMARY
    );

    const [
        mergedSummary,
        setMergedSummary,
    ] = useState<DictionarySummary>(
        EMPTY_SUMMARY
    );

    const [isLoading, setIsLoading] =
        useState(true);

    const [isSaving, setIsSaving] =
        useState(false);

    const [isReady, setIsReady] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    const operationLock = useRef(false);

    const readyRef = useRef(false);

    const mountedRef = useRef(false);

    const requestVersion = useRef(0);


    // ========================================
    // Load Default and Custom Dictionaries
    // ========================================

    const refreshCategories = useCallback(
        async () => {

            if (operationLock.current) {
                return;
            }

            operationLock.current = true;

            const version =
                ++requestVersion.current;

            readyRef.current = false;

            setIsReady(false);

            setIsLoading(true);

            setError(null);

            function isCurrent() {

                return (
                    mountedRef.current &&
                    requestVersion.current === version
                );

            }

            try {

                const savedDictionary =
                    await loadCustomDictionary();

                if (!isCurrent()) {
                    return;
                }

                // Preserve saved custom data even
                // when the backend is unavailable.

                setCustomDictionary(
                    savedDictionary
                );

                setCustomSummary(
                    calculateSummary(savedDictionary)
                );

                const defaultResult =
                    await getDefaultDictionary();

                if (!isCurrent()) {
                    return;
                }

                setDefaultDictionary(
                    defaultResult.categories
                );

                setDefaultSummary(
                    defaultResult.summary
                );

                const previewResult =
                    await previewDictionary(
                        savedDictionary
                    );

                if (!isCurrent()) {
                    return;
                }

                setMergedDictionary(
                    previewResult.categories
                );

                setMergedSummary(
                    previewResult.summary
                );

                readyRef.current = true;

                setIsReady(true);

            } catch (error) {

                if (isCurrent()) {

                    setError(
                        getErrorMessage(
                            error,
                            "Unable to load categories."
                        )
                    );

                }

            } finally {

                if (isCurrent()) {

                    operationLock.current = false;

                    setIsLoading(false);

                }

            }

        },
        []
    );


    // ========================================
    // Initialize Categories
    // ========================================

    useEffect(() => {

        mountedRef.current = true;

        let cancelled = false;

        queueMicrotask(() => {

            if (!cancelled) {
                void refreshCategories();
            }

        });

        return () => {

            cancelled = true;

            mountedRef.current = false;

            requestVersion.current += 1;

            operationLock.current = false;

            readyRef.current = false;

        };

    }, [refreshCategories]);


    // ========================================
    // Validate and Save Custom Dictionary
    // ========================================

    const updateCustomDictionary = useCallback(
        async (
            dictionary: CustomDictionary
        ) => {

            if (operationLock.current) {

                throw new Error(
                    "Another category operation is in progress."
                );

            }

            if (!readyRef.current) {

                throw new Error(
                    "Categories are not ready."
                );

            }

            operationLock.current = true;

            setIsSaving(true);

            setError(null);

            try {

                // Validate and normalize input

                const validated =
                    await validateCustomDictionary(
                        dictionary
                    );

                if (!validated.valid) {

                    throw new Error(
                        "Invalid custom dictionary."
                    );

                }

                // Preview merged dictionary

                const preview =
                    await previewDictionary(
                        validated.categories
                    );

                // Persist before updating state

                await saveCustomDictionary(
                    validated.categories
                );

                if (!mountedRef.current) {
                    return;
                }

                setCustomDictionary(
                    validated.categories
                );

                setCustomSummary(
                    validated.summary
                );

                setMergedDictionary(
                    preview.categories
                );

                setMergedSummary(
                    preview.summary
                );

            } catch (error) {

                if (mountedRef.current) {

                    setError(
                        getErrorMessage(
                            error,
                            "Unable to save custom dictionary."
                        )
                    );

                }

                throw error;

            } finally {

                operationLock.current = false;

                if (mountedRef.current) {

                    setIsSaving(false);

                }

            }

        },
        []
    );


    // ========================================
    // Reset Custom Dictionary
    // ========================================

    const resetCustomDictionary = useCallback(
        async () => {

            if (operationLock.current) {

                throw new Error(
                    "Another category operation is in progress."
                );

            }

            operationLock.current = true;

            setIsSaving(true);

            setError(null);

            try {

                // Delete only the custom dictionary

                await clearCustomDictionary();

                if (!mountedRef.current) {
                    return;
                }

                setCustomDictionary({});

                setCustomSummary(
                    EMPTY_SUMMARY
                );

                setMergedDictionary(
                    defaultDictionary
                );

                setMergedSummary(
                    defaultSummary
                );

            } catch (error) {

                if (mountedRef.current) {

                    setError(
                        getErrorMessage(
                            error,
                            "Unable to reset custom dictionary."
                        )
                    );

                }

                throw error;

            } finally {

                operationLock.current = false;

                if (mountedRef.current) {

                    setIsSaving(false);

                }

            }

        },
        [
            defaultDictionary,
            defaultSummary,
        ]
    );


    // ========================================
    // Context Provider
    // ========================================

    return (

        <CategoryContext.Provider
            value={{

                defaultDictionary,

                customDictionary,

                mergedDictionary,

                defaultSummary,

                customSummary,

                mergedSummary,

                isLoading,

                isSaving,

                isReady,

                error,

                updateCustomDictionary,

                resetCustomDictionary,

                refreshCategories,

            }}
        >

            {children}

        </CategoryContext.Provider>

    );

}


// ========================================
// Custom Hook
// ========================================

export function useCategories() {

    const context = useContext(
        CategoryContext
    );

    if (!context) {

        throw new Error(
            "useCategories must be used within CategoryProvider"
        );

    }

    return context;

}