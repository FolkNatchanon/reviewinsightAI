export const EXPORT_CONFIG = {

    workbook: {
        creator: "ReviewInsight AI",
        title: "ReviewInsight AI Business Report",
        subject: "Customer Feedback Analytics",
        filePrefix: "ReviewInsight_Report",
    },

    sheets: {
        overview: "Overview",
        rawReviews: "Raw Reviews",
        aspectAnalysis: "Aspect Analysis",
        categorySummary: "Category Summary",
        topComplaints: "Top Complaints",
        businessInsights: "Business Insights",
        unmatchedReviews: "Unmatched Reviews",
    },

    colors: {
        primary: "FF1E3A5F",
        secondary: "FF2563EB",

        white: "FFFFFFFF",
        text: "FF1E293B",
        muted: "FF64748B",

        positive: "FF047857",
        positiveBackground: "FFD1FAE5",

        neutral: "FF475569",
        neutralBackground: "FFF1F5F9",

        negative: "FFB91C1C",
        negativeBackground: "FFFEE2E2",

        critical: "FF991B1B",
        high: "FFC2410C",
        medium: "FFA16207",
        low: "FF475569",

        border: "FFE2E8F0",
        alternateRow: "FFF8FAFC",
    },

    layout: {
        fontName: "Calibri",
        fontSize: 11,
        headerHeight: 28,
        rowHeight: 22,
    },

    numberFormats: {
        integer: "#,##0",
        decimal: "0.00",
        percentage: "0.00%",
        dateTime: "yyyy-mm-dd hh:mm:ss",
    },

} as const;