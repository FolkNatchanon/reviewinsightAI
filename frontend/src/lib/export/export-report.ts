import type {
    AnalysisResult,
} from "@/types/analysis";

import {
    generateReportWorkbook,
} from "@/lib/export/workbook-generator";

import {
    generateReportFilename,
} from "@/lib/export/report-filename";


// ========================================
// Excel MIME Type
// ========================================

const EXCEL_MIME_TYPE =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";


// ========================================
// Export Report Result
// ========================================

export interface ExportReportResult {

    filename: string;

    fileSize: number;

    worksheetCount: number;

    totalReviews: number;

}


// ========================================
// Export Excel Report
// ========================================

export async function exportExcelReport(
    results: AnalysisResult[]
): Promise<ExportReportResult> {

    if (
        typeof window === "undefined" ||
        typeof document === "undefined"
    ) {

        throw new Error(
            "Excel report download is only available in the browser."
        );

    }


    // ====================================
    // Validate Dataset
    // ====================================

    if (results.length === 0) {

        throw new Error(
            "No review data available to export."
        );

    }


    // ====================================
    // Generate Workbook
    // ====================================

    const workbook =
        generateReportWorkbook(results);


    // ====================================
    // Convert Workbook to Buffer
    // ====================================

    const buffer =
        await workbook.xlsx.writeBuffer();


    // ====================================
    // Create Browser-Compatible Blob
    // ====================================

    const bytes = new Uint8Array(buffer);

    const arrayBuffer = new ArrayBuffer(
        bytes.byteLength
    );

    new Uint8Array(arrayBuffer).set(bytes);

    const blob = new Blob(
        [arrayBuffer],
        {
            type: EXCEL_MIME_TYPE,
        }
    );


    // ====================================
    // Generate Filename
    // ====================================

    const filename =
        generateReportFilename();


    // ====================================
    // Create Download URL
    // ====================================

    const downloadUrl =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = downloadUrl;

    link.download = filename;

    link.style.display = "none";


    // ====================================
    // Trigger Download
    // ====================================

    try {

        document.body.appendChild(link);

        link.click();

    } finally {

        link.remove();

        window.setTimeout(() => {

            URL.revokeObjectURL(
                downloadUrl
            );

        }, 1000);

    }


    // ====================================
    // Return Export Information
    // ====================================

    return {

        filename,

        fileSize: blob.size,

        worksheetCount:
            workbook.worksheets.length,

        totalReviews:
            results.length,

    };

}