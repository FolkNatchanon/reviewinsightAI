"use client";

import {
    Lock,
    Pencil,
    X,
} from "lucide-react";

import type {
    DictionaryKeywordView,
} from "@/types/categories";


// ========================================
// Component Props
// ========================================

interface KeywordChipProps {

    keyword: DictionaryKeywordView;

    disabled?: boolean;

    onEdit?: (keyword: string) => void;

    onDelete?: (keyword: string) => void;

}


// ========================================
// Keyword Chip
// ========================================

export function KeywordChip({

    keyword,

    disabled = false,

    onEdit,

    onDelete,

}: KeywordChipProps) {

    const isDefault =
        keyword.source === "default";


    return (

        <div
            className={`
                inline-flex max-w-full items-center
                gap-2 rounded-md border px-2.5 py-1.5
                text-xs font-medium

                ${isDefault
                    ? "border-slate-200 bg-slate-100 text-slate-700"
                    : "border-blue-200 bg-blue-50 text-blue-700"
                }
            `}
        >

            {/* Keyword Text */}

            <span className="min-w-0 break-all">

                {keyword.value}

            </span>


            {/* Default Keyword */}

            {isDefault && (

                <span
                    title="Default keyword — protected"
                    className="shrink-0"
                >

                    <Lock
                        aria-label="Protected keyword"
                        className="size-3 text-slate-400"
                    />

                </span>

            )}


            {/* Custom Keyword Actions */}

            {!isDefault && (

                <div className="flex shrink-0 items-center gap-1">

                    {onEdit && (

                        <button

                            type="button"

                            disabled={disabled}

                            onClick={() =>
                                onEdit(keyword.value)
                            }

                            title="Edit keyword"

                            aria-label={
                                `Edit keyword ${keyword.value}`
                            }

                            className="
                                rounded p-0.5
                                transition-colors
                                hover:bg-blue-200
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "

                        >

                            <Pencil className="size-3" />

                        </button>

                    )}


                    {onDelete && (

                        <button

                            type="button"

                            disabled={disabled}

                            onClick={() =>
                                onDelete(keyword.value)
                            }

                            title="Delete keyword"

                            aria-label={
                                `Delete keyword ${keyword.value}`
                            }

                            className="
                                rounded p-0.5
                                transition-colors
                                hover:bg-red-100
                                hover:text-red-600
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "

                        >

                            <X className="size-3" />

                        </button>

                    )}

                </div>

            )}

        </div>

    );

}