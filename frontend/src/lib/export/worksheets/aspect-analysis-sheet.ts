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
    styleSentimentCell,
} from "@/lib/export/excel-styles";


const {
    colors,
    layout,
    numberFormats,
} = EXPORT_CONFIG;


// ========================================
// Categorization Method Labels
// ========================================

const METHOD_LABELS: Record<string, string> = {

    dictionary: "Dictionary",

    context_rule: "Context Rule",

    semantic: "Semantic AI",

    dictionary_fallback: "Dictionary Fallback",

    ambiguous_fallback: "Ambiguous Fallback",

    implicit_pattern: "Pattern Detection",

};


// ========================================
// Create Aspect Analysis Worksheet
// ========================================

export function createAspectAnalysisSheet(
    workbook: Workbook,
    results: AnalysisResult[]
): Worksheet {

    const worksheet = workbook.addWorksheet(
        EXPORT_CONFIG.sheets.aspectAnalysis
    );

    worksheet.properties.tabColor = {
        argb: colors.secondary,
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
            header: "Aspect ID",
            key: "aspectId",
            width: 40,
        },

        {
            header: "Review Text",
            key: "review",
            width: 75,
        },

        {
            header: "Target",
            key: "target",
            width: 30,
        },

        {
            header: "Category",
            key: "category",
            width: 20,
        },

        {
            header: "Subcategory",
            key: "subcategory",
            width: 25,
        },

        {
            header: "Sentiment",
            key: "sentiment",
            width: 16,
        },

        {
            header: "Confidence",
            key: "confidence",
            width: 16,
        },

        {
            header: "Positive Probability",
            key: "positiveProbability",
            width: 23,
        },

        {
            header: "Neutral Probability",
            key: "neutralProbability",
            width: 23,
        },

        {
            header: "Negative Probability",
            key: "negativeProbability",
            width: 23,
        },

        {
            header: "Aspect Type",
            key: "aspectType",
            width: 18,
        },

        {
            header: "Categorization Method",
            key: "categorizationMethod",
            width: 28,
        },

        {
            header: "Start Offset",
            key: "startOffset",
            width: 16,
        },

        {
            header: "End Offset",
            key: "endOffset",
            width: 16,
        },

        {
            header: "Analyzed At (UTC)",
            key: "analyzedAt",
            width: 25,
        },

    ];


    // ====================================
    // Populate Aspect Data
    // ====================================

    let aspectNumber = 1;

    results.forEach((result) => {

        const analyzedAt = new Date(
            result.analyzedAt
        );

        result.aspects.forEach((aspect) => {

            worksheet.addRow({

                number: aspectNumber++,

                reviewId: result.id,

                aspectId: aspect.id,

                review: result.review,

                target: aspect.target,

                category: aspect.category,

                subcategory: aspect.subcategory,

                sentiment: aspect.sentiment,

                confidence: aspect.confidence,

                positiveProbability:
                    aspect.probabilities.positive,

                neutralProbability:
                    aspect.probabilities.neutral,

                negativeProbability:
                    aspect.probabilities.negative,

                aspectType:
                    aspect.aspectType === "explicit"
                        ? "Explicit"
                        : "Implicit",

                categorizationMethod:
                    METHOD_LABELS[
                    aspect.categorizationMethod
                    ] ?? aspect.categorizationMethod,

                startOffset: aspect.start,

                endOffset: aspect.end,

                analyzedAt:
                    Number.isNaN(analyzedAt.getTime())
                        ? result.analyzedAt
                        : analyzedAt,

            });

        });

    });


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

    const percentageColumns = [

        "confidence",

        "positiveProbability",

        "neutralProbability",

        "negativeProbability",

    ];

    percentageColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.percentage;

    });

    const integerColumns = [

        "number",

        "startOffset",

        "endOffset",

    ];

    integerColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.integer;

    });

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


        // Review Text

        const reviewCell = row.getCell("review");

        reviewCell.alignment = {
            vertical: "top",
            horizontal: "left",
            wrapText: true,
        };


        // Target Text

        const targetCell = row.getCell("target");

        targetCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: colors.primary,
            },
        };

        targetCell.alignment = {
            vertical: "middle",
            wrapText: true,
        };


        // Estimate Row Height

        const reviewText = String(
            reviewCell.value ?? ""
        );

        const targetText = String(
            targetCell.value ?? ""
        );

        const reviewLines = reviewText
            .split(/\r\n|\r|\n/)
            .reduce(
                (total, line) =>
                    total + Math.max(
                        1,
                        Math.ceil(
                            Array.from(line).length / 70
                        )
                    ),
                0
            );

        const targetLines = targetText
            .split(/\r\n|\r|\n/)
            .reduce(
                (total, line) =>
                    total + Math.max(
                        1,
                        Math.ceil(
                            Array.from(line).length / 28
                        )
                    ),
                0
            );

        row.height = Math.min(
            409,
            Math.max(
                layout.rowHeight,
                Math.max(
                    reviewLines,
                    targetLines
                ) * 16 + 8
            )
        );


        // Sentiment Styling

        const sentimentCell =
            row.getCell("sentiment");

        const sentiment =
            sentimentCell.value;

        if (
            sentiment === "positive" ||
            sentiment === "neutral" ||
            sentiment === "negative"
        ) {

            styleSentimentCell(
                sentimentCell,
                sentiment
            );

        }


        // Low Confidence Highlight

        const confidenceCell =
            row.getCell("confidence");

        const confidence =
            confidenceCell.value;

        if (
            typeof confidence === "number" &&
            confidence < 0.6
        ) {

            confidenceCell.font = {
                name: layout.fontName,
                size: layout.fontSize,
                bold: true,
                color: {
                    argb: colors.medium,
                },
            };

            confidenceCell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: {
                    argb: "FFFEF3C7",
                },
            };

        }


        // Aspect Type Styling

        const aspectTypeCell =
            row.getCell("aspectType");

        const isImplicit =
            aspectTypeCell.value === "Implicit";

        aspectTypeCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: isImplicit
                    ? "FF7C3AED"
                    : colors.secondary,
            },
        };

        aspectTypeCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: isImplicit
                    ? "FFF3E8FF"
                    : "FFDBEAFE",
            },
        };

    });

    return worksheet;

}