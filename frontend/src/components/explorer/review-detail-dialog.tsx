"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

import { AnalysisResults } from "@/components/analysis/analysis-results";

import type { AnalysisResult } from "@/types/analysis";

interface ReviewDetailDialogProps {
    result: AnalysisResult | null;
    onClose: () => void;
}

export function ReviewDetailDialog({
    result,
    onClose,
}: ReviewDetailDialogProps) {
    return (
        <Dialog
            open={result !== null}
            onOpenChange={(open) => {
                if (!open) onClose();
            }}
        >
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">

                <DialogHeader>
                    <DialogTitle>
                        Review Details
                    </DialogTitle>

                    <DialogDescription>
                        View the complete aspect-level analysis
                        of this customer review.
                    </DialogDescription>
                </DialogHeader>

                {result && (
                    <AnalysisResults result={result} />
                )}

            </DialogContent>
        </Dialog>
    );
}