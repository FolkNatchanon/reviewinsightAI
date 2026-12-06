"use client";

import { useState, useId } from "react";

import {
    Folder,
    FolderOpen,
    ChevronDown,
    ChevronUp,
    Lock,
    Plus,
    Pencil,
    Trash2,
    FolderTree,
} from "lucide-react";

import {
    SubcategorySection,
} from "@/components/categories/subcategory-section";

import type {
    DictionaryCategoryView,
} from "@/types/categories";


// ========================================
// Component Props
// ========================================

interface CategoryCardProps {

    category: DictionaryCategoryView;

    disabled?: boolean;

    defaultExpanded?: boolean;

    forceExpanded?: boolean;

    onAddSubcategory?: (
        category: string
    ) => void;

    onEditCategory?: (
        category: string
    ) => void;

    onDeleteCategory?: (
        category: string
    ) => void;

    onEditSubcategory?: (
        category: string,
        subcategory: string
    ) => void;

    onDeleteSubcategory?: (
        category: string,
        subcategory: string
    ) => void;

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

}


// ========================================
// Category Card
// ========================================

export function CategoryCard({

    category,

    disabled = false,

    defaultExpanded = false,

    forceExpanded = false,

    onAddSubcategory,

    onEditCategory,

    onDeleteCategory,

    onEditSubcategory,

    onDeleteSubcategory,

    onAddKeyword,

    onEditKeyword,

    onDeleteKeyword,

}: CategoryCardProps) {

    const [manualExpanded, setIsExpanded] =
        useState(defaultExpanded);

    const isExpanded =
        forceExpanded || manualExpanded;

    const contentId = useId();

    const isEditable =
        category.isEditable;

    const isCustom =
        category.source === "custom";


    return (

        <article className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">


            {/* Category Header */}

            <div className="flex flex-wrap items-center gap-3 p-5">


                {/* Expand / Collapse Button */}

                <button

                    type="button"

                    aria-expanded={isExpanded}

                    aria-controls={contentId}

                    aria-disabled={forceExpanded}

                    onClick={() => {

                        if (!forceExpanded) {
                            setIsExpanded((previous) => !previous);
                        }

                    }}

                    className="
                        flex min-w-0 flex-1 items-center
                        gap-4 rounded-lg text-left
                        focus-visible:outline-2
                        focus-visible:outline-blue-500
                    "

                >


                    {/* Folder Icon */}

                    <div
                        className={`
                            flex size-12 shrink-0
                            items-center justify-center
                            rounded-xl

                            ${isCustom
                                ? "bg-blue-50 text-blue-600"
                                : "bg-slate-100 text-slate-600"
                            }
                        `}
                    >

                        {isExpanded ? (

                            <FolderOpen className="size-6" />

                        ) : (

                            <Folder className="size-6" />

                        )}

                    </div>


                    {/* Category Information */}

                    <div className="min-w-0 flex-1 space-y-1">

                        <div className="flex flex-wrap items-center gap-2">

                            <h2 className="break-all font-semibold text-slate-900">

                                {category.name}

                            </h2>


                            {/* Default Badge */}

                            {category.source === "default" && (

                                <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">

                                    <Lock className="size-3" />

                                    Default

                                </span>

                            )}


                            {/* Custom Badge */}

                            {category.source === "custom" && (

                                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">

                                    Custom

                                </span>

                            )}


                            {/* Extended Badge */}

                            {category.source === "mixed" && (

                                <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">

                                    <Lock className="size-3" />

                                    Extended

                                </span>

                            )}

                        </div>


                        {/* Category Statistics */}

                        <p className="text-xs text-slate-500">

                            {category.totalSubcategories}
                            {" "}subcategories

                            {" · "}

                            {category.totalKeywords}
                            {" "}keywords

                        </p>


                        {category.customKeywordCount > 0 && (

                            <p className="text-xs font-medium text-blue-600">

                                {category.customKeywordCount}
                                {" "}custom keywords

                            </p>

                        )}

                    </div>


                    {/* Expand Icon */}

                    {isExpanded ? (

                        <ChevronUp className="size-5 shrink-0 text-slate-400" />

                    ) : (

                        <ChevronDown className="size-5 shrink-0 text-slate-400" />

                    )}

                </button>


                {/* Category Actions */}

                {isEditable && (

                    <div className="flex shrink-0 items-center gap-2">


                        {/* Edit Category */}

                        {onEditCategory && (

                            <button

                                type="button"

                                disabled={disabled}

                                onClick={() =>
                                    onEditCategory(category.name)
                                }

                                title="Edit category"

                                aria-label={
                                    `Edit category ${category.name}`
                                }

                                className="
                                    rounded-lg border
                                    border-slate-200 p-2
                                    text-slate-500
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


                        {/* Delete Category */}

                        {onDeleteCategory && (

                            <button

                                type="button"

                                disabled={disabled}

                                onClick={() =>
                                    onDeleteCategory(category.name)
                                }

                                title="Delete category"

                                aria-label={
                                    `Delete category ${category.name}`
                                }

                                className="
                                    rounded-lg border
                                    border-slate-200 p-2
                                    text-slate-500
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

                )}

            </div>


            {/* Category Content */}

            <div
                id={contentId}
                hidden={!isExpanded}
            >

                {isExpanded && (

                    <>

                        {/* Subcategories */}

                        {category.subcategories.length > 0 ? (

                            category.subcategories.map(
                                (subcategory) => (

                                    <SubcategorySection

                                        key={subcategory.name}

                                        categoryName={category.name}

                                        subcategory={subcategory}

                                        disabled={disabled}

                                        onAddKeyword={onAddKeyword}

                                        onEditKeyword={onEditKeyword}

                                        onDeleteKeyword={onDeleteKeyword}

                                        onEditSubcategory={
                                            onEditSubcategory
                                        }

                                        onDeleteSubcategory={
                                            onDeleteSubcategory
                                        }

                                    />

                                )
                            )

                        ) : (

                            <div className="border-t border-slate-100 p-5">

                                <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50 p-6 text-center">

                                    <FolderTree className="size-8 text-slate-400" />

                                    <p className="text-sm font-medium text-slate-600">

                                        No subcategories yet

                                    </p>

                                    <p className="text-xs text-slate-500">

                                        Add a subcategory to organize keywords.

                                    </p>

                                </div>

                            </div>

                        )}


                        {/* Category Footer */}

                        {onAddSubcategory && (

                            <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-3">

                                <button

                                    type="button"

                                    disabled={disabled}

                                    onClick={() =>
                                        onAddSubcategory(category.name)
                                    }

                                    className="
                                        inline-flex items-center
                                        gap-2 rounded-md px-3 py-2
                                        text-sm font-medium
                                        text-blue-600
                                        transition-colors
                                        hover:bg-blue-50
                                        disabled:cursor-not-allowed
                                        disabled:opacity-50
                                    "

                                >

                                    <Plus className="size-4" />

                                    Add Subcategory

                                </button>

                            </div>

                        )}

                    </>

                )}

            </div>

        </article>

    );

}