import type {
    Workbook,
    Worksheet,
} from "exceljs";

import type {
    BusinessInsightsResult,
} from "@/lib/insights/business-insights";

import type {
    BusinessStrength,
    BusinessImprovement,
    InsightEvidence,
} from "@/types/insights";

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


type ExportableInsight =
    | BusinessStrength
    | BusinessImprovement;


// ========================================
// Format Supporting Evidence
// ========================================

function formatEvidence(
    evidence?: InsightEvidence
): string {

    if (!evidence) {
        return "";
    }

    return [

        `Review ID: ${evidence.reviewId}`,

        `Target: ${evidence.aspect.target}`,

        `Sentiment: ${evidence.aspect.sentiment}`,

        `Confidence: ${(
            evidence.aspect.confidence * 100
        ).toFixed(2)}%`,

        `Review: ${evidence.review}`,

    ].join("\n");

}


// ========================================
// Format Recommendations
// ========================================

function formatRecommendations(
    recommendations: string[]
): string {

    return recommendations
        .map(
            (recommendation, index) =>
                `${index + 1}. ${recommendation}`
        )
        .join("\n\n");

}


// ========================================
// Create Business Insights Worksheet
// ========================================

export function createBusinessInsightsSheet(
    workbook: Workbook,
    insights: BusinessInsightsResult
): Worksheet {

    const worksheet = workbook.addWorksheet(
        EXPORT_CONFIG.sheets.businessInsights
    );

    worksheet.properties.tabColor = {
        argb: colors.positive,
    };

    worksheet.properties.defaultRowHeight =
        layout.rowHeight;


    // ====================================
    // Define Columns
    // ====================================

    worksheet.columns = [

        {
            header: "Rank",
            key: "rank",
            width: 10,
        },

        {
            header: "Insight ID",
            key: "insightId",
            width: 48,
        },

        {
            header: "Insight Type",
            key: "type",
            width: 20,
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
            header: "Title",
            key: "title",
            width: 40,
        },

        {
            header: "Description",
            key: "description",
            width: 75,
        },

        {
            header: "Total Mentions",
            key: "totalMentions",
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
            header: "Average Confidence",
            key: "averageConfidence",
            width: 24,
        },

        {
            header: "Strength Score",
            key: "strengthScore",
            width: 20,
        },

        {
            header: "Priority Score",
            key: "priorityScore",
            width: 20,
        },

        {
            header: "Priority Level",
            key: "priorityLevel",
            width: 18,
        },

        {
            header: "Priority Negative Rate",
            key: "priorityNegativeRate",
            width: 26,
        },

        {
            header: "Priority Volume Score",
            key: "volumeScore",
            width: 26,
        },

        {
            header: "Affected Review Rate",
            key: "affectedRate",
            width: 26,
        },

        {
            header: "Negative Rate Contribution",
            key: "negativeRateContribution",
            width: 30,
        },

        {
            header: "Volume Contribution",
            key: "volumeContribution",
            width: 26,
        },

        {
            header: "Affected Rate Contribution",
            key: "affectedRateContribution",
            width: 30,
        },

        {
            header: "Recommendation Count",
            key: "recommendationCount",
            width: 26,
        },

        {
            header: "Recommendations",
            key: "recommendations",
            width: 85,
        },

        {
            header: "Evidence 1",
            key: "evidence1",
            width: 75,
        },

        {
            header: "Evidence 2",
            key: "evidence2",
            width: 75,
        },

        {
            header: "Evidence 3",
            key: "evidence3",
            width: 75,
        },

    ];


    // ====================================
    // Add Insight Row
    // ====================================

    function addInsightRow(
        insight: ExportableInsight,
        rank: number
    ): void {

        const statistics = insight.statistics;

        const isStrength =
            insight.type === "strength";

        const breakdown =
            insight.type === "improvement"
                ? insight.priorityBreakdown
                : undefined;

        worksheet.addRow({

            rank,

            insightId: insight.id,

            type:
                isStrength
                    ? "Strength"
                    : "Improvement",

            category: insight.category,

            subcategory: insight.subcategory,

            title: insight.title,

            description: insight.description,

            totalMentions: statistics.total,

            uniqueReviews:
                statistics.uniqueReviews,

            positiveReviews:
                statistics.positiveReviews,

            negativeReviews:
                statistics.negativeReviews,

            positiveRate:
                statistics.positiveRate / 100,

            neutralRate:
                statistics.neutralRate / 100,

            negativeRate:
                statistics.negativeRate / 100,

            averageConfidence:
                statistics.averageConfidence,

            strengthScore:
                insight.strengthScore ?? null,

            priorityScore:
                insight.priorityScore ?? null,

            priorityLevel:
                insight.priorityLevel ?? null,


            // Priority Breakdown

            priorityNegativeRate:
                breakdown
                    ? breakdown.negativeRate / 100
                    : null,

            volumeScore:
                breakdown?.volumeScore ?? null,

            affectedRate:
                breakdown
                    ? breakdown.affectedRate / 100
                    : null,

            negativeRateContribution:
                breakdown?.negativeRateContribution
                ?? null,

            volumeContribution:
                breakdown?.volumeContribution
                ?? null,

            affectedRateContribution:
                breakdown?.affectedRateContribution
                ?? null,


            // Recommendations

            recommendationCount:
                insight.recommendations.length,

            recommendations:
                formatRecommendations(
                    insight.recommendations
                ),


            // Supporting Evidence

            evidence1:
                formatEvidence(
                    insight.evidence[0]
                ),

            evidence2:
                formatEvidence(
                    insight.evidence[1]
                ),

            evidence3:
                formatEvidence(
                    insight.evidence[2]
                ),

        });

    }


    // ====================================
    // Populate Business Strengths
    // ====================================

    insights.strengths.forEach(
        (insight, index) => {

            addInsightRow(
                insight,
                index + 1
            );

        }
    );


    // ====================================
    // Populate Improvement Opportunities
    // ====================================

    insights.improvements.forEach(
        (insight, index) => {

            addInsightRow(
                insight,
                index + 1
            );

        }
    );


    // ====================================
    // Configure Worksheet
    // ====================================

    configureTableWorksheet(worksheet);

    worksheet.getRow(1).height = 40;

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

        "rank",

        "totalMentions",

        "uniqueReviews",

        "positiveReviews",

        "negativeReviews",

        "recommendationCount",

    ];

    integerColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.integer;

    });


    const percentageColumns = [

        "positiveRate",

        "neutralRate",

        "negativeRate",

        "averageConfidence",

        "priorityNegativeRate",

        "affectedRate",

    ];

    percentageColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.percentage;

    });


    const decimalColumns = [

        "strengthScore",

        "priorityScore",

        "volumeScore",

        "negativeRateContribution",

        "volumeContribution",

        "affectedRateContribution",

    ];

    decimalColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.decimal;

    });


    // ====================================
    // Format Data Rows
    // ====================================

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) {
            return;
        }


        // Insight Type

        const typeCell =
            row.getCell("type");

        const isStrength =
            typeCell.value === "Strength";

        typeCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: isStrength
                    ? colors.positive
                    : colors.high,
            },
        };

        typeCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: isStrength
                    ? colors.positiveBackground
                    : "FFFFEDD5",
            },
        };


        // Rank and Topic

        [
            "rank",
            "category",
            "subcategory",
            "title",
        ].forEach((key) => {

            row.getCell(key).font = {
                name: layout.fontName,
                size: layout.fontSize,
                bold: true,
                color: {
                    argb: colors.primary,
                },
            };

        });


        // Positive Statistics

        [
            "positiveReviews",
            "positiveRate",
            "strengthScore",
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


        // Negative Statistics

        [
            "negativeReviews",
            "negativeRate",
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


        // Priority Score

        row.getCell("priorityScore").font = {
            name: layout.fontName,
            size: 12,
            bold: true,
            color: {
                argb: colors.high,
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


        // Recommendation Highlight

        const recommendationCell =
            row.getCell("recommendations");

        recommendationCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: isStrength
                    ? "FFF0FDF4"
                    : "FFFFF7ED",
            },
        };


        // Long Text Formatting

        const textColumns = [

            {
                key: "title",
                width: 38,
            },

            {
                key: "description",
                width: 70,
            },

            {
                key: "recommendations",
                width: 80,
            },

            {
                key: "evidence1",
                width: 70,
            },

            {
                key: "evidence2",
                width: 70,
            },

            {
                key: "evidence3",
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