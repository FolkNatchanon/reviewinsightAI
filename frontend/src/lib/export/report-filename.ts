// ========================================
// Generate Report Filename
// ========================================

export function generateReportFilename(
    date: Date = new Date()
): string {

    const pad = (value: number): string =>
        String(value).padStart(2, "0");

    const year = date.getFullYear();

    const month = pad(
        date.getMonth() + 1
    );

    const day = pad(
        date.getDate()
    );

    const hours = pad(
        date.getHours()
    );

    const minutes = pad(
        date.getMinutes()
    );

    const seconds = pad(
        date.getSeconds()
    );

    const datePart =
        `${year}-${month}-${day}`;

    const timePart =
        `${hours}-${minutes}-${seconds}`;

    return (
        `ReviewInsight_AI_Report_` +
        `${datePart}_${timePart}.xlsx`
    );

}