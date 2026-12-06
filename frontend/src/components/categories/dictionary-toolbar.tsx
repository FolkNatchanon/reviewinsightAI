"use client";

import {
    Search,
    X,
    Layers,
    Lock,
    Tags,
    RotateCcw,
    type LucideIcon,
} from "lucide-react";

import type {
    DictionaryFilter,
} from "@/types/categories";


// ========================================
// Component Props
// ========================================

interface DictionaryToolbarProps {
    search: string;
    filter: DictionaryFilter;

    totalCategories: number;
    defaultCategories: number;
    customCategories: number;
    visibleCategories: number;

    onSearchChange: (value: string) => void;
    onFilterChange: (value: DictionaryFilter) => void;
    onClearFilters: () => void;
}


interface FilterOption {
    value: DictionaryFilter;
    label: string;
    count: number;
    icon: LucideIcon;
}


// ========================================
// Dictionary Toolbar
// ========================================

export function DictionaryToolbar({
    search,
    filter,

    totalCategories,
    defaultCategories,
    customCategories,
    visibleCategories,

    onSearchChange,
    onFilterChange,
    onClearFilters,

}: DictionaryToolbarProps) {

    const filterOptions: FilterOption[] = [
        {
            value: "all",
            label: "All Categories",
            count: totalCategories,
            icon: Layers,
        },
        {
            value: "default",
            label: "Default",
            count: defaultCategories,
            icon: Lock,
        },
        {
            value: "custom",
            label: "Custom",
            count: customCategories,
            icon: Tags,
        },
    ];


    const hasActiveFilters =
        search.trim().length > 0 ||
        filter !== "all";


    return (

        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            {/* Section Header */}

            <div>

                <h2 className="text-lg font-semibold text-slate-900">
                    Aspect Dictionary
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Browse, search, and manage aspect categories.
                </p>

            </div>


            {/* Search Input */}

            <div className="relative">

                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

                <input

                    type="search"

                    value={search}

                    onChange={(event) =>
                        onSearchChange(event.target.value)
                    }

                    placeholder="Search categories, subcategories or keywords..."

                    aria-label="Search dictionary"

                    className="
                        h-11 w-full rounded-lg
                        border border-slate-200
                        bg-white pl-10 pr-10
                        text-sm text-slate-900
                        outline-none
                        placeholder:text-slate-400
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                        [&::-webkit-search-cancel-button]:appearance-none
                    "

                />


                {/* Clear Search */}

                {search.length > 0 && (

                    <button

                        type="button"

                        onClick={() => onSearchChange("")}

                        aria-label="Clear search"

                        title="Clear search"

                        className="
                            absolute right-3 top-1/2
                            -translate-y-1/2
                            rounded-md p-1
                            text-slate-400
                            hover:bg-slate-100
                            hover:text-slate-700
                        "

                    >

                        <X className="size-4" />

                    </button>

                )}

            </div>


            {/* Filter Buttons */}

            <div
                role="group"
                aria-label="Filter dictionary by source"
                className="flex flex-wrap gap-2"
            >

                {filterOptions.map((option) => {

                    const Icon = option.icon;

                    const isActive =
                        filter === option.value;

                    return (

                        <button

                            key={option.value}

                            type="button"

                            aria-pressed={isActive}

                            onClick={() =>
                                onFilterChange(option.value)
                            }

                            className={`
                                inline-flex items-center
                                gap-2 rounded-lg border
                                px-3 py-2 text-sm
                                font-medium transition-colors

                                ${isActive
                                    ? "border-blue-200 bg-blue-50 text-blue-700"
                                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                }
                            `}

                        >

                            <Icon className="size-4" />

                            {option.label}

                            <span
                                className={`
                                    rounded-md px-1.5
                                    py-0.5 text-xs

                                    ${isActive
                                        ? "bg-blue-100 text-blue-700"
                                        : "bg-slate-100 text-slate-500"
                                    }
                                `}
                            >

                                {option.count}

                            </span>

                        </button>

                    );

                })}

            </div>


            {/* Results Information */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

                <p
                    aria-live="polite"
                    className="text-xs text-slate-500"
                >

                    Showing{" "}

                    <span className="font-semibold text-slate-700">
                        {visibleCategories}
                    </span>

                    {" "}of{" "}

                    <span className="font-semibold text-slate-700">
                        {totalCategories}
                    </span>

                    {" "}categories

                </p>


                {hasActiveFilters && (

                    <button

                        type="button"

                        onClick={onClearFilters}

                        className="
                            inline-flex items-center
                            gap-1.5 rounded-md
                            px-2 py-1 text-xs
                            font-medium text-slate-500
                            transition-colors
                            hover:bg-slate-100
                            hover:text-slate-900
                        "

                    >

                        <RotateCcw className="size-3.5" />

                        Clear filters

                    </button>

                )}

            </div>

        </section>

    );

}