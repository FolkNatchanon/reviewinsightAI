"use client";

import {
    Plus,
    Pencil,
    Trash2,
    Lock,
    Tags,
} from "lucide-react";

import {
    KeywordChip,
} from "@/components/categories/keyword-chip";

import type {
    DictionarySubcategoryView,
} from "@/types/categories";


// ========================================
// Component Props
// ========================================

interface SubcategorySectionProps {

    categoryName: string;

    subcategory: DictionarySubcategoryView;

    disabled?: boolean;

    onAddKeyword?: (
        category: string,
        subcategory: string
    ) => void;

    onEditKeyword?: (
        category: string,
        subcategory: string,
        keyword: string
    ) => void;

    onDeleteKeyword?: (
        category: string,
        subcategory: string,
        keyword: string
    ) => void;

    onEditSubcategory?: (
        category: string,
        subcategory: string
    ) => void;

    onDeleteSubcategory?: (
        category: string,
        subcategory: string
    ) => void;

}


// ========================================
// Subcategory Section
// ========================================

export function SubcategorySection({

    categoryName,

    subcategory,

    disabled = false,

    onAddKeyword,

    onEditKeyword,

    onDeleteKeyword,

    onEditSubcategory,

    onDeleteSubcategory,

}: SubcategorySectionProps) {

    const isEditable =
        subcategory.isEditable;


    return (

        <section className="space-y-3 border-t border-slate-100 px-5 py-4">


            {/* Subcategory Header */}

            <div className="flex flex-wrap items-start justify-between gap-3">


                {/* Subcategory Information */}

                <div className="min-w-0 flex-1 space-y-1">

                    <div className="flex flex-wrap items-center gap-2">

                        <h3 className="break-all text-sm font-semibold text-slate-900">

                            {subcategory.name}

                        </h3>


                        {/* Source Badge */}

                        {subcategory.source === "default" && (

                            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">

                                <Lock className="size-3" />

                                Default

                            </span>

                        )}


                        {subcategory.source === "custom" && (

                            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">

                                Custom

                            </span>

                        )}


                        {subcategory.source === "mixed" && (

                            <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">

                                <Lock className="size-3" />

                                Extended

                            </span>

                        )}

                    </div>


                    {/* Keyword Statistics */}

                    <p className="text-xs text-slate-500">

                        {subcategory.totalKeywords} keywords

                        {" · "}

                        {subcategory.defaultKeywordCount} default

                        {" · "}

                        {subcategory.customKeywordCount} custom

                    </p>

                </div>


                {/* Subcategory Actions */}

                <div className="flex flex-wrap items-center gap-2">


                    {/* Add Keyword */}

                    {onAddKeyword && (

                        <button

                            type="button"

                            disabled={disabled}

                            onClick={() =>
                                onAddKeyword(
                                    categoryName,
                                    subcategory.name
                                )
                            }

                            className="
                                inline-flex items-center gap-1.5
                                rounded-md border border-slate-200
                                bg-white px-3 py-1.5
                                text-xs font-medium text-slate-700
                                transition-colors hover:bg-slate-50
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "

                        >

                            <Plus className="size-3.5" />

                            Add Keyword

                        </button>

                    )}


                    {/* Edit Custom Subcategory */}

                    {isEditable && onEditSubcategory && (

                        <button

                            type="button"

                            disabled={disabled}

                            onClick={() =>
                                onEditSubcategory(
                                    categoryName,
                                    subcategory.name
                                )
                            }

                            title="Edit subcategory"

                            aria-label={
                                `Edit subcategory ${subcategory.name}`
                            }

                            className="
                                rounded-md border border-slate-200
                                p-1.5 text-slate-500
                                transition-colors
                                hover:bg-slate-100
                                hover:text-slate-900
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "

                        >

                            <Pencil className="size-4" />

                        </button>

                    )}


                    {/* Delete Custom Subcategory */}

                    {isEditable && onDeleteSubcategory && (

                        <button

                            type="button"

                            disabled={disabled}

                            onClick={() =>
                                onDeleteSubcategory(
                                    categoryName,
                                    subcategory.name
                                )
                            }

                            title="Delete subcategory"

                            aria-label={
                                `Delete subcategory ${subcategory.name}`
                            }

                            className="
                                rounded-md border border-slate-200
                                p-1.5 text-slate-500
                                transition-colors
                                hover:border-red-200
                                hover:bg-red-50
                                hover:text-red-600
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "

                        >

                            <Trash2 className="size-4" />

                        </button>

                    )}

                </div>

            </div>


            {/* Keywords */}

            {subcategory.keywords.length > 0 ? (

                <div className="flex flex-wrap gap-2">

                    {subcategory.keywords.map((keyword) => (

                        <KeywordChip

                            key={
                                `${keyword.source}:${keyword.value}`
                            }

                            keyword={keyword}

                            disabled={disabled}

                            onEdit={
                                onEditKeyword
                                    ? (value) =>
                                        onEditKeyword(
                                            categoryName,
                                            subcategory.name,
                                            value
                                        )
                                    : undefined
                            }

                            onDelete={
                                onDeleteKeyword
                                    ? (value) =>
                                        onDeleteKeyword(
                                            categoryName,
                                            subcategory.name,
                                            value
                                        )
                                    : undefined
                            }

                        />

                    ))}

                </div>

            ) : (

                <div className="flex items-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">

                    <Tags className="size-4 shrink-0" />

                    <span>

                        No keywords in this subcategory yet.

                    </span>

                </div>

            )}

        </section>

    );

}