"use client";

import {
    SearchX,
    FolderPlus,
    Plus,
    RotateCcw,
} from "lucide-react";


// ========================================
// Component Props
// ========================================

interface CategoryEmptyStateProps {

    reason: "search" | "custom" | "empty";

    disabled?: boolean;

    onClearFilters?: () => void;

    onAddCategory?: () => void;

}


// ========================================
// Category Empty State
// ========================================

export function CategoryEmptyState({

    reason,

    disabled = false,

    onClearFilters,

    onAddCategory,

}: CategoryEmptyStateProps) {

    const isSearch =
        reason === "search";

    const Icon =
        isSearch ? SearchX : FolderPlus;


    const title =
        reason === "search"
            ? "No categories found"
            : reason === "custom"
                ? "No custom categories yet"
                : "No categories available";


    const description =
        reason === "search"
            ? "Try a different search term or clear your filters."
            : reason === "custom"
                ? "Create a category or extend an existing category with your own keywords."
                : "There are currently no categories to display.";


    return (

        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12">

            <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">

                {/* Icon */}

                <div className="flex size-16 items-center justify-center rounded-2xl bg-slate-100">

                    <Icon className="size-8 text-slate-400" />

                </div>


                {/* Message */}

                <div className="space-y-2">

                    <h3 className="text-lg font-semibold text-slate-900">

                        {title}

                    </h3>

                    <p className="text-sm leading-relaxed text-slate-500">

                        {description}

                    </p>

                </div>


                {/* Actions */}

                <div className="flex flex-wrap justify-center gap-2">

                    {onClearFilters && (

                        <button

                            type="button"

                            onClick={onClearFilters}

                            className="
                                inline-flex items-center
                                gap-2 rounded-lg
                                border border-slate-200
                                bg-white px-4 py-2
                                text-sm font-medium
                                text-slate-700
                                hover:bg-slate-50
                            "

                        >

                            <RotateCcw className="size-4" />

                            {isSearch
                                ? "Clear filters"
                                : "View all categories"
                            }

                        </button>

                    )}


                    {!isSearch && onAddCategory && (

                        <button

                            type="button"

                            disabled={disabled}

                            onClick={onAddCategory}

                            className="
                                inline-flex items-center
                                gap-2 rounded-lg
                                bg-blue-600 px-4 py-2
                                text-sm font-medium
                                text-white
                                hover:bg-blue-700
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "

                        >

                            <Plus className="size-4" />

                            Add Category

                        </button>

                    )}

                </div>

            </div>

        </div>

    );

}