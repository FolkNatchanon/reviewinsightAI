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
// Create Raw Reviews Worksheet
// ========================================

export function createRawReviewsSheet(
    workbook: Workbook,
    results: AnalysisResult[]
): Worksheet {

    const worksheet = workbook.addWorksheet(
        EXPORT_CONFIG.sheets.rawReviews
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
            header: "Review Text",
            key: "review",
            width: 75,
        },

        {
            header: "Status",
            key: "status",
            width: 18,
        },

        {
            header: "Total Aspects",
            key: "totalAspects",
            width: 16,
        },

        {
            header: "Positive",
            key: "positive",
            width: 12,
        },

        {
            header: "Neutral",
            key: "neutral",
            width: 12,
        },

        {
            header: "Negative",
            key: "negative",
            width: 12,
        },

        {
            header: "Average Confidence",
            key: "averageConfidence",
            width: 23,
        },

        {
            header: "Explicit Aspects",
            key: "explicitAspects",
            width: 20,
        },

        {
            header: "Implicit Aspects",
            key: "implicitAspects",
            width: 20,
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

    ];


    // ====================================
    // Populate Review Data
    // ====================================

    results.forEach((result, index) => {

        const aspects = result.aspects;

        const totalAspects = aspects.length;

        const averageConfidence =
            totalAspects > 0
                ? aspects.reduce(
                    (sum, aspect) =>
                        sum + aspect.confidence,
                    0
                ) / totalAspects
                : null;

        const explicitAspects = aspects.filter(
            (aspect) =>
                aspect.aspectType === "explicit"
        ).length;

        const implicitAspects = aspects.filter(
            (aspect) =>
                aspect.aspectType === "implicit"
        ).length;

        const analyzedAt = new Date(
            result.analyzedAt
        );

        worksheet.addRow({

            number: index + 1,

            reviewId: result.id,

            review: result.review,

            status:
                result.status === "analyzed"
                    ? "Analyzed"
                    : "No aspects",

            totalAspects,

            positive: result.summary.positive,

            neutral: result.summary.neutral,

            negative: result.summary.negative,

            averageConfidence,

            explicitAspects,

            implicitAspects,

            processingTime:
                result.processingTimeMs,

            analyzedAt:
                Number.isNaN(analyzedAt.getTime())
                    ? result.analyzedAt
                    : analyzedAt,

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
            xSplit: 3,
            ySplit: 1,
            showGridLines: false,
        },
    ];


    // ====================================
    // Number Formatting
    // ====================================

    const integerColumns = [
        "number",
        "totalAspects",
        "positive",
        "neutral",
        "negative",
        "explicitAspects",
        "implicitAspects",
    ];

    integerColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.integer;

    });

    worksheet.getColumn(
        "averageConfidence"
    ).numFmt = numberFormats.percentage;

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

        const reviewCell = row.getCell(3);

        reviewCell.alignment = {
            vertical: "top",
            horizontal: "left",
            wrapText: true,
        };


        // Estimate row height for long reviews

        const reviewText = String(
            reviewCell.value ?? ""
        );

        const estimatedLines = reviewText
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

        row.height = Math.min(
            409,
            Math.max(
                layout.rowHeight,
                estimatedLines * 16 + 8
            )
        );


        // Status formatting

        const statusCell = row.getCell(4);

        const isAnalyzed =
            statusCell.value === "Analyzed";

        statusCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: isAnalyzed
                    ? colors.positive
                    : colors.muted,
            },
        };

        statusCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: isAnalyzed
                    ? colors.positiveBackground
                    : colors.neutralBackground,
            },
        };


        // Positive count

        row.getCell(6).font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: colors.positive,
            },
        };


        // Neutral count

        row.getCell(7).font = {
            name: layout.fontName,
            size: layout.fontSize,
            color: {
                argb: colors.neutral,
            },
        };


        // Negative count

        row.getCell(8).font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: colors.negative,
            },
        };

    });

    return worksheet;

}