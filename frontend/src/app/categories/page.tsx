"use client";

import { useMemo, useState } from "react";

import {
    Plus,
    RefreshCw,
    RotateCcw,
    Loader2,
    AlertCircle,
    Info,
} from "lucide-react";

import { useCategories } from "@/contexts/category-context";

import { DictionaryOverview } from "@/components/categories/dictionary-overview";
import { DictionaryToolbar } from "@/components/categories/dictionary-toolbar";
import { CategoryCard } from "@/components/categories/category-card";
import { CategoryEmptyState } from "@/components/categories/category-empty-state";
import { DictionaryInputDialog } from "@/components/categories/dictionary-input-dialog";
import { DictionaryConfirmDialog } from "@/components/categories/dictionary-confirm-dialog";

import {
    buildDictionaryView,
    filterDictionaryView,
} from "@/lib/categories/dictionary-utils";

import {
    addCategory,
    renameCategory,
    deleteCategory,
    addSubcategory,
    renameSubcategory,
    deleteSubcategory,
    addKeyword,
    renameKeyword,
    deleteKeyword,
} from "@/lib/categories/dictionary-operations";

import type {
    DictionaryFilter,
    CustomDictionary,
} from "@/types/categories";


// ========================================
// Dialog State
// ========================================

type CategoryDialogState =
    | { type: "add-category" }
    | {
        type: "edit-category";
        category: string;
    }
    | {
        type: "delete-category";
        category: string;
    }
    | {
        type: "add-subcategory";
        category: string;
    }
    | {
        type: "edit-subcategory";
        category: string;
        subcategory: string;
    }
    | {
        type: "delete-subcategory";
        category: string;
        subcategory: string;
    }
    | {
        type: "add-keyword";
        category: string;
        subcategory: string;
    }
    | {
        type: "edit-keyword";
        category: string;
        subcategory: string;
        keyword: string;
    }
    | {
        type: "delete-keyword";
        category: string;
        subcategory: string;
        keyword: string;
    }
    | {
        type: "reset-dictionary";
    };


// ========================================
// Categories Page
// ========================================

export default function CategoriesPage() {

    // ========================================
    // Category Context
    // ========================================

    const {
        defaultDictionary,
        customDictionary,

        defaultSummary,
        customSummary,
        mergedSummary,

        isLoading,
        isSaving,
        isReady,
        error,

        refreshCategories,
        updateCustomDictionary,
        resetCustomDictionary,

    } = useCategories();


    // ========================================
    // Local UI State
    // ========================================

    const [search, setSearch] = useState("");

    const [filter, setFilter] =
        useState<DictionaryFilter>("all");

    const [message, setMessage] = useState("");

    const [dialog, setDialog] =
        useState<CategoryDialogState | null>(null);


    // ========================================
    // Derived State
    // ========================================

    const busy = isLoading || isSaving;

    const canManage = isReady && !busy;

    const hasCustomDictionary =
        customSummary.totalCategories > 0;


    // ========================================
    // Dictionary View
    // ========================================

    const dictionaryView = useMemo(
        () => buildDictionaryView(
            defaultDictionary,
            customDictionary
        ),
        [
            defaultDictionary,
            customDictionary,
        ]
    );


    // ========================================
    // Search and Filter
    // ========================================

    const filteredDictionary = useMemo(
        () => filterDictionaryView(
            dictionaryView,
            filter,
            search
        ),
        [
            dictionaryView,
            filter,
            search,
        ]
    );


    // ========================================
    // Filter Statistics
    // ========================================

    const defaultCategoryCount =
        dictionaryView.filter(
            (category) =>
                category.source !== "custom"
        ).length;

    const customCategoryCount =
        dictionaryView.filter(
            (category) =>
                category.source !== "default"
        ).length;


    // ========================================
    // General Handlers
    // ========================================

    function handleClearFilters() {
        setSearch("");
        setFilter("all");
    }

    async function handleRefresh() {
        setMessage("");
        await refreshCategories();
    }

    function handleCloseDialog() {
        setDialog(null);
    }

    function openDialog(
        nextDialog: CategoryDialogState
    ) {
        if (!canManage) return;

        setMessage("");
        setDialog(nextDialog);
    }


    // ========================================
    // Shared Dictionary Save Handler
    // ========================================

    async function saveDictionary(
        operation: () => CustomDictionary,
        successMessage: string,
        showCustomFilter = false
    ) {
        if (!canManage) {
            throw new Error(
                "Dictionary is currently unavailable."
            );
        }

        const nextDictionary = operation();

        await updateCustomDictionary(
            nextDictionary
        );

        setMessage(successMessage);

        if (showCustomFilter) {
            setSearch("");
            setFilter("custom");
        }
    }


    // ========================================
    // Category Dialog Handlers
    // ========================================

    function handleAddCategory() {
        openDialog({
            type: "add-category",
        });
    }

    function handleEditCategory(
        category: string
    ) {
        openDialog({
            type: "edit-category",
            category,
        });
    }

    function handleDeleteCategory(
        category: string
    ) {
        openDialog({
            type: "delete-category",
            category,
        });
    }


    // ========================================
    // Category CRUD Operations
    // ========================================

    async function handleCreateCategory(
        name: string
    ) {
        await saveDictionary(
            () => addCategory(
                defaultDictionary,
                customDictionary,
                name
            ),
            `Category "${name}" created successfully.`,
            true
        );
    }

    async function handleRenameCategory(
        oldName: string,
        newName: string
    ) {
        await saveDictionary(
            () => renameCategory(
                defaultDictionary,
                customDictionary,
                oldName,
                newName
            ),
            `Category "${oldName}" renamed to "${newName}".`,
            true
        );
    }

    async function handleRemoveCategory(
        category: string
    ) {
        await saveDictionary(
            () => deleteCategory(
                defaultDictionary,
                customDictionary,
                category
            ),
            `Category "${category}" deleted successfully.`
        );
    }


    // ========================================
    // Subcategory Dialog Handlers
    // ========================================

    function handleAddSubcategory(
        category: string
    ) {
        openDialog({
            type: "add-subcategory",
            category,
        });
    }

    function handleEditSubcategory(
        category: string,
        subcategory: string
    ) {
        openDialog({
            type: "edit-subcategory",
            category,
            subcategory,
        });
    }

    function handleDeleteSubcategory(
        category: string,
        subcategory: string
    ) {
        openDialog({
            type: "delete-subcategory",
            category,
            subcategory,
        });
    }


    // ========================================
    // Subcategory CRUD Operations
    // ========================================

    async function handleCreateSubcategory(
        category: string,
        subcategory: string
    ) {
        await saveDictionary(
            () => addSubcategory(
                defaultDictionary,
                customDictionary,
                category,
                subcategory
            ),
            `Subcategory "${subcategory}" created successfully in "${category}".`,
            true
        );
    }

    async function handleRenameSubcategory(
        category: string,
        oldName: string,
        newName: string
    ) {
        await saveDictionary(
            () => renameSubcategory(
                defaultDictionary,
                customDictionary,
                category,
                oldName,
                newName
            ),
            `Subcategory "${oldName}" renamed to "${newName}".`,
            true
        );
    }

    async function handleRemoveSubcategory(
        category: string,
        subcategory: string
    ) {
        await saveDictionary(
            () => deleteSubcategory(
                defaultDictionary,
                customDictionary,
                category,
                subcategory
            ),
            `Subcategory "${subcategory}" deleted successfully from "${category}".`
        );
    }


    // ========================================
    // Keyword Dialog Handlers
    // ========================================

    function handleAddKeyword(
        category: string,
        subcategory: string
    ) {
        openDialog({
            type: "add-keyword",
            category,
            subcategory,
        });
    }

    function handleEditKeyword(
        category: string,
        subcategory: string,
        keyword: string
    ) {
        openDialog({
            type: "edit-keyword",
            category,
            subcategory,
            keyword,
        });
    }

    function handleDeleteKeyword(
        category: string,
        subcategory: string,
        keyword: string
    ) {
        openDialog({
            type: "delete-keyword",
            category,
            subcategory,
            keyword,
        });
    }


    // ========================================
    // Keyword CRUD Operations
    // ========================================

    async function handleCreateKeyword(
        category: string,
        subcategory: string,
        value: string
    ) {
        const keyword = value
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase();

        await saveDictionary(
            () => addKeyword(
                defaultDictionary,
                customDictionary,
                category,
                subcategory,
                keyword
            ),
            `Keyword "${keyword}" added successfully to ${category} / ${subcategory}.`,
            true
        );
    }

    async function handleRenameKeyword(
        category: string,
        subcategory: string,
        oldValue: string,
        newValue: string
    ) {
        const keyword = newValue
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase();

        await saveDictionary(
            () => renameKeyword(
                defaultDictionary,
                customDictionary,
                category,
                subcategory,
                oldValue,
                keyword
            ),
            `Keyword "${oldValue}" renamed to "${keyword}".`,
            true
        );
    }

    async function handleRemoveKeyword(
        category: string,
        subcategory: string,
        keyword: string
    ) {
        await saveDictionary(
            () => deleteKeyword(
                defaultDictionary,
                customDictionary,
                category,
                subcategory,
                keyword
            ),
            `Keyword "${keyword}" deleted successfully from ${category} / ${subcategory}.`
        );
    }


    // ========================================
    // Reset Dictionary
    // ========================================

    function handleResetDictionary() {

        if (!canManage || !hasCustomDictionary) {
            return;
        }

        openDialog({
            type: "reset-dictionary",
        });

    }


    async function handleConfirmResetDictionary() {

        if (!canManage) {
            throw new Error(
                "Dictionary is currently unavailable."
            );
        }

        if (!hasCustomDictionary) {
            throw new Error(
                "There is no custom dictionary to reset."
            );
        }

        // Clear custom dictionary from IndexedDB
        // and restore the default dictionary.

        await resetCustomDictionary();

        // Restore search and filter state.

        handleClearFilters();

        // Display success message.

        setMessage(
            "Dictionary successfully reset to default. All custom categories, subcategories, and keywords have been removed. Existing analysis results are unchanged."
        );

    }


    // ========================================
    // Render
    // ========================================

    return (

        <div className="min-w-0 space-y-6">

            {/* Page Header */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                <div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Categories
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage aspect categories and customize
                        keyword detection.
                    </p>

                </div>

                <div className="flex flex-wrap items-center gap-2">

                    <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleRefresh()}
                        className="
                            inline-flex items-center gap-2
                            rounded-lg border border-slate-200
                            bg-white px-4 py-2
                            text-sm font-medium text-slate-700
                            transition-colors hover:bg-slate-50
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >
                        <RefreshCw
                            className={`size-4 ${isLoading ? "animate-spin" : ""
                                }`}
                        />

                        Refresh

                    </button>

                    <button
                        type="button"
                        disabled={!canManage}
                        onClick={handleAddCategory}
                        className="
                            inline-flex items-center gap-2
                            rounded-lg bg-blue-600
                            px-4 py-2 text-sm font-medium
                            text-white transition-colors
                            hover:bg-blue-700
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >
                        <Plus className="size-4" />

                        Add Category

                    </button>

                </div>

            </div>


            {/* Error State */}

            {error && (

                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
                >

                    <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />

                    <div className="min-w-0 flex-1">

                        <p className="text-sm font-semibold text-red-800">
                            Category operation failed
                        </p>

                        <p className="mt-1 break-words text-sm text-red-700">
                            {error}
                        </p>

                    </div>

                </div>

            )}


            {/* Action Message */}

            {message && (

                <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700"
                >

                    <Info className="mt-0.5 size-4 shrink-0" />

                    <p className="min-w-0 flex-1 break-words">
                        {message}
                    </p>

                    <button
                        type="button"
                        onClick={() => setMessage("")}
                        className="shrink-0 text-xs font-medium hover:underline"
                    >
                        Dismiss
                    </button>

                </div>

            )}


            {/* Saving State */}

            {isSaving && (

                <div
                    role="status"
                    className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700"
                >

                    <Loader2 className="size-4 animate-spin" />

                    {dialog?.type === "reset-dictionary"
                        ? "Resetting dictionary..."
                        : "Saving dictionary changes..."
                    }

                </div>

            )}


            {/* Loading State */}

            {isLoading ? (

                <div
                    role="status"
                    className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white p-8"
                >

                    <Loader2 className="size-8 animate-spin text-blue-600" />

                    <p className="text-sm font-medium text-slate-700">
                        Loading aspect dictionary...
                    </p>

                    <p className="text-xs text-slate-500">
                        Retrieving default and custom categories.
                    </p>

                </div>

            ) : !isReady ? (

                /* Unavailable State */

                <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-xl border border-slate-200 bg-white p-8 text-center">

                    <AlertCircle className="size-10 text-slate-400" />

                    <div className="space-y-2">

                        <h2 className="font-semibold text-slate-900">
                            Dictionary unavailable
                        </h2>

                        <p className="text-sm text-slate-500">
                            Unable to initialize the aspect dictionary.
                            Make sure the backend API is running.
                        </p>

                    </div>

                    <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleRefresh()}
                        className="
                            inline-flex items-center gap-2
                            rounded-lg bg-blue-600
                            px-4 py-2 text-sm font-medium
                            text-white hover:bg-blue-700
                            disabled:opacity-50
                        "
                    >

                        <RefreshCw className="size-4" />

                        Retry

                    </button>

                </div>

            ) : (

                <>

                    {/* Dictionary Overview */}

                    <DictionaryOverview
                        defaultSummary={defaultSummary}
                        customSummary={customSummary}
                        mergedSummary={mergedSummary}
                    />


                    {/* Search and Filter */}

                    <DictionaryToolbar
                        search={search}
                        filter={filter}
                        totalCategories={dictionaryView.length}
                        defaultCategories={defaultCategoryCount}
                        customCategories={customCategoryCount}
                        visibleCategories={filteredDictionary.length}
                        onSearchChange={setSearch}
                        onFilterChange={setFilter}
                        onClearFilters={handleClearFilters}
                    />


                    {/* Category List */}

                    <div className="space-y-4">

                        {filteredDictionary.length > 0 ? (

                            filteredDictionary.map(
                                (category) => (

                                    <CategoryCard
                                        key={category.name}
                                        category={category}
                                        disabled={!canManage}
                                        defaultExpanded={false}
                                        forceExpanded={
                                            search.trim().length > 0
                                        }
                                        onAddSubcategory={handleAddSubcategory}
                                        onEditCategory={handleEditCategory}
                                        onDeleteCategory={handleDeleteCategory}
                                        onAddKeyword={handleAddKeyword}
                                        onEditKeyword={handleEditKeyword}
                                        onDeleteKeyword={handleDeleteKeyword}
                                        onEditSubcategory={handleEditSubcategory}
                                        onDeleteSubcategory={handleDeleteSubcategory}
                                    />

                                )
                            )

                        ) : (

                            <CategoryEmptyState
                                reason={
                                    search.trim()
                                        ? "search"
                                        : filter === "custom"
                                            ? "custom"
                                            : "empty"
                                }
                                disabled={!canManage}
                                onClearFilters={handleClearFilters}
                                onAddCategory={handleAddCategory}
                            />

                        )}

                    </div>


                    {/* Dictionary Settings */}

                    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                        <div className="space-y-1">

                            <h2 className="text-lg font-semibold text-slate-900">
                                Dictionary Settings
                            </h2>

                            <p className="text-sm text-slate-500">
                                Manage your locally stored custom dictionary.
                            </p>

                        </div>


                        {/* Reset Dictionary */}

                        <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

                            <div className="min-w-0 space-y-1">

                                <h3 className="text-sm font-semibold text-slate-900">
                                    Reset to Default
                                </h3>

                                <p className="max-w-xl text-sm leading-relaxed text-slate-500">
                                    Remove all custom categories,
                                    subcategories, and keywords.
                                    The default dictionary and
                                    existing analysis results
                                    will not be affected.
                                </p>

                                {hasCustomDictionary ? (

                                    <p className="text-xs text-slate-500">
                                        {customSummary.totalKeywords} custom keywords
                                        currently stored in your browser.
                                    </p>

                                ) : (

                                    <p className="text-xs text-slate-400">
                                        No custom dictionary to reset.
                                    </p>

                                )}

                            </div>

                            <button
                                type="button"
                                disabled={
                                    !canManage ||
                                    !hasCustomDictionary
                                }
                                onClick={handleResetDictionary}
                                className="
                                    inline-flex shrink-0
                                    items-center justify-center
                                    gap-2 rounded-lg
                                    border border-red-200
                                    bg-white px-4 py-2
                                    text-sm font-medium
                                    text-red-600
                                    transition-colors
                                    hover:bg-red-50
                                    disabled:cursor-not-allowed
                                    disabled:opacity-50
                                "
                            >

                                <RotateCcw className="size-4" />

                                Reset to Default

                            </button>

                        </div>

                    </section>

                </>

            )}


            {/* ======================================== */}
            {/* Category Dialogs */}
            {/* ======================================== */}

            {dialog?.type === "add-category" && (

                <DictionaryInputDialog
                    key="add-category"
                    title="Add Category"
                    description="Create a custom category to organize your aspect keywords."
                    label="Category name"
                    placeholder="e.g. Delivery"
                    maxLength={50}
                    submitLabel="Create Category"
                    onClose={handleCloseDialog}
                    onSubmit={handleCreateCategory}
                />

            )}

            {dialog?.type === "edit-category" && (

                <DictionaryInputDialog
                    key={`edit-category-${dialog.category}`}
                    title="Edit Category"
                    description="Change the name of your custom category."
                    label="Category name"
                    initialValue={dialog.category}
                    maxLength={50}
                    submitLabel="Save Changes"
                    onClose={handleCloseDialog}
                    onSubmit={(value) =>
                        handleRenameCategory(
                            dialog.category,
                            value
                        )
                    }
                />

            )}

            {dialog?.type === "delete-category" && (

                <DictionaryConfirmDialog
                    key={`delete-category-${dialog.category}`}
                    title="Delete Category"
                    description="This will permanently remove the selected custom category and all its subcategories and keywords."
                    itemName={dialog.category}
                    confirmLabel="Delete Category"
                    onClose={handleCloseDialog}
                    onConfirm={() =>
                        handleRemoveCategory(
                            dialog.category
                        )
                    }
                />

            )}


            {/* ======================================== */}
            {/* Subcategory Dialogs */}
            {/* ======================================== */}

            {dialog?.type === "add-subcategory" && (

                <DictionaryInputDialog
                    key={`add-subcategory-${dialog.category}`}
                    title="Add Subcategory"
                    description={
                        `Create a custom subcategory inside "${dialog.category}".`
                    }
                    label="Subcategory name"
                    placeholder="e.g. Packaging"
                    maxLength={50}
                    submitLabel="Create Subcategory"
                    onClose={handleCloseDialog}
                    onSubmit={(value) =>
                        handleCreateSubcategory(
                            dialog.category,
                            value
                        )
                    }
                />

            )}

            {dialog?.type === "edit-subcategory" && (

                <DictionaryInputDialog
                    key={`edit-subcategory-${dialog.category}-${dialog.subcategory}`}
                    title="Edit Subcategory"
                    description={
                        `Change the name of a custom subcategory inside "${dialog.category}".`
                    }
                    label="Subcategory name"
                    initialValue={dialog.subcategory}
                    maxLength={50}
                    submitLabel="Save Changes"
                    onClose={handleCloseDialog}
                    onSubmit={(value) =>
                        handleRenameSubcategory(
                            dialog.category,
                            dialog.subcategory,
                            value
                        )
                    }
                />

            )}

            {dialog?.type === "delete-subcategory" && (

                <DictionaryConfirmDialog
                    key={`delete-subcategory-${dialog.category}-${dialog.subcategory}`}
                    title="Delete Subcategory"
                    description="This will permanently remove the selected custom subcategory and all its keywords."
                    itemName={
                        `${dialog.category} / ${dialog.subcategory}`
                    }
                    confirmLabel="Delete Subcategory"
                    onClose={handleCloseDialog}
                    onConfirm={() =>
                        handleRemoveSubcategory(
                            dialog.category,
                            dialog.subcategory
                        )
                    }
                />

            )}


            {/* ======================================== */}
            {/* Keyword Dialogs */}
            {/* ======================================== */}

            {dialog?.type === "add-keyword" && (

                <DictionaryInputDialog
                    key={`add-keyword-${dialog.category}-${dialog.subcategory}`}
                    title="Add Keyword"
                    description={
                        `Add a custom keyword to ${dialog.category} / ${dialog.subcategory}. The keyword will be used in future review analysis.`
                    }
                    label="Keyword"
                    placeholder="e.g. ramen"
                    maxLength={80}
                    submitLabel="Add Keyword"
                    onClose={handleCloseDialog}
                    onSubmit={(value) =>
                        handleCreateKeyword(
                            dialog.category,
                            dialog.subcategory,
                            value
                        )
                    }
                />

            )}

            {dialog?.type === "edit-keyword" && (

                <DictionaryInputDialog
                    key={`edit-keyword-${dialog.category}-${dialog.subcategory}-${dialog.keyword}`}
                    title="Edit Keyword"
                    description={
                        `Change a custom keyword in ${dialog.category} / ${dialog.subcategory}.`
                    }
                    label="Keyword"
                    initialValue={dialog.keyword}
                    maxLength={80}
                    submitLabel="Save Changes"
                    onClose={handleCloseDialog}
                    onSubmit={(value) =>
                        handleRenameKeyword(
                            dialog.category,
                            dialog.subcategory,
                            dialog.keyword,
                            value
                        )
                    }
                />

            )}

            {dialog?.type === "delete-keyword" && (

                <DictionaryConfirmDialog
                    key={`delete-keyword-${dialog.category}-${dialog.subcategory}-${dialog.keyword}`}
                    title="Delete Keyword"
                    description="This will remove the selected custom keyword from future dictionary-based aspect detection."
                    itemName={
                        `${dialog.category} / ${dialog.subcategory} / ${dialog.keyword}`
                    }
                    confirmLabel="Delete Keyword"
                    onClose={handleCloseDialog}
                    onConfirm={() =>
                        handleRemoveKeyword(
                            dialog.category,
                            dialog.subcategory,
                            dialog.keyword
                        )
                    }
                />

            )}


            {/* ======================================== */}
            {/* Reset Dictionary Confirmation Dialog */}
            {/* ======================================== */}

            {dialog?.type === "reset-dictionary" && (

                <DictionaryConfirmDialog
                    key="reset-dictionary"

                    title="Reset to Default Dictionary"

                    description={
                        `This will permanently remove all locally stored custom categories, subcategories, and keywords. The default dictionary and existing analysis results will not be affected.`
                    }

                    itemName={
                        `Entire custom dictionary (${customSummary.totalKeywords} custom keywords)`
                    }

                    confirmLabel="Reset to Default"

                    onClose={handleCloseDialog}

                    onConfirm={handleConfirmResetDictionary}
                />

            )}

        </div>

    );

}