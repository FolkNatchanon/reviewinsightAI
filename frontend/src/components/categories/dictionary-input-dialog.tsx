"use client";

import {
    useEffect,
    useId,
    useRef,
    useState,
    type FormEvent,
} from "react";

import {
    X,
    Pencil,
    Loader2,
    AlertCircle,
} from "lucide-react";


// ========================================
// Props
// ========================================

interface DictionaryInputDialogProps {
    title: string;
    description: string;
    label: string;
    initialValue?: string;
    placeholder?: string;
    maxLength?: number;
    submitLabel?: string;
    onClose: () => void;
    onSubmit: (value: string) => Promise<void>;
}


// ========================================
// Validation Helpers
// ========================================

function normalizeInput(value: string): string {
    return value.trim().replace(/\s+/g, " ");
}


function validateInput(
    value: string,
    maxLength: number,
    label: string
): string | null {

    const normalized = normalizeInput(value);

    if (!normalized) {
        return `${label} is required.`;
    }

    if (Array.from(normalized).length > maxLength) {
        return `${label} must not exceed ${maxLength} characters.`;
    }

    if (!/[\p{L}\p{N}]/u.test(normalized)) {
        return `${label} must contain at least one letter or number.`;
    }

    return null;

}


// ========================================
// Dictionary Input Dialog
// ========================================

export function DictionaryInputDialog({
    title,
    description,
    label,
    initialValue = "",
    placeholder,
    maxLength = 50,
    submitLabel = "Save Changes",
    onClose,
    onSubmit,
}: DictionaryInputDialogProps) {

    // ========================================
    // Refs & Accessibility
    // ========================================

    const dialogRef =
        useRef<HTMLDialogElement>(null);

    const inputRef =
        useRef<HTMLInputElement>(null);

    const submittingRef = useRef(false);

    const titleId = useId();
    const descriptionId = useId();
    const inputId = useId();
    const errorId = useId();
    const helperId = useId();


    // ========================================
    // State
    // ========================================

    const [value, setValue] =
        useState(initialValue);

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);


    // ========================================
    // Derived State
    // ========================================

    const normalizedValue =
        normalizeInput(value);

    const characterCount =
        Array.from(normalizedValue).length;

    const isTooLong =
        characterCount > maxLength;

    const canSubmit =
        !isSubmitting &&
        characterCount > 0 &&
        !isTooLong;


    // ========================================
    // Open Native Dialog
    // ========================================

    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (!dialog.open) {
            dialog.showModal();
        }

        inputRef.current?.focus();

        if (initialValue) {
            inputRef.current?.select();
        }

        return () => {

            if (dialog.open) {
                dialog.close();
            }

        };

    }, [initialValue]);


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
    // Input Change
    // ========================================

    function handleInputChange(
        nextValue: string
    ) {

        setValue(nextValue);

        if (error) {
            setError(null);
        }

    }


    // ========================================
    // Submit Handler
    // ========================================

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();

        if (submittingRef.current) {
            return;
        }

        const validationError = validateInput(
            value,
            maxLength,
            label
        );

        if (validationError) {

            setError(validationError);
            inputRef.current?.focus();

            return;

        }

        submittingRef.current = true;

        setIsSubmitting(true);
        setError(null);

        try {

            await onSubmit(normalizedValue);

            onClose();

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to save dictionary changes. Please try again."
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
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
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

            <form
                noValidate
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
            >

                {/* Dialog Header */}

                <div className="p-6">

                    <div className="flex items-start justify-between">

                        <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50">

                            <Pencil className="size-5 text-blue-600" />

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

                    <h2
                        id={titleId}
                        className="mt-4 text-lg font-semibold text-slate-900"
                    >
                        {title}
                    </h2>

                    <p
                        id={descriptionId}
                        className="mt-2 text-sm leading-relaxed text-slate-500"
                    >
                        {description}
                    </p>


                    {/* Input Field */}

                    <div className="mt-6 space-y-2">

                        <label
                            htmlFor={inputId}
                            className="text-sm font-medium text-slate-700"
                        >
                            {label}

                            <span className="ml-1 text-red-500">
                                *
                            </span>

                        </label>

                        <input
                            ref={inputRef}
                            id={inputId}
                            type="text"
                            value={value}
                            placeholder={placeholder}
                            disabled={isSubmitting}
                            required
                            autoComplete="off"
                            spellCheck={false}
                            aria-invalid={
                                Boolean(error) || isTooLong
                            }
                            aria-describedby={
                                error
                                    ? `${helperId} ${errorId}`
                                    : helperId
                            }
                            onChange={(event) =>
                                handleInputChange(
                                    event.target.value
                                )
                            }
                            className={`
                                w-full rounded-lg border
                                bg-white px-3 py-2.5
                                text-sm text-slate-900
                                outline-none transition-colors
                                placeholder:text-slate-400
                                disabled:cursor-not-allowed
                                disabled:bg-slate-50
                                ${error || isTooLong
                                    ? "border-red-400 focus:ring-2 focus:ring-red-100"
                                    : "border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                }
                            `}
                        />


                        {/* Character Counter */}

                        <div
                            id={helperId}
                            className="flex items-center justify-between gap-2"
                        >

                            <p className="text-xs text-slate-400">

                                Maximum {maxLength} characters

                            </p>

                            <p
                                className={`text-xs ${isTooLong
                                    ? "font-medium text-red-600"
                                    : "text-slate-500"
                                    }`}
                            >

                                {characterCount}/{maxLength}

                            </p>

                        </div>

                    </div>


                    {/* Validation / API Error */}

                    {error && (

                        <div
                            id={errorId}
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
                        type="submit"
                        disabled={!canSubmit}
                        className="
                            inline-flex items-center justify-center
                            gap-2 rounded-lg bg-blue-600
                            px-4 py-2 text-sm font-medium
                            text-white transition-colors
                            hover:bg-blue-700
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                        "
                    >

                        {isSubmitting && (

                            <Loader2 className="size-4 animate-spin" />

                        )}

                        {isSubmitting
                            ? "Saving..."
                            : submitLabel
                        }

                    </button>

                </div>

            </form>

        </dialog>

    );

}