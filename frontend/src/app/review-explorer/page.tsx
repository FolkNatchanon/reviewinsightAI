"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";

import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import { ReviewExplorerFilters } from "@/components/explorer/explorer-filters";
import { ExplorerTable } from "@/components/explorer/explorer-table";
import { ExplorerPagination } from "@/components/explorer/explorer-pagination";
import { ReviewDetailDialog } from "@/components/explorer/review-detail-dialog";

import { useAnalysis } from "@/contexts/analysis-context";

import {
    filterReviews,
    getAvailableCategories,
} from "@/lib/review-filters";

import {
    defaultExplorerFilters,
    type ExplorerFilters,
} from "@/types/explorer";

import type { AnalysisResult } from "@/types/analysis";

const PAGE_SIZE = 10;

export default function ReviewExplorerPage() {
    const {
        results,
        removeResult,
        clearResults,
    } = useAnalysis();

    const [filters, setFilters] =
        useState<ExplorerFilters>(
            defaultExplorerFilters
        );

    const [page, setPage] = useState(1);

    const [selectedReview, setSelectedReview] =
        useState<AnalysisResult | null>(null);

    // Available categories

    const categories = useMemo(
        () => getAvailableCategories(results),
        [results]
    );

    // Filtered reviews

    const filteredResults = useMemo(
        () => filterReviews(results, filters),
        [results, filters]
    );

    // Pagination

    const totalPages = Math.max(
        1,
        Math.ceil(
            filteredResults.length / PAGE_SIZE
        )
    );

    const currentPage = Math.min(
        page,
        totalPages
    );

    const paginatedResults =
        filteredResults.slice(
            (currentPage - 1) * PAGE_SIZE,
            currentPage * PAGE_SIZE
        );

    // Filter handler

    function handleFilterChange(
        newFilters: ExplorerFilters
    ) {
        setFilters(newFilters);
        setPage(1);
    }

    // Delete single review

    function handleDelete(id: string) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (!confirmed) return;

        removeResult(id);

        if (selectedReview?.id === id) {
            setSelectedReview(null);
        }

        setPage(1);
    }

    // Clear all reviews

    function handleClearAll() {

        const confirmed = window.confirm(
            `Delete all ${results.length} analyzed reviews?\n\n` +
            "This will permanently remove all saved analysis " +
            "results from this browser.\n\n" +
            "This action cannot be undone."
        );

        if (!confirmed) return;

        clearResults();

        setSelectedReview(null);

        setFilters(defaultExplorerFilters);

        setPage(1);
    }

    return (
        <div className="space-y-6">

            {/* Header */}

            <div className="flex flex-wrap items-start justify-between gap-4">

                <PageHeader
                    title="Review Explorer"
                    description="Search, filter, and explore analyzed customer reviews."
                />

                <Button
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                    disabled={results.length === 0}
                    onClick={handleClearAll}
                >
                    <Trash2 className="mr-2 size-4" />
                    Clear All Reviews
                </Button>

            </div>

            {/* Filters */}

            <ReviewExplorerFilters
                filters={filters}
                categories={categories}
                onChange={handleFilterChange}
            />

            {/* Results Table */}

            <Card>
                <CardHeader>

                    <CardTitle>
                        Analyzed Reviews
                    </CardTitle>

                    <CardDescription>
                        {filteredResults.length} matching reviews
                        out of {results.length} total reviews
                    </CardDescription>

                </CardHeader>

                <CardContent className="space-y-4">

                    <ExplorerTable
                        results={paginatedResults}
                        onView={setSelectedReview}
                        onDelete={handleDelete}
                    />

                    <ExplorerPagination
                        page={currentPage}
                        pageSize={PAGE_SIZE}
                        totalItems={filteredResults.length}
                        onPageChange={setPage}
                    />

                </CardContent>
            </Card>

            {/* Review Detail Dialog */}

            <ReviewDetailDialog
                result={selectedReview}
                onClose={() => setSelectedReview(null)}
            />

        </div>
    );
}