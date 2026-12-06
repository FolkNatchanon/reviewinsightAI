import type {
    Workbook,
    Worksheet,
} from "exceljs";

import type {
    AnalysisResult,
} from "@/types/analysis";

import {
    EXPORT_CONFIG,
} from "@/lib/export/export-config";

import {
    configureTableWorksheet,
} from "@/lib/export/excel-styles";


const {
    colors,
    layout,
    numberFormats,
} = EXPORT_CONFIG;


// ========================================
// Count Words
// ========================================

function countWords(
    text: string
): number {

    const normalizedText = text.trim();

    if (!normalizedText) {
        return 0;
    }

    return normalizedText
        .split(/\s+/)
        .length;

}


// ========================================
// Create Unmatched Reviews Worksheet
// ========================================

export function createUnmatchedReviewsSheet(
    workbook: Workbook,
    results: AnalysisResult[]
): Worksheet {

    const worksheet = workbook.addWorksheet(
        EXPORT_CONFIG.sheets.unmatchedReviews
    );

    worksheet.properties.tabColor = {
        argb: colors.muted,
    };

    worksheet.properties.defaultRowHeight =
        layout.rowHeight;


    // ====================================
    // Define Columns
    // ====================================

    worksheet.columns = [

        {
            header: "No.",
            key: "number",
            width: 8,
        },

        {
            header: "Review ID",
            key: "reviewId",
            width: 40,
        },

        {
            header: "Review Text",
            key: "review",
            width: 75,
        },

        {
            header: "Character Count",
            key: "characterCount",
            width: 20,
        },

        {
            header: "Word Count",
            key: "wordCount",
            width: 16,
        },

        {
            header: "Status",
            key: "status",
            width: 18,
        },

        {
            header: "Processing Time (ms)",
            key: "processingTime",
            width: 24,
        },

        {
            header: "Analyzed At (UTC)",
            key: "analyzedAt",
            width: 25,
        },

        {
            header: "Analysis Note",
            key: "analysisNote",
            width: 65,
        },

        {
            header: "Suggested Action",
            key: "suggestedAction",
            width: 75,
        },

    ];


    // ====================================
    // Filter Unmatched Reviews
    // ====================================

    const unmatchedReviews = results.filter(
        (result) =>
            result.status === "no_aspects"
    );


    // ====================================
    // Populate Worksheet
    // ====================================

    unmatchedReviews.forEach(
        (result, index) => {

            const analyzedAt = new Date(
                result.analyzedAt
            );

            worksheet.addRow({

                number: index + 1,

                reviewId: result.id,

                review: result.review,

                characterCount:
                    Array.from(result.review).length,

                wordCount:
                    countWords(result.review),

                status: "No aspects",

                processingTime:
                    result.processingTimeMs,

                analyzedAt:
                    Number.isNaN(analyzedAt.getTime())
                        ? result.analyzedAt
                        : analyzedAt,

                analysisNote:
                    "No aspects were detected by the current aspect extraction pipeline.",

                suggestedAction:
                    "Manually review the text. If it contains a relevant business aspect, consider improving the aspect dictionary, extraction patterns, or semantic coverage.",

            });

        }
    );


    // ====================================
    // Configure Worksheet
    // ====================================

    configureTableWorksheet(worksheet);

    worksheet.getRow(1).height = 36;

    worksheet.views = [
        {
            state: "frozen",
            xSplit: 1,
            ySplit: 1,
            showGridLines: false,
        },
    ];


    // ====================================
    // Number Formatting
    // ====================================

    const integerColumns = [

        "number",

        "characterCount",

        "wordCount",

    ];

    integerColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.integer;

    });


    worksheet.getColumn(
        "processingTime"
    ).numFmt = numberFormats.decimal;


    worksheet.getColumn(
        "analyzedAt"
    ).numFmt = numberFormats.dateTime;


    // ====================================
    // Format Data Rows
    // ====================================

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) {
            return;
        }


        // Status Styling

        const statusCell =
            row.getCell("status");

        statusCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: colors.muted,
            },
        };

        statusCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: colors.neutralBackground,
            },
        };


        // Analysis Note

        row.getCell("analysisNote").font = {
            name: layout.fontName,
            size: layout.fontSize,
            color: {
                argb: colors.muted,
            },
        };


        // Suggested Action

        const actionCell =
            row.getCell("suggestedAction");

        actionCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: "FFEFF6FF",
            },
        };

        actionCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            color: {
                argb: colors.primary,
            },
        };


        // Long Text Formatting

        const textColumns = [

            {
                key: "review",
                width: 70,
            },

            {
                key: "analysisNote",
                width: 60,
            },

            {
                key: "suggestedAction",
                width: 70,
            },

        ];

        let maxLines = 1;

        textColumns.forEach(
            ({ key, width }) => {

                const cell = row.getCell(key);

                cell.alignment = {
                    vertical: "top",
                    horizontal: "left",
                    wrapText: true,
                };

                const text = String(
                    cell.value ?? ""
                );

                const estimatedLines = text
                    .split(/\r\n|\r|\n/)
                    .reduce(
                        (total, line) =>
                            total + Math.max(
                                1,
                                Math.ceil(
                                    Array.from(line).length
                                    / width
                                )
                            ),
                        0
                    );

                maxLines = Math.max(
                    maxLines,
                    estimatedLines
                );

            }
        );

        row.height = Math.min(
            409,
            Math.max(
                layout.rowHeight,
                maxLines * 16 + 8
            )
        );

    });

    return worksheet;

}