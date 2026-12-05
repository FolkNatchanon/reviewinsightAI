"use client";

import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface ExplorerPaginationProps {
    page: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
}

export function ExplorerPagination({
    page,
    pageSize,
    totalItems,
    onPageChange,
}: ExplorerPaginationProps) {
    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / pageSize)
    );

    const start =
        totalItems === 0
            ? 0
            : (page - 1) * pageSize + 1;

    const end = Math.min(
        page * pageSize,
        totalItems
    );

    return (
        <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">

            <p className="text-sm text-muted-foreground">
                Showing {start}–{end} of {totalItems} reviews
            </p>

            <div className="flex items-center gap-3">

                <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => onPageChange(page - 1)}
                >
                    <ChevronLeft className="size-4" />
                    Previous
                </Button>

                <span className="text-sm">
                    Page {page} of {totalPages}
                </span>

                <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= totalPages}
                    onClick={() => onPageChange(page + 1)}
                >
                    Next
                    <ChevronRight className="size-4" />
                </Button>

            </div>
        </div>
    );
}