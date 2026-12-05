"use client";

import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from "react";

import type { AnalysisResult } from "@/types/analysis";

interface AnalysisContextType {
    results: AnalysisResult[];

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

    const addResult = useCallback(
        (result: AnalysisResult) => {
            setResults((previous) => [
                result,
                ...previous.filter(
                    (item) => item.id !== result.id
                ),
            ]);
        },
        []
    );

    const addResults = useCallback(
        (newResults: AnalysisResult[]) => {
            setResults((previous) => {
                const merged = new Map(
                    previous.map((item) => [item.id, item])
                );

                for (const result of newResults) {
                    merged.set(result.id, result);
                }

                return Array.from(merged.values()).sort(
                    (a, b) =>
                        Date.parse(b.analyzedAt) -
                        Date.parse(a.analyzedAt)
                );
            });
        },
        []
    );

    const removeResult = useCallback((id: string) => {
        setResults((previous) =>
            previous.filter((item) => item.id !== id)
        );
    }, []);

    const clearResults = useCallback(() => {
        setResults([]);
    }, []);

    return (
        <AnalysisContext.Provider
            value={{
                results,
                addResult,
                addResults,
                removeResult,
                clearResults,
            }}
        >
            {children}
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