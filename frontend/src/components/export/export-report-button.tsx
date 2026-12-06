"use client";

import { useRef, useState } from "react";

import {
    Download,
    Loader2,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type {
    AnalysisResult,
} from "@/types/analysis";

import type {
    ExportReportResult,
} from "@/lib/export/export-report";


// ========================================
// Component Props
// ========================================

interface ExportReportButtonProps {

    results: AnalysisResult[];

    className?: string;

}


// ========================================
// Format File Size
// ========================================

function formatFileSize(
    bytes: number
): string {

    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(2)} KB`;
    }

    return `${(
        bytes / (1024 * 1024)
    ).toFixed(2)} MB`;

}


// ========================================
// Export Report Button
// ========================================

export function ExportReportButton({
    results,
    className,
}: ExportReportButtonProps) {

    const [isExporting, setIsExporting] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    const [exportResult, setExportResult] =
        useState<ExportReportResult | null>(null);

    const exportingRef = useRef(false);


    // ====================================
    // Handle Export
    // ====================================

    async function handleExport() {

        if (
            exportingRef.current ||
            results.length === 0
        ) {
            return;
        }

        exportingRef.current = true;

        setIsExporting(true);

        setError(null);

        setExportResult(null);


        try {

            // Lazy load Excel Export Module

            const { exportExcelReport } =
                await import(
                    "@/lib/export/export-report"
                );


            // Generate and download report

            const result =
                await exportExcelReport(results);

            setExportResult(result);

        } catch (err) {

            console.error(
                "Excel export failed:",
                err
            );

            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to export report. Please try again."
            );

        } finally {

            exportingRef.current = false;

            setIsExporting(false);

        }

    }


    // ====================================
    // Render Component
    // ====================================

    return (

        <div
            className={`flex flex-col gap-2 ${className ?? ""}`}
        >

            <Button
                type="button"
                onClick={handleExport}
                disabled={
                    isExporting ||
                    results.length === 0
                }
                aria-busy={isExporting}
                className="
                    bg-emerald-600
                    text-white
                    hover:bg-emerald-700
                    disabled:opacity-50
                "
            >

                {isExporting ? (

                    <>

                        <Loader2
                            className="mr-2 h-4 w-4 animate-spin"
                        />

                        Exporting...

                    </>

                ) : (

                    <>

                        <Download
                            className="mr-2 h-4 w-4"
                        />

                        Export Report

                    </>

                )}

            </Button>


            {/* Empty State */}

            {results.length === 0 && (

                <p className="text-xs text-muted-foreground">

                    No review data available to export.

                </p>

            )}


            {/* Success State */}

            {exportResult && !isExporting && (

                <div
                    role="status"
                    className="
                        flex items-start gap-2
                        rounded-md
                        border border-emerald-200
                        bg-emerald-50
                        p-3
                        text-emerald-800
                        dark:border-emerald-900
                        dark:bg-emerald-950
                        dark:text-emerald-300
                    "
                >

                    <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                    />

                    <div className="space-y-1">

                        <p className="text-sm font-medium">

                            Report generated successfully

                        </p>

                        <p className="text-xs">

                            {exportResult.totalReviews}
                            {" reviews · "}
                            {exportResult.worksheetCount}
                            {" worksheets · "}
                            {formatFileSize(
                                exportResult.fileSize
                            )}

                        </p>

                        <p className="break-all text-xs">

                            {exportResult.filename}

                        </p>

                    </div>

                </div>

            )}


            {/* Error State */}

            {error && (

                <div
                    role="alert"
                    className="
                        flex items-start gap-2
                        rounded-md
                        border border-red-200
                        bg-red-50
                        p-3
                        text-red-800
                        dark:border-red-900
                        dark:bg-red-950
                        dark:text-red-300
                    "
                >

                    <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                    />

                    <p className="text-sm">

                        {error}

                    </p>

                </div>

            )}

        </div>

    );

}