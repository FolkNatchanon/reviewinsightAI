import type {
    AspectType,
    CategorizationMethod,
} from "@/types/analysis";

export const aspectTypeConfig: Record<
    AspectType,
    {
        label: string;
        description: string;
        className: string;
    }
> = {
    explicit: {
        label: "Explicit Aspect",
        description:
            "An aspect directly mentioned in the review.",
        className:
            "border-blue-200 bg-blue-50 text-blue-700",
    },

    implicit: {
        label: "Implicit Aspect",
        description:
            "An aspect inferred from contextual evidence.",
        className:
            "border-violet-200 bg-violet-50 text-violet-700",
    },
};

export const categorizationMethodConfig: Record<
    CategorizationMethod,
    {
        label: string;
        description: string;
        className: string;
    }
> = {
    dictionary: {
        label: "Dictionary",
        description:
            "Categorized using predefined aspect keywords.",
        className:
            "border-slate-200 bg-slate-100 text-slate-700",
    },

    context_rule: {
        label: "Context Rule",
        description:
            "Categorized using surrounding contextual keywords.",
        className:
            "border-cyan-200 bg-cyan-50 text-cyan-700",
    },

    semantic: {
        label: "Semantic AI",
        description:
            "Categorized using MiniLM semantic similarity.",
        className:
            "border-indigo-200 bg-indigo-50 text-indigo-700",
    },

    implicit_pattern: {
        label: "Pattern Detection",
        description:
            "Detected and categorized using implicit evidence patterns.",
        className:
            "border-purple-200 bg-purple-50 text-purple-700",
    },

    dictionary_fallback: {
        label: "Dictionary Fallback",
        description:
            "Original category retained due to insufficient evidence.",
        className:
            "border-slate-200 bg-slate-50 text-slate-600",
    },

    ambiguous_fallback: {
        label: "Ambiguous Context",
        description:
            "Original category retained because multiple interpretations exist.",
        className:
            "border-amber-200 bg-amber-50 text-amber-700",
    },
};