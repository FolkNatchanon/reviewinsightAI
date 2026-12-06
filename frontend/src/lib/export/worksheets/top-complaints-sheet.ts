import type {
    Workbook,
    Worksheet,
} from "exceljs";

import type {
    BusinessInsightsResult,
} from "@/lib/insights/business-insights";

import type {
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


// ========================================
// Percentage Utility
// ========================================

function safeRate(
    numerator: number,
    denominator: number
): number {

    return denominator > 0
        ? numerator / denominator
        : 0;

}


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
// Select Negative Evidence
// ========================================

function selectComplaintEvidence(
    evidence: InsightEvidence[],
    maxItems = 3
): InsightEvidence[] {

    const sortedEvidence = evidence
        .filter(
            (item) =>
                item.aspect.sentiment === "negative"
        )
        .sort(
            (a, b) =>
                b.aspect.confidence -
                a.aspect.confidence
        );

    const selected: InsightEvidence[] = [];

    const usedReviewIds = new Set<string>();

    for (const item of sortedEvidence) {

        if (usedReviewIds.has(item.reviewId)) {
            continue;
        }

        selected.push(item);

        usedReviewIds.add(item.reviewId);

        if (selected.length >= maxItems) {
            break;
        }

    }

    return selected;

}


// ========================================
// Format Evidence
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

        `Confidence: ${(
            evidence.aspect.confidence * 100
        ).toFixed(2)}%`,

        `Review: ${evidence.review}`,

    ].join("\n");

}


// ========================================
// Create Top Complaints Worksheet
// ========================================

export function createTopComplaintsSheet(
    workbook: Workbook,
    insights: BusinessInsightsResult,
    totalReviews: number
): Worksheet {

    const worksheet = workbook.addWorksheet(
        EXPORT_CONFIG.sheets.topComplaints
    );

    worksheet.properties.tabColor = {
        argb: colors.negative,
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
            header: "Negative Mentions",
            key: "negativeMentions",
            width: 22,
        },

        {
            header: "Affected Reviews",
            key: "affectedReviews",
            width: 22,
        },

        {
            header: "Total Topic Mentions",
            key: "totalMentions",
            width: 24,
        },

        {
            header: "Negative Rate",
            key: "negativeRate",
            width: 18,
        },

        {
            header: "Complaint Share",
            key: "complaintShare",
            width: 20,
        },

        {
            header: "Affected Review Rate",
            key: "affectedReviewRate",
            width: 24,
        },

        {
            header: "Average Negative Confidence",
            key: "averageNegativeConfidence",
            width: 30,
        },

        {
            header: "Improvement Flag",
            key: "improvementFlag",
            width: 22,
        },

        {
            header: "Priority Score",
            key: "priorityScore",
            width: 18,
        },

        {
            header: "Priority Level",
            key: "priorityLevel",
            width: 18,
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
    // Calculate Total Negative Mentions
    // ====================================

    const totalNegativeMentions =
        insights.statistics.reduce(
            (sum, item) =>
                sum + item.negative,
            0
        );


    // ====================================
    // Create Improvement Lookup
    // ====================================

    const improvementMap = new Map(
        insights.improvements.map((item) => [

            createTopicKey(
                item.category,
                item.subcategory
            ),

            item,

        ])
    );


    // ====================================
    // Filter and Rank Complaints
    // ====================================

    const complaints = insights.statistics

        .filter(
            (item) => item.negative > 0
        )

        .sort((a, b) =>

            b.negative - a.negative ||

            b.negativeReviews -
            a.negativeReviews ||

            b.negativeRate -
            a.negativeRate ||

            a.category.localeCompare(
                b.category
            ) ||

            a.subcategory.localeCompare(
                b.subcategory
            )

        );


    // ====================================
    // Populate Worksheet
    // ====================================

    complaints.forEach((item, index) => {

        const topicKey = createTopicKey(
            item.category,
            item.subcategory
        );

        const improvement =
            improvementMap.get(topicKey);


        // Negative Confidence

        const negativeEvidence =
            item.evidence.filter(
                (entry) =>
                    entry.aspect.sentiment ===
                    "negative"
            );

        const averageNegativeConfidence =
            negativeEvidence.length > 0
                ? safeRate(
                    negativeEvidence.reduce(
                        (sum, entry) =>
                            sum +
                            entry.aspect.confidence,
                        0
                    ),
                    negativeEvidence.length
                )
                : null;


        // Supporting Evidence

        const evidence =
            selectComplaintEvidence(
                item.evidence
            );


        worksheet.addRow({

            rank: index + 1,

            category: item.category,

            subcategory: item.subcategory,

            negativeMentions: item.negative,

            affectedReviews:
                item.negativeReviews,

            totalMentions: item.total,

            negativeRate:
                item.negativeRate / 100,

            complaintShare:
                safeRate(
                    item.negative,
                    totalNegativeMentions
                ),

            affectedReviewRate:
                safeRate(
                    item.negativeReviews,
                    totalReviews
                ),

            averageNegativeConfidence,

            improvementFlag:
                improvement
                    ? "Flagged"
                    : "Not flagged",

            priorityScore:
                improvement?.priorityScore ??
                null,

            priorityLevel:
                improvement?.priorityLevel ??
                null,

            evidence1:
                formatEvidence(evidence[0]),

            evidence2:
                formatEvidence(evidence[1]),

            evidence3:
                formatEvidence(evidence[2]),

        });

    });


    // ====================================
    // Configure Worksheet
    // ====================================

    configureTableWorksheet(worksheet);

    worksheet.getRow(1).height = 40;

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

        "rank",

        "negativeMentions",

        "affectedReviews",

        "totalMentions",

    ];

    integerColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.integer;

    });


    const percentageColumns = [

        "negativeRate",

        "complaintShare",

        "affectedReviewRate",

        "averageNegativeConfidence",

    ];

    percentageColumns.forEach((key) => {

        worksheet.getColumn(key).numFmt =
            numberFormats.percentage;

    });


    worksheet.getColumn(
        "priorityScore"
    ).numFmt = numberFormats.decimal;


    // ====================================
    // Format Data Rows
    // ====================================

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber === 1) {
            return;
        }


        // Rank

        row.getCell("rank").font = {
            name: layout.fontName,
            size: 14,
            bold: true,
            color: {
                argb: colors.primary,
            },
        };


        // Topic

        [
            "category",
            "subcategory",
        ].forEach((key) => {

            row.getCell(key).font = {
                name: layout.fontName,
                size: layout.fontSize,
                bold: true,
                color: {
                    argb: colors.text,
                },
            };

        });


        // Complaint Metrics

        [
            "negativeMentions",
            "affectedReviews",
            "negativeRate",
            "complaintShare",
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


        // Improvement Flag

        const flagCell =
            row.getCell("improvementFlag");

        const isFlagged =
            flagCell.value === "Flagged";

        flagCell.font = {
            name: layout.fontName,
            size: layout.fontSize,
            bold: true,
            color: {
                argb: isFlagged
                    ? colors.high
                    : colors.muted,
            },
        };

        flagCell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: {
                argb: isFlagged
                    ? "FFFFEDD5"
                    : colors.neutralBackground,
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


        // Evidence Formatting

        let maxLines = 1;

        [
            "evidence1",
            "evidence2",
            "evidence3",
        ].forEach((key) => {

            const cell = row.getCell(key);

            cell.alignment = {
                vertical: "top",
                horizontal: "left",
                wrapText: true,
            };

            cell.font = {
                name: layout.fontName,
                size: 10,
                color: {
                    argb: colors.text,
                },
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
                                Array.from(line).length / 70
                            )
                        ),
                    0
                );

            maxLines = Math.max(
                maxLines,
                estimatedLines
            );

        });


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