import {
    Layers,
    FolderTree,
    Tags,
    ShieldCheck,
    Database,
    type LucideIcon,
} from "lucide-react";

import type {
    DictionarySummary,
} from "@/types/categories";


// ========================================
// Component Props
// ========================================

interface DictionaryOverviewProps {

    defaultSummary: DictionarySummary;

    customSummary: DictionarySummary;

    mergedSummary: DictionarySummary;

}


interface DictionaryMetricCardProps {

    title: string;

    value: number;

    defaultValue: number;

    addedValue: number;

    icon: LucideIcon;

}


// ========================================
// Dictionary Metric Card
// ========================================

function DictionaryMetricCard({

    title,

    value,

    defaultValue,

    addedValue,

    icon: Icon,

}: DictionaryMetricCardProps) {

    return (

        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between gap-3">

                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">

                    <Icon className="size-5 text-slate-600" />

                </div>

            </div>


            {/* Total Value */}

            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">

                {value.toLocaleString()}

            </p>


            {/* Dictionary Breakdown */}

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">

                <span className="text-slate-500">

                    {defaultValue.toLocaleString()} default

                </span>

                <span className="text-slate-300">
                    |
                </span>

                <span className="font-medium text-blue-600">

                    +{addedValue.toLocaleString()} added

                </span>

            </div>

        </div>

    );

}


// ========================================
// Dictionary Overview
// ========================================

export function DictionaryOverview({

    defaultSummary,

    customSummary,

    mergedSummary,

}: DictionaryOverviewProps) {

    const addedCategories =

        mergedSummary.totalCategories -

        defaultSummary.totalCategories;


    const addedSubcategories =

        mergedSummary.totalSubcategories -

        defaultSummary.totalSubcategories;


    const addedKeywords =

        mergedSummary.totalKeywords -

        defaultSummary.totalKeywords;


    const hasCustomDictionary =

        customSummary.totalCategories > 0;


    return (

        <section className="space-y-4">


            {/* Summary Cards */}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <DictionaryMetricCard

                    title="Total Categories"

                    value={mergedSummary.totalCategories}

                    defaultValue={
                        defaultSummary.totalCategories
                    }

                    addedValue={addedCategories}

                    icon={Layers}

                />


                <DictionaryMetricCard

                    title="Total Subcategories"

                    value={mergedSummary.totalSubcategories}

                    defaultValue={
                        defaultSummary.totalSubcategories
                    }

                    addedValue={addedSubcategories}

                    icon={FolderTree}

                />


                <DictionaryMetricCard

                    title="Total Keywords"

                    value={mergedSummary.totalKeywords}

                    defaultValue={
                        defaultSummary.totalKeywords
                    }

                    addedValue={addedKeywords}

                    icon={Tags}

                />

            </div>


            {/* Dictionary Information */}

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="flex items-start gap-4">

                    <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-blue-50">

                        <ShieldCheck className="size-6 text-blue-600" />

                    </div>


                    <div className="min-w-0 flex-1 space-y-2">

                        <h2 className="font-semibold text-slate-900">

                            Customize your analysis

                        </h2>


                        <p className="text-sm leading-relaxed text-slate-500">

                            Default categories, subcategories,
                            and keywords are protected.
                            Extend your dictionary with custom
                            categories and keywords to improve
                            aspect detection for your business.

                        </p>


                        {/* Custom Dictionary Status */}

                        {hasCustomDictionary ? (

                            <div className="inline-flex flex-wrap items-center gap-2 rounded-md bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">

                                <Tags className="size-4" />

                                Custom dictionary configured

                                <span className="text-blue-300">
                                    |
                                </span>

                                {customSummary.totalKeywords.toLocaleString()}
                                {" "}custom keywords

                            </div>

                        ) : (

                            <div className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">

                                <ShieldCheck className="size-4" />

                                Using default dictionary

                            </div>

                        )}

                    </div>

                </div>


                {/* Storage Information */}

                <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">

                    <Database className="mt-0.5 size-4 shrink-0" />

                    <p>

                        Custom dictionary is stored locally
                        in your browser. Changes apply to
                        future analyses only and do not
                        modify existing analysis results.

                    </p>

                </div>

            </div>

        </section>

    );

}