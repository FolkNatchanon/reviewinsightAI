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
    AnalysisResult,
} from "@/types/analysis";

import {
    loadAnalysisResults,
    saveAnalysisResults,
    deleteAnalysisResult,
    clearAnalysisResults,
} from "@/lib/analysis-storage";


interface AnalysisContextType {
    results: AnalysisResult[];

    isLoading: boolean;

    storageError: string | null;

    addResult: (result: AnalysisResult) => void;

    addResults: (results: AnalysisResult[]) => void;

    removeResult: (id: string) => void;

    clearResults: () => void;
}


const AnalysisContext =
    createContext<AnalysisContextType | null>(null);


export function AnalysisProvider({
    children,
}: {
    children: ReactNode;
}) {

    const [results, setResults] =
        useState<AnalysisResult[]>([]);

    const [isLoading, setIsLoading] =
        useState(true);

    const [storageError, setStorageError] =
        useState<string | null>(null);

    const storageQueue =
        useRef<Promise<void>>(Promise.resolve());


    // ========================================
    // Restore Saved Results
    // ========================================

    useEffect(() => {

        let cancelled = false;

        async function initializeStorage() {

            try {

                const savedResults =
                    await loadAnalysisResults();

                if (!cancelled) {
                    setResults(savedResults);
                }

            } catch (error) {

                console.error(
                    "Failed to restore analysis results:",
                    error
                );

                if (!cancelled) {
                    setStorageError(
                        "Unable to restore saved analysis results."
                    );
                }

            } finally {

                if (!cancelled) {
                    setIsLoading(false);
                }

            }
        }

        void initializeStorage();

        return () => {
            cancelled = true;
        };

    }, []);


    // ========================================
    // Sequential Storage Operations
    // ========================================

    const enqueueStorageOperation = useCallback(
        (operation: () => Promise<void>) => {

            storageQueue.current =
                storageQueue.current

                    .then(operation)

                    .catch((error) => {

                        console.error(
                            "Analysis storage operation failed:",
                            error
                        );

                        setStorageError(
                            "Unable to save or delete local data. " +
                            "Changes may not persist after refreshing."
                        );

                    });

        },
        []
    );


    // ========================================
    // Add Single Result
    // ========================================

    const addResult = useCallback(
        (result: AnalysisResult) => {

            setResults((previous) => [
                result,
                ...previous.filter(
                    (item) => item.id !== result.id
                ),
            ]);

            enqueueStorageOperation(
                () => saveAnalysisResults([result])
            );

        },
        [enqueueStorageOperation]
    );


    // ========================================
    // Add Multiple Results
    // ========================================

    const addResults = useCallback(
        (newResults: AnalysisResult[]) => {

            setResults((previous) => {

                const merged = new Map(
                    previous.map(
                        (item) => [item.id, item]
                    )
                );

                for (const result of newResults) {
                    merged.set(result.id, result);
                }

                return Array.from(
                    merged.values()
                ).sort(
                    (a, b) =>
                        Date.parse(b.analyzedAt) -
                        Date.parse(a.analyzedAt)
                );

            });

            enqueueStorageOperation(
                () => saveAnalysisResults(newResults)
            );

        },
        [enqueueStorageOperation]
    );


    // ========================================
    // Remove Single Result
    // ========================================

    const removeResult = useCallback(
        (id: string) => {

            setResults((previous) =>
                previous.filter(
                    (item) => item.id !== id
                )
            );

            enqueueStorageOperation(
                () => deleteAnalysisResult(id)
            );

        },
        [enqueueStorageOperation]
    );


    // ========================================
    // Clear All Results
    // ========================================

    const clearResults = useCallback(() => {

        setResults([]);

        enqueueStorageOperation(
            () => clearAnalysisResults()
        );

    }, [enqueueStorageOperation]);


    // ========================================
    // Context Provider
    // ========================================

    return (

        <AnalysisContext.Provider
            value={{
                results,
                isLoading,
                storageError,
                addResult,
                addResults,
                removeResult,
                clearResults,
            }}
        >

            {isLoading ? (

                <div
                    role="status"
                    className="flex min-h-screen items-center justify-center"
                >

                    <div className="space-y-4 text-center">

                        <div className="mx-auto size-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />

                        <p className="text-sm text-slate-500">
                            Restoring analysis results...
                        </p>

                    </div>

                </div>

            ) : (

                <>

                    {storageError && (

                        <div
                            role="alert"
                            className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
                        >
                            {storageError}
                        </div>

                    )}

                    {children}

                </>

            )}

        </AnalysisContext.Provider>

    );
}


export function useAnalysis() {

    const context = useContext(AnalysisContext);

    if (!context) {

        throw new Error(
            "useAnalysis must be used within AnalysisProvider"
        );

    }

    return context;
}