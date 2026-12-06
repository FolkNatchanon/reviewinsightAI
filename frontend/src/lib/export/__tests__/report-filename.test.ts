import {
    describe,
    it,
    expect,
} from "vitest";

import {
    generateReportFilename,
} from "@/lib/export/report-filename";


describe("Report Filename Generator", () => {

    it("generates the expected filename", () => {

        const date = new Date(
            2026, 11, 6, 17, 30, 45
        );

        expect(generateReportFilename(date))
            .toBe(
                "ReviewInsight_AI_Report_2026-12-06_17-30-45.xlsx"
            );

    });


    it("pads single-digit date and time values", () => {

        const date = new Date(
            2026, 0, 2, 3, 4, 5
        );

        expect(generateReportFilename(date))
            .toBe(
                "ReviewInsight_AI_Report_2026-01-02_03-04-05.xlsx"
            );

    });


    it("uses the xlsx file extension", () => {

        expect(generateReportFilename())
            .toMatch(/\.xlsx$/);

    });


    it("does not contain invalid Windows filename characters", () => {

        expect(generateReportFilename())
            .not.toMatch(/[<>:"/\\|?*]/);

    });


    it("generates a filename using the current date by default", () => {

        expect(generateReportFilename())
            .toMatch(
                /^ReviewInsight_AI_Report_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}\.xlsx$/
            );

    });


    it("generates different filenames for different timestamps", () => {

        const first = new Date(
            2026, 11, 6, 10, 0, 0
        );

        const second = new Date(
            2026, 11, 6, 10, 0, 1
        );

        expect(generateReportFilename(first))
            .not.toBe(generateReportFilename(second));

    });

});