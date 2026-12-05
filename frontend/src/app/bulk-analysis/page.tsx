"use client";

import {
    useMemo,
    useState,
    useRef,
    useEffect,
} from "react";

import {
    AlertCircle,
    Sparkles,
    Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/components/layout/page-header";

import { FileUpload } from "@/components/bulk/file-upload";
import { ColumnSelector } from "@/components/bulk/column-selector";
import { DataPreview } from "@/components/bulk/data-preview";
import { ValidationSummary } from "@/components/bulk/validation-summary";

import { BulkProgressCard } from "@/components/bulk/bulk-progress";
import { BulkResults } from "@/components/bulk/bulk-results";

import { parseReviewFile } from "@/lib/file-parser";
import { validateBulkReviews } from "@/lib/bulk-validation";
import { processBulkReviews } from "@/lib/bulk-processor";

import { useAnalysis } from "@/contexts/analysis-context";

import type {
    ParsedFile,
    BulkProgress,
    BulkProcessingResult,
} from "@/types/bulk";

export default function BulkAnalysisPage() {
    const { addResults } = useAnalysis();

    const [file, setFile] =
        useState<ParsedFile | null>(null);

    const [selectedColumn, setSelectedColumn] =
        useState("");

    const [isLoading, setIsLoading] =
        useState(false);

    const [isProcessing, setIsProcessing] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    const [progress, setProgress] =
        useState<BulkProgress | null>(null);

    const [bulkResult, setBulkResult] =
        useState<BulkProcessingResult | null>(null);

    const [stopRequested, setStopRequested] =
        useState(false);

    const stopRef = useRef(false);

    // Stop scheduling new batches when leaving this page

    useEffect(() => {
        return () => {
            stopRef.current = true;
        };
    }, []);

    // Data validation

    const validation = useMemo(() => {
        if (!file || !selectedColumn) {
            return null;
        }

        return validateBulkReviews(
            file,
            selectedColumn
        );
    }, [file, selectedColumn]);

    // Reset previous session

    function resetSession() {
        setProgress(null);
        setBulkResult(null);
        setStopRequested(false);
        setError(null);
    }

    // File upload

    async function handleFileSelect(
        selectedFile: File
    ) {
        if (isProcessing) return;

        setIsLoading(true);

        resetSession();

        setFile(null);
        setSelectedColumn("");

        try {
            const parsed =
                await parseReviewFile(selectedFile);

            setFile(parsed);

            const preferredNames = [
                "review",
                "reviews",
                "review_text",
                "reviewtext",
                "comment",
                "comments",
                "feedback",
                "text",
                "content",
            ];

            const detectedColumn =
                parsed.columns.find((column) =>
                    preferredNames.includes(
                        column.toLowerCase().trim()
                    )
                );

            setSelectedColumn(
                detectedColumn ??
                (parsed.columns.length === 1
                    ? parsed.columns[0]
                    : "")
            );

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to read file."
            );
        } finally {
            setIsLoading(false);
        }
    }

    // Remove file

    function handleRemoveFile() {
        if (isProcessing) return;

        setFile(null);
        setSelectedColumn("");

        resetSession();
    }

    // Change selected column

    function handleColumnChange(column: string) {
        if (isProcessing) return;

        setSelectedColumn(column);

        resetSession();
    }

    // Stop analysis

    function handleStop() {
        stopRef.current = true;
        setStopRequested(true);
    }

    // Start bulk analysis

    async function handleAnalyze() {
        if (
            !validation ||
            validation.validReviews.length === 0 ||
            isProcessing ||
            bulkResult
        ) {
            return;
        }

        resetSession();

        stopRef.current = false;

        setIsProcessing(true);

        try {
            const result = await processBulkReviews({
                reviews: validation.validReviews,

                onProgress: setProgress,

                onBatchComplete: (results) => {
                    addResults(results);
                },

                shouldStop: () => stopRef.current,
            });

            setBulkResult(result);

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Bulk analysis failed."
            );
        } finally {
            setIsProcessing(false);
            setStopRequested(false);
        }
    }

    return (
        <div className="space-y-6">

            <PageHeader
                title="Bulk Analysis"
                description="Upload and analyze multiple customer reviews at once."
            />

            {/* Error */}

            {error && (
                <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                    <AlertCircle className="size-5 shrink-0" />

                    {error}

                </div>
            )}

            {/* File Configuration */}

            <fieldset
                disabled={isProcessing}
                className="min-w-0 space-y-6 disabled:opacity-70"
            >

                <FileUpload
                    file={file}
                    isLoading={isLoading}
                    onFileSelect={handleFileSelect}
                    onRemove={handleRemoveFile}
                />

                {file && (
                    <>

                        <ColumnSelector
                            columns={file.columns}
                            selectedColumn={selectedColumn}
                            onChange={handleColumnChange}
                        />

                        <DataPreview
                            file={file}
                            selectedColumn={selectedColumn}
                        />

                        {validation && (
                            <ValidationSummary
                                validation={validation}
                            />
                        )}

                    </>
                )}

            </fieldset>

            {/* Analyze Button */}

            {validation && (
                <div className="flex justify-end">

                    <Button
                        size="lg"
                        disabled={
                            isProcessing ||
                            isLoading ||
                            bulkResult !== null ||
                            validation.validReviews.length === 0
                        }
                        onClick={handleAnalyze}
                    >

                        {isProcessing ? (
                            <>
                                <Loader2 className="mr-2 size-4 animate-spin" />
                                Analyzing Reviews...
                            </>
                        ) : bulkResult ? (
                            "Session Finished"
                        ) : (
                            <>
                                <Sparkles className="mr-2 size-4" />

                                Analyze{" "}
                                {validation.validReviews.length.toLocaleString()}
                                {" "}Reviews
                            </>
                        )}

                    </Button>

                </div>
            )}

            {/* Processing Progress */}

            {progress && (
                <BulkProgressCard
                    progress={progress}
                    stopRequested={stopRequested}
                    onStop={handleStop}
                />
            )}

            {/* Analysis Results */}

            {bulkResult && (
                <BulkResults result={bulkResult} />
            )}

        </div>
    );
}