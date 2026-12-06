import {
    describe,
    it,
    expect,
    beforeAll,
} from "vitest";

import {
    Workbook,
    type Worksheet,
} from "exceljs";

import {
    generateReportWorkbook,
} from "@/lib/export/workbook-generator";

import {
    mockResults,
    unmatchedReview,
} from "./fixtures";


const EXPECTED_SHEETS = [

    "Overview",

    "Raw Reviews",

    "Aspect Analysis",

    "Category Summary",

    "Top Complaints",

    "Business Insights",

    "Unmatched Reviews",

];


describe("Excel Workbook Generator", () => {

    let workbook: Workbook;


    beforeAll(() => {

        workbook = generateReportWorkbook(mockResults);

    });


    function getSheet(name: string): Worksheet {

        const worksheet = workbook.getWorksheet(name);

        if (!worksheet) {

            throw new Error(
                `Worksheet not found: ${name}`
            );

        }

        return worksheet;

    }


    // ====================================
    // Workbook Structure
    // ====================================

    describe("Workbook Structure", () => {

        it("creates exactly seven worksheets", () => {

            expect(workbook.worksheets).toHaveLength(7);

        });


        it("creates worksheets in the correct order", () => {

            expect(
                workbook.worksheets.map(
                    (sheet) => sheet.name
                )
            ).toEqual(EXPECTED_SHEETS);

        });


        it("sets the correct workbook creator", () => {

            expect(workbook.creator)
                .toBe("ReviewInsight AI");

        });


        it("sets workbook creation date", () => {

            expect(workbook.created)
                .toBeInstanceOf(Date);

        });


        it("sets Overview as the active worksheet", () => {

            expect(workbook.views[0].activeTab)
                .toBe(0);

        });

    });


    // ====================================
    // Overview Worksheet
    // ====================================

    describe("Overview Worksheet", () => {

        it("contains report content", () => {

            const sheet = getSheet("Overview");

            expect(sheet.rowCount)
                .toBeGreaterThan(3);

        });


        it("contains the total review count", () => {

            const sheet = getSheet("Overview");

            let found = false;

            sheet.eachRow((row) => {

                if (
                    String(row.getCell(1).value)
                        .trim()
                        .toLowerCase() === "total reviews"
                ) {

                    expect(row.getCell(2).value)
                        .toBe(11);

                    found = true;

                }

            });

            expect(found).toBe(true);

        });

    });


    // ====================================
    // Raw Reviews Worksheet
    // ====================================

    describe("Raw Reviews Worksheet", () => {

        it("contains all eleven reviews", () => {

            const sheet = getSheet("Raw Reviews");

            expect(sheet.actualRowCount)
                .toBe(mockResults.length + 1);

        });


        it("preserves original review IDs", () => {

            const sheet = getSheet("Raw Reviews");

            const ids: unknown[] = [];

            sheet.eachRow((row, rowNumber) => {

                if (rowNumber > 1) {

                    ids.push(row.getCell(2).value);

                }

            });

            expect(ids).toEqual(
                mockResults.map((result) => result.id)
            );

        });


        it("preserves original review text", () => {

            const sheet = getSheet("Raw Reviews");

            mockResults.forEach((result, index) => {

                expect(
                    sheet.getRow(index + 2)
                        .getCell(3).value
                ).toBe(result.review);

            });

        });


        it("stores confidence as a numeric percentage", () => {

            const sheet = getSheet("Raw Reviews");

            const confidence = sheet.getCell("I2");

            expect(confidence.value)
                .toBeCloseTo(0.95);

            expect(confidence.numFmt)
                .toContain("%");

        });


        it("leaves unmatched review confidence blank", () => {

            const sheet = getSheet("Raw Reviews");

            const lastRow = sheet.getRow(
                mockResults.length + 1
            );

            expect(lastRow.getCell(9).value)
                .toBeNull();

        });

    });


    // ====================================
    // Aspect Analysis Worksheet
    // ====================================

    describe("Aspect Analysis Worksheet", () => {

        it("contains exactly ten detected aspects", () => {

            const sheet = getSheet("Aspect Analysis");

            expect(sheet.actualRowCount)
                .toBe(11);

        });


        it("does not create aspect rows for unmatched reviews", () => {

            const sheet = getSheet("Aspect Analysis");

            sheet.eachRow((row, rowNumber) => {

                if (rowNumber === 1) {
                    return;
                }

                row.eachCell((cell) => {

                    expect(cell.value)
                        .not.toBe(unmatchedReview.id);

                });

            });

        });

    });


    // ====================================
    // Category Summary Worksheet
    // ====================================

    describe("Category Summary Worksheet", () => {

        it("contains category statistics", () => {

            const sheet = getSheet("Category Summary");

            expect(sheet.actualRowCount)
                .toBeGreaterThan(1);

        });

    });


    // ====================================
    // Top Complaints Worksheet
    // ====================================

    describe("Top Complaints Worksheet", () => {

        it("contains complaint data", () => {

            const sheet = getSheet("Top Complaints");

            expect(sheet.actualRowCount)
                .toBeGreaterThan(1);

        });

    });


    // ====================================
    // Business Insights Worksheet
    // ====================================

    describe("Business Insights Worksheet", () => {

        it("contains business insight data", () => {

            const sheet = getSheet("Business Insights");

            expect(sheet.actualRowCount)
                .toBeGreaterThan(1);

        });

    });


    // ====================================
    // Unmatched Reviews Worksheet
    // ====================================

    describe("Unmatched Reviews Worksheet", () => {

        it("contains exactly one unmatched review", () => {

            const sheet = getSheet("Unmatched Reviews");

            expect(sheet.actualRowCount)
                .toBe(2);

        });


        it("preserves the unmatched review ID", () => {

            const sheet = getSheet("Unmatched Reviews");

            expect(sheet.getCell("B2").value)
                .toBe(unmatchedReview.id);

        });


        it("preserves the unmatched review text", () => {

            const sheet = getSheet("Unmatched Reviews");

            expect(sheet.getCell("C2").value)
                .toBe(unmatchedReview.review);

        });


        it("calculates character count correctly", () => {

            const sheet = getSheet("Unmatched Reviews");

            expect(sheet.getCell("D2").value)
                .toBe(20);

        });


        it("calculates word count correctly", () => {

            const sheet = getSheet("Unmatched Reviews");

            expect(sheet.getCell("E2").value)
                .toBe(3);

        });


        it("sets the correct unmatched status", () => {

            const sheet = getSheet("Unmatched Reviews");

            expect(sheet.getCell("F2").value)
                .toBe("No aspects");

        });

    });


    // ====================================
    // Edge Cases
    // ====================================

    describe("Edge Cases", () => {

        it("generates a workbook for an empty dataset", () => {

            const emptyWorkbook =
                generateReportWorkbook([]);

            expect(emptyWorkbook.worksheets)
                .toHaveLength(7);

        });


        it("handles a dataset containing only unmatched reviews", () => {

            const unmatchedWorkbook =
                generateReportWorkbook([unmatchedReview]);

            expect(
                unmatchedWorkbook
                    .getWorksheet("Aspect Analysis")
                    ?.actualRowCount
            ).toBe(1);

            expect(
                unmatchedWorkbook
                    .getWorksheet("Unmatched Reviews")
                    ?.actualRowCount
            ).toBe(2);

        });


        it("handles a dataset without unmatched reviews", () => {

            const analyzedResults = mockResults.filter(
                (result) => result.status === "analyzed"
            );

            const analyzedWorkbook =
                generateReportWorkbook(analyzedResults);

            expect(
                analyzedWorkbook
                    .getWorksheet("Unmatched Reviews")
                    ?.actualRowCount
            ).toBe(1);

        });


        it("preserves formula-like review text as plain text", () => {

            const result: typeof unmatchedReview = {

                ...unmatchedReview,

                review: "=1+1",

            };

            const safeWorkbook =
                generateReportWorkbook([result]);

            const cell = safeWorkbook
                .getWorksheet("Raw Reviews")
                ?.getCell("C2");

            expect(cell?.value)
                .toBe("=1+1");

            expect(typeof cell?.value)
                .toBe("string");

        });


        it("does not modify the original analysis results", () => {

            const snapshot =
                JSON.stringify(mockResults);

            generateReportWorkbook(mockResults);

            expect(JSON.stringify(mockResults))
                .toBe(snapshot);

        });

    });


    // ====================================
    // Excel Serialization
    // ====================================

    describe("Excel Serialization", () => {

        it("generates a non-empty Excel buffer", async () => {

            const buffer =
                await workbook.xlsx.writeBuffer();

            expect(buffer.byteLength)
                .toBeGreaterThan(0);

        });


        it("can reopen the generated Excel workbook", async () => {

            const buffer =
                await workbook.xlsx.writeBuffer();

            const restoredWorkbook = new Workbook();

            await restoredWorkbook.xlsx.load(buffer);

            expect(
                restoredWorkbook.worksheets.map(
                    (sheet) => sheet.name
                )
            ).toEqual(EXPECTED_SHEETS);

        });


        it("preserves review data after serialization", async () => {

            const buffer =
                await workbook.xlsx.writeBuffer();

            const restoredWorkbook = new Workbook();

            await restoredWorkbook.xlsx.load(buffer);

            const sheet = restoredWorkbook
                .getWorksheet("Raw Reviews");

            expect(sheet?.actualRowCount)
                .toBe(12);

            expect(sheet?.getCell("C2").value)
                .toBe(mockResults[0].review);

        });

    });

});