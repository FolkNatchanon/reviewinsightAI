import type {
    Workbook,
    Worksheet,
} from "exceljs";

import type {
    BusinessInsightsResult,
} from "@/lib/insights/business-insights";

import {
    EXPORT_CONFIG,
} from "@/lib/export/export-config";

import {
    configureTableWorksheet,
    stylePriorityCell,
} from "@/lib/export/excel-styles";


const {
    colors,
    layout,
    numberFormats,
} = EXPORT_CONFIG;


// ========================================
// Generate Topic Key
// ========================================

function createTopicKey(
    category: string,
    subcategory: string
): string {

    return JSON.stringify([
        category,
        subcategory,
    ]);

}


// ========================================
// Create Category Summary Worksheet
// ========================================

export function createCategorySummarySheet(
    workbook: Workbook,
    insights: BusinessInsightsResult
): Worksheet {

    const worksheet = workbook.addWorksheet(
        EXPORT_CONFIG.sheets.categorySummary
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
            header: "Category",
            key: "category",
            width: 20,
        },

        {
            header: "Subcategory",
            key: "subcategory",
            width: 26,
        },

        {
            header: "Total Mentions",
            key: "total",
            width: 18,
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
            header: "Positive Rate",
            key: "positiveRate",
            width: 18,
        },

        {
            header: "Neutral Rate",
            key: "neutralRate",
            width: 18,
        },

        {
            header: "Negative Rate",
            key: "negativeRate",
            width: 18,
        },

        {
            header: "Mention Share",
            key: "mentionShare",
            width: 18,
        },

        {
            header: "Unique Reviews",
            key: "uniqueReviews",
            width: 20,
        },

        {
            header: "Positive Reviews",
            key: "positiveReviews",
            width: 20,
        },

        {
            header: "Negative Reviews",
            key: "negativeReviews",
            width: 20,
        },

        {
            header: "Average Confidence",
            key: "averageConfidence",
            width: 24,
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
            header: "Low Confidence Aspects",
            key: "lowConfidenceAspects",
            width: 26,
        },

        {
            header: "Low Confidence Rate",
            key: "lowConfidenceRate",
            width: 24,
        },

        {
            header: "Insight Status",
            key: "insightStatus",
            width: 24,
        },

        {
            header: "Insight Score",
            key: "insightScore",
            width: 18,
        },

        {
            header: "Priority Level",
            key: "priorityLevel",
            width: 18,
        },

    ];


    // ====================================
    // Create Insight Lookup Maps
    // ====================================

    const strengthMap = new Map(
        insights.strengths.map((insight) => [

            createTopicKey(
                insight.category,
                insight.subcategory
            ),

            insight,

        ])
    );

    const improvementMap = new Map(
        insights.improvements.map((insight) => [

            createTopicKey(
                insight.category,
                insight.subcategory
            ),

            insight,

        ])
    );


    // ====================================
    // Sort Statistics
    // ====================================

    const statistics = [
        ...insights.statistics,
    ].sort((a, b) =>

        a.category.localeCompare(b.category) ||

        b.total - a.total ||

        a.subcategory.localeCompare(
            b.subcategory
        )

    );


    // ====================================
    // Populate Worksheet
    // ====================================

    statistics.forEach((item, index) => {

        const topicKey = createTopicKey(
            item.category,
            item.subcategory
        );

        const strength =
            strengthMap.get(topicKey);

        const improvement =
            improvementMap.get(topicKey);

        const insightStatus = strength
            ? "Strength"
            : improvement
                ? "Improvement"
                : "Not flagged";

        const insightScore =
            strength?.strengthScore ??
            improvement?.priorityScore ??
            null;

        worksheet.addRow({

            number: index + 1,

            category: item.category,

            subcategory: item.subcategory,

            total: item.total,

            positive: item.positive,

            neutral: item.neutral,

            negative: item.negative,

            positiveRate:
                item.positiveRate / 100,

            neutralRate:
                item.neutralRate / 100,

            negativeRate:
                item.negativeRate / 100,

            mentionShare:
                item.mentionShare / 100,

            uniqueReviews:
                item.uniqueReviews,

            positiveReviews:
                item.positiveReviews,

            negativeReviews:
                item.negativeReviews,

            averageConfidence:
                item.averageConfidence,

            explicitAspects:
                item.explicitAspects,

            implicitAspects:
                item.implicitAspects,

            lowConfidenceAspects:
                item.lowConfidenceAspects,

            lowConfidenceRate:
                item.lowConfidenceRate / 100,

            insightStatus,

            insightScore,

            priorityLevel:
                improvement?.priorityLevel ??
                null,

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

        "total",

        "positive",

        "neutral",

        "negative",

        "uniqueReviews",

        "positiveReviews",

        "negativeReviews",

        "explicitAspects",

        "implicitAspects",

        "lowConfidenceAspects",

    ];

    integerColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.integer;

    });


    const percentageColumns = [

        "positiveRate",

        "neutralRate",

        "negativeRate",

        "mentionShare",

        "averageConfidence",

        "lowConfidenceRate",

    ];

    percentageColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.percentage;

    });


    worksheet.getColumn(
        "insightScore"
    ).numFmt = numberFormats.decimal;


    // ====================================
    // Format Data Rows
    // ====================================

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) {
            return;
        }


        // Category and Subcategory

        row.getCell("category").font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: colors.primary,
            },
        };

        row.getCell("subcategory").font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: colors.text,
            },
        };


        // Positive Statistics

        [
            "positive",
            "positiveRate",
            "positiveReviews",
        ].forEach((key) => {

            row.getCell(key).font = {
                name: layout.fontName,
                size: layout.fontSize,
                bold: true,
                color: {
                    argb: colors.positive,
                },
            };

        });


        // Neutral Statistics

        [
            "neutral",
            "neutralRate",
        ].forEach((key) => {

            row.getCell(key).font = {
                name: layout.fontName,
                size: layout.fontSize,
                color: {
                    argb: colors.neutral,
                },
            };

        });


        // Negative Statistics

        [
            "negative",
            "negativeRate",
            "negativeReviews",
        ].forEach((key) => {

            row.getCell(key).font = {
                name: layout.fontName,
                size: layout.fontSize,
                bold: true,
                color: {
                    argb: colors.negative,
                },
            };

        });


        // Insight Status

        const statusCell =
            row.getCell("insightStatus");

        const status = statusCell.value;

        const statusColors =
            status === "Strength"
                ? {
                    text: colors.positive,
                    background:
                        colors.positiveBackground,
                }
                : status === "Improvement"
                    ? {
                        text: colors.high,
                        background: "FFFFEDD5",
                    }
                    : {
                        text: colors.muted,
                        background:
                            colors.neutralBackground,
                    };

        statusCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: statusColors.text,
            },
        };

        statusCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: statusColors.background,
            },
        };


        // Insight Score

        const scoreCell =
            row.getCell("insightScore");

        scoreCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb:
                    status === "Strength"
                        ? colors.positive
                        : status === "Improvement"
                            ? colors.high
                            : colors.muted,
            },
        };


        // Priority Level

        const priorityCell =
            row.getCell("priorityLevel");

        const priority = priorityCell.value;

        if (
            priority === "critical" ||
            priority === "high" ||
            priority === "medium" ||
            priority === "low"
        ) {

            stylePriorityCell(
                priorityCell,
                priority
            );

        }


        // Low Confidence Warning

        const lowConfidenceCell =
            row.getCell("lowConfidenceRate");

        const lowConfidenceRate =
            lowConfidenceCell.value;

        if (
            typeof lowConfidenceRate === "number" &&
            lowConfidenceRate > 0
        ) {

            lowConfidenceCell.font = {
                name: layout.fontName,
                size: layout.fontSize,
                bold: true,
                color: {
                    argb: colors.medium,
                },
            };

            lowConfidenceCell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: {
                    argb: "FFFEF3C7",
                },
            };

        }

    });

    return worksheet;

}