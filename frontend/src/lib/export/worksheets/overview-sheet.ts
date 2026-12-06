import type {
    Workbook,
    Worksheet,
} from "exceljs";

import type {
    AnalysisResult,
} from "@/types/analysis";

import type {
    BusinessInsightsResult,
} from "@/lib/insights/business-insights";

import {
    EXPORT_CONFIG,
} from "@/lib/export/export-config";

import {
    styleHeaderRow,
    styleDataRows,
    styleSentimentCell,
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
// Section Header
// ========================================

function addSectionHeader(
    worksheet: Worksheet,
    title: string
): void {

    const row = worksheet.addRow([title]);

    worksheet.mergeCells(
        row.number,
        1,
        row.number,
        3
    );

    styleHeaderRow(
        worksheet,
        row.number
    );

}


// ========================================
// Metric Row
// ========================================

function addMetric(
    worksheet: Worksheet,
    label: string,
    value: string | number,
    description: string,
    format?: string
): void {

    const row = worksheet.addRow([
        label,
        value,
        description,
    ]);

    row.getCell(1).font = {
        name: layout.fontName,
        size: layout.fontSize,
        bold: true,
        color: {
            argb: colors.text,
        },
    };

    row.getCell(2).font = {
        name: layout.fontName,
        size: 12,
        bold: true,
        color: {
            argb: colors.primary,
        },
    };

    row.getCell(3).font = {
        name: layout.fontName,
        size: 10,
        color: {
            argb: colors.muted,
        },
    };

    row.getCell(3).alignment = {
        vertical: "middle",
        wrapText: true,
    };

    row.height = 32;

    if (format) {
        row.getCell(2).numFmt = format;
    }

}


// ========================================
// Create Overview Worksheet
// ========================================

export function createOverviewSheet(
    workbook: Workbook,
    results: AnalysisResult[],
    insights: BusinessInsightsResult
): Worksheet {

    const worksheet = workbook.addWorksheet(
        EXPORT_CONFIG.sheets.overview
    );

    worksheet.columns = [
        { key: "metric", width: 32 },
        { key: "value", width: 36 },
        { key: "description", width: 72 },
    ];

    worksheet.properties.defaultRowHeight =
        layout.rowHeight;

    worksheet.views = [
        {
            state: "frozen",
            ySplit: 3,
            showGridLines: false,
        },
    ];

    worksheet.properties.tabColor = {
        argb: colors.primary,
    };


    // ====================================
    // Calculate Overview Statistics
    // ====================================

    const totalReviews = results.length;

    const analyzedReviews = results.filter(
        (result) => result.status === "analyzed"
    ).length;

    const unmatchedReviews = results.filter(
        (result) => result.status === "no_aspects"
    ).length;

    const aspects = results.flatMap(
        (result) => result.aspects
    );

    const totalAspects = aspects.length;

    const positive = aspects.filter(
        (aspect) => aspect.sentiment === "positive"
    ).length;

    const neutral = aspects.filter(
        (aspect) => aspect.sentiment === "neutral"
    ).length;

    const negative = aspects.filter(
        (aspect) => aspect.sentiment === "negative"
    ).length;

    const averageConfidence = safeRate(
        aspects.reduce(
            (sum, aspect) =>
                sum + aspect.confidence,
            0
        ),
        totalAspects
    );

    const explicitAspects = aspects.filter(
        (aspect) => aspect.aspectType === "explicit"
    ).length;

    const implicitAspects = aspects.filter(
        (aspect) => aspect.aspectType === "implicit"
    ).length;

    const topStrength = insights.strengths[0];

    const topImprovement = insights.improvements[0];


    // ====================================
    // Report Title
    // ====================================

    worksheet.mergeCells("A1:C1");

    const title = worksheet.getCell("A1");

    title.value = "ReviewInsight AI";

    title.font = {
        name: layout.fontName,
        size: 22,
        bold: true,
        color: {
            argb: colors.white,
        },
    };

    title.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
            argb: colors.primary,
        },
    };

    title.alignment = {
        vertical: "middle",
        horizontal: "left",
        indent: 1,
    };

    worksheet.getRow(1).height = 44;


    // Report Subtitle

    worksheet.mergeCells("A2:C2");

    const subtitle = worksheet.getCell("A2");

    subtitle.value =
        "Customer Feedback Analytics — Executive Summary";

    subtitle.font = {
        name: layout.fontName,
        size: 12,
        color: {
            argb: colors.muted,
        },
    };

    worksheet.getRow(2).height = 26;


    // Generated Date

    worksheet.mergeCells("A3:C3");

    worksheet.getCell("A3").value =
        `Generated at (UTC): ${new Date().toISOString()}`;

    worksheet.getCell("A3").font = {
        name: layout.fontName,
        size: 10,
        italic: true,
        color: {
            argb: colors.muted,
        },
    };

    worksheet.addRow([]);


    // ====================================
    // Review Overview
    // ====================================

    addSectionHeader(
        worksheet,
        "1. Review Overview"
    );

    addMetric(
        worksheet,
        "Total Reviews",
        totalReviews,
        "Total number of stored review results.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Analyzed Reviews",
        analyzedReviews,
        "Reviews containing detected aspects.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Unmatched Reviews",
        unmatchedReviews,
        "Reviews without detected aspects.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Review Coverage",
        safeRate(analyzedReviews, totalReviews),
        "Percentage of reviews containing detected aspects.",
        numberFormats.percentage
    );

    addMetric(
        worksheet,
        "Total Aspects",
        totalAspects,
        "Total detected aspect mentions.",
        numberFormats.integer
    );

    worksheet.addRow([]);


    // ====================================
    // Sentiment Distribution
    // ====================================

    addSectionHeader(
        worksheet,
        "2. Sentiment Distribution"
    );

    addMetric(
        worksheet,
        "Positive Aspects",
        positive,
        "Aspects classified as positive.",
        numberFormats.integer
    );

    styleSentimentCell(
        worksheet.getRow(
            worksheet.rowCount
        ).getCell(2),
        "positive"
    );

    addMetric(
        worksheet,
        "Positive Rate",
        safeRate(positive, totalAspects),
        "Positive aspects divided by total aspects.",
        numberFormats.percentage
    );

    addMetric(
        worksheet,
        "Neutral Aspects",
        neutral,
        "Aspects classified as neutral.",
        numberFormats.integer
    );

    styleSentimentCell(
        worksheet.getRow(
            worksheet.rowCount
        ).getCell(2),
        "neutral"
    );

    addMetric(
        worksheet,
        "Neutral Rate",
        safeRate(neutral, totalAspects),
        "Neutral aspects divided by total aspects.",
        numberFormats.percentage
    );

    addMetric(
        worksheet,
        "Negative Aspects",
        negative,
        "Aspects classified as negative.",
        numberFormats.integer
    );

    styleSentimentCell(
        worksheet.getRow(
            worksheet.rowCount
        ).getCell(2),
        "negative"
    );

    addMetric(
        worksheet,
        "Negative Rate",
        safeRate(negative, totalAspects),
        "Negative aspects divided by total aspects.",
        numberFormats.percentage
    );

    worksheet.addRow([]);


    // ====================================
    // AI Analysis Statistics
    // ====================================

    addSectionHeader(
        worksheet,
        "3. AI Analysis Statistics"
    );

    addMetric(
        worksheet,
        "Average Confidence",
        averageConfidence,
        "Mean predicted confidence across detected aspects.",
        numberFormats.percentage
    );

    addMetric(
        worksheet,
        "Explicit Aspects",
        explicitAspects,
        "Aspects detected through explicit target mentions.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Implicit Aspects",
        implicitAspects,
        "Aspects detected through implicit expression patterns.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Implicit Aspect Rate",
        safeRate(implicitAspects, totalAspects),
        "Implicit aspects divided by total aspects.",
        numberFormats.percentage
    );

    worksheet.addRow([]);


    // ====================================
    // Business Insights Summary
    // ====================================

    addSectionHeader(
        worksheet,
        "4. Business Insights Summary"
    );

    addMetric(
        worksheet,
        "Analyzed Subcategories",
        insights.statistics.length,
        "Distinct category and subcategory combinations.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Business Strengths",
        insights.strengths.length,
        "Topics meeting the strength detection thresholds.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Improvement Opportunities",
        insights.improvements.length,
        "Topics meeting the improvement detection thresholds.",
        numberFormats.integer
    );

    addMetric(
        worksheet,
        "Top Strength",
        topStrength
            ? `${topStrength.category} / ${topStrength.subcategory}`
            : "Not identified",
        "Highest-ranked business strength."
    );

    addMetric(
        worksheet,
        "Strength Score",
        topStrength
            ? topStrength.strengthScore
            : "N/A",
        "Heuristic strength score from 0 to 100.",
        numberFormats.decimal
    );

    addMetric(
        worksheet,
        "Highest Priority Topic",
        topImprovement
            ? `${topImprovement.category} / ${topImprovement.subcategory}`
            : "Not identified",
        "Highest-ranked improvement opportunity."
    );

    addMetric(
        worksheet,
        "Priority Score",
        topImprovement?.priorityScore ?? "N/A",
        "Heuristic improvement priority score from 0 to 100.",
        numberFormats.decimal
    );

    addMetric(
        worksheet,
        "Priority Level",
        topImprovement?.priorityLevel ?? "N/A",
        "Priority classification based on configured thresholds."
    );

    stylePriorityCell(
        worksheet.getRow(
            worksheet.rowCount
        ).getCell(2),
        topImprovement?.priorityLevel ?? null
    );

    worksheet.addRow([]);


    // ====================================
    // Methodology and Limitations
    // ====================================

    addSectionHeader(
        worksheet,
        "5. Methodology and Limitations"
    );

    const notes = [
        "This report is generated from stored customer review analysis results.",

        "Sentiment predictions are produced by the ReviewInsight AI aspect-based sentiment analysis pipeline.",

        "Business strengths, priority scores and recommendations are generated using predefined business rules.",

        "Strength and priority scores are heuristic indicators, not validated measures of business performance or urgency.",

        "Model confidence does not guarantee prediction accuracy.",

        "Unmatched reviews may contain meaningful feedback that the current extraction pipeline could not detect.",

        "Review coverage measures aspect detection coverage, not model accuracy.",

        "Analysis timestamps do not necessarily represent original customer review dates.",
    ];

    const firstNoteRow = worksheet.rowCount + 1;

    notes.forEach((note) => {

        const row = worksheet.addRow([note]);

        worksheet.mergeCells(
            row.number,
            1,
            row.number,
            3
        );

    });

    styleDataRows(
        worksheet,
        firstNoteRow
    );

    for (
        let rowNumber = firstNoteRow;
        rowNumber <= worksheet.rowCount;
        rowNumber++
    ) {

        const row = worksheet.getRow(rowNumber);

        row.height = 32;

        row.getCell(1).alignment = {
            vertical: "middle",
            wrapText: true,
            indent: 1,
        };

    }

    return worksheet;

}