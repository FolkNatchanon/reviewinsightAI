import type {
    Cell,
    Worksheet,
} from "exceljs";

import {
    EXPORT_CONFIG,
} from "@/lib/export/export-config";

import type {
    Sentiment,
} from "@/types/analysis";

import type {
    PriorityLevel,
} from "@/types/insights";


const { colors, layout } = EXPORT_CONFIG;


// ========================================
// Header Styling
// ========================================

export function styleHeaderRow(
    worksheet: Worksheet,
    rowNumber = 1
): void {

    const row = worksheet.getRow(rowNumber);

    row.height = layout.headerHeight;

    row.eachCell(
        { includeEmpty: true },
        (cell) => {

            cell.font = {
                name: layout.fontName,
                size: layout.fontSize,
                bold: true,
                color: {
                    argb: colors.white,
                },
            };

            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: {
                    argb: colors.primary,
                },
            };

            cell.alignment = {
                vertical: "middle",
                horizontal: "left",
                wrapText: true,
            };

        }
    );

}


// ========================================
// Data Row Styling
// ========================================

export function styleDataRows(
    worksheet: Worksheet,
    startRow = 2
): void {

    worksheet.eachRow((row, rowNumber) => {

        if (rowNumber < startRow) {
            return;
        }

        row.height = layout.rowHeight;

        row.eachCell(
            { includeEmpty: true },
            (cell) => {

                cell.font = {
                    name: layout.fontName,
                    size: layout.fontSize,
                    color: {
                        argb: colors.text,
                    },
                };

                cell.alignment = {
                    vertical: "middle",
                };

                if (rowNumber % 2 === 0) {

                    cell.fill = {
                        type: "pattern",
                        pattern: "solid",
                        fgColor: {
                            argb: colors.alternateRow,
                        },
                    };

                }

                cell.border = {
                    bottom: {
                        style: "thin",
                        color: {
                            argb: colors.border,
                        },
                    },
                };

            }
        );

    });

}


// ========================================
// Sentiment Styling
// ========================================

export function styleSentimentCell(
    cell: Cell,
    sentiment: Sentiment
): void {

    const sentimentColors = {

        positive: {
            text: colors.positive,
            background: colors.positiveBackground,
        },

        neutral: {
            text: colors.neutral,
            background: colors.neutralBackground,
        },

        negative: {
            text: colors.negative,
            background: colors.negativeBackground,
        },

    };

    const selected = sentimentColors[sentiment];

    cell.font = {
        name: layout.fontName,
        size: layout.fontSize,
        bold: true,
        color: {
            argb: selected.text,
        },
    };

    cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: {
            argb: selected.background,
        },
    };

}


// ========================================
// Priority Styling
// ========================================

export function stylePriorityCell(
    cell: Cell,
    priority: PriorityLevel | null
): void {

    if (!priority) {
        return;
    }

    const priorityColors = {
        critical: colors.critical,
        high: colors.high,
        medium: colors.medium,
        low: colors.low,
    };

    cell.font = {
        name: layout.fontName,
        size: layout.fontSize,
        bold: true,
        color: {
            argb: priorityColors[priority],
        },
    };

}


// ========================================
// Worksheet Table Configuration
// ========================================

export function configureTableWorksheet(
    worksheet: Worksheet,
    headerRow = 1
): void {

    worksheet.views = [
        {
            state: "frozen",
            ySplit: headerRow,
            showGridLines: false,
        },
    ];

    if (worksheet.columnCount > 0) {

        worksheet.autoFilter = {
            from: {
                row: headerRow,
                column: 1,
            },
            to: {
                row: Math.max(
                    headerRow,
                    worksheet.rowCount
                ),
                column: worksheet.columnCount,
            },
        };

    }

    styleHeaderRow(
        worksheet,
        headerRow
    );

    styleDataRows(
        worksheet,
        headerRow + 1
    );

}