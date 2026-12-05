import {
    LayoutDashboard,
    MessageSquareText,
    FileSpreadsheet,
    Search,
    Lightbulb,
    Tags,
    BrainCircuit,
} from "lucide-react";

export const navigationGroups = [
    {
        title: "Workspace",
        items: [
            {
                title: "Overview",
                url: "/",
                icon: LayoutDashboard,
            },
            {
                title: "Single Analysis",
                url: "/single-analysis",
                icon: MessageSquareText,
            },
            {
                title: "Bulk Analysis",
                url: "/bulk-analysis",
                icon: FileSpreadsheet,
            },
            {
                title: "Review Explorer",
                url: "/review-explorer",
                icon: Search,
            },
            {
                title: "Business Insights",
                url: "/business-insights",
                icon: Lightbulb,
            },
        ],
    },
    {
        title: "Management",
        items: [
            {
                title: "Categories",
                url: "/categories",
                icon: Tags,
            },
            {
                title: "About Model",
                url: "/about-model",
                icon: BrainCircuit,
            },
        ],
    },
];