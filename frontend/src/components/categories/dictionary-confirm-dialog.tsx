"use client";

import {
    useEffect,
    useId,
    useRef,
    useState,
} from "react";

import {
    X,
    AlertTriangle,
    AlertCircle,
    Loader2,
} from "lucide-react";


// ========================================
// Props
// ========================================

interface DictionaryConfirmDialogProps {
    title: string;
    description: string;
    itemName?: string;
    confirmLabel?: string;
    onClose: () => void;
    onConfirm: () => Promise<void>;
}


// ========================================
// Dictionary Confirm Dialog
// ========================================

export function DictionaryConfirmDialog({
    title,
    description,
    itemName,
    confirmLabel = "Delete",
    onClose,
    onConfirm,
}: DictionaryConfirmDialogProps) {

    // ========================================
    // Refs & Accessibility
    // ========================================

    const dialogRef =
        useRef<HTMLDialogElement>(null);

    const cancelButtonRef =
        useRef<HTMLButtonElement>(null);

    const submittingRef = useRef(false);

    const titleId = useId();
    const descriptionId = useId();
    const warningId = useId();


    // ========================================
    // State
    // ========================================

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);


    // ========================================
    // Open Native Dialog
    // ========================================

    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (!dialog.open) {
            dialog.showModal();
        }

        // Focus Cancel by default to prevent
        // accidental destructive operations.

        cancelButtonRef.current?.focus();

        return () => {

            if (dialog.open) {
                dialog.close();
            }

        };

    }, []);


    // ========================================
    // Close Handler
    // ========================================

    function handleClose() {

        if (submittingRef.current) {
            return;
        }

        onClose();

    }


    // ========================================
    // Confirm Handler
    // ========================================

    async function handleConfirm() {

        if (submittingRef.current) {
            return;
        }

        submittingRef.current = true;

        setIsSubmitting(true);
        setError(null);

        try {

            await onConfirm();

            onClose();

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to complete this operation. Please try again."
            );

        } finally {

            submittingRef.current = false;
            setIsSubmitting(false);

        }

    }


    // ========================================
    // Render
    // ========================================

    return (

        <dialog
            ref={dialogRef}
            role="alertdialog"
            aria-labelledby={titleId}
            aria-describedby={`${descriptionId} ${warningId}`}
            aria-busy={isSubmitting}
            onCancel={(event) => {

                event.preventDefault();

                handleClose();

            }}
            className="
                fixed inset-0 m-auto
                max-h-[90dvh]
                w-[calc(100%-2rem)]
                max-w-md overflow-y-auto
                rounded-2xl border border-slate-200
                bg-white p-0 shadow-2xl
                backdrop:bg-slate-900/50
            "
        >

            {/* Dialog Content */}

            <div className="p-6">

                {/* Header */}

                <div className="flex items-start justify-between">

                    <div className="flex size-11 items-center justify-center rounded-xl bg-red-50">

                        <AlertTriangle className="size-5 text-red-600" />

                    </div>

                    <button
                        type="button"
                        aria-label="Close dialog"
                        disabled={isSubmitting}
                        onClick={handleClose}
                        className="
                            rounded-lg p-2
                            text-slate-400
                            transition-colors
                            hover:bg-slate-100
                            hover:text-slate-700
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >

                        <X className="size-5" />

                    </button>

                </div>


                {/* Title */}

                <h2
                    id={titleId}
                    className="mt-4 text-lg font-semibold text-slate-900"
                >

                    {title}

                </h2>


                {/* Description */}

                <p
                    id={descriptionId}
                    className="mt-2 text-sm leading-relaxed text-slate-500"
                >

                    {description}

                </p>


                {/* Selected Item */}

                {itemName && (

                    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">

                        <p className="text-xs font-medium text-slate-500">

                            Selected item

                        </p>

                        <p className="mt-1 break-words text-sm font-semibold text-slate-900">

                            {itemName}

                        </p>

                    </div>

                )}


                {/* Warning */}

                <div
                    id={warningId}
                    className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3"
                >

                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />

                    <div className="space-y-1">

                        <p className="text-sm font-medium text-amber-800">

                            This action cannot be undone.

                        </p>

                        <p className="text-xs leading-relaxed text-amber-700">

                            Existing review analysis results
                            will not be modified.

                        </p>

                    </div>

                </div>


                {/* Error Message */}

                {error && (

                    <div
                        role="alert"
                        className="
                            mt-4 flex items-start gap-2
                            rounded-lg border border-red-200
                            bg-red-50 p-3
                        "
                    >

                        <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />

                        <p className="min-w-0 break-words text-sm text-red-700">

                            {error}

                        </p>

                    </div>

                )}

            </div>


            {/* Dialog Footer */}

            <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4">

                <button
                    ref={cancelButtonRef}
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleClose}
                    className="
                        rounded-lg border border-slate-200
                        bg-white px-4 py-2
                        text-sm font-medium text-slate-700
                        transition-colors hover:bg-slate-100
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >

                    Cancel

                </button>

                <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => void handleConfirm()}
                    className="
                        inline-flex items-center justify-center
                        gap-2 rounded-lg bg-red-600
                        px-4 py-2 text-sm font-medium
                        text-white transition-colors
                        hover:bg-red-700
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >

                    {isSubmitting && (

                        <Loader2 className="size-4 animate-spin" />

                    )}

                    {isSubmitting
                        ? "Processing..."
                        : confirmLabel
                    }

                </button>

            </div>

        </dialog>

    );

}