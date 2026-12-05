import type {
    Sentiment,
    AnalysisStatus,
} from "@/types/analysis";

export interface ExplorerFilters {
    search: string;
    sentiment: Sentiment | "all";
    category: string;
    status: AnalysisStatus | "all";
}

export const defaultExplorerFilters: ExplorerFilters = {
    search: "",
    sentiment: "all",
    category: "all",
    status: "all",
};