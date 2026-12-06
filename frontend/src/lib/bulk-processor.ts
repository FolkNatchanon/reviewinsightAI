import { analyzeBulkReviews } from "@/lib/api";

import type {
    BulkReviewItem,
    BulkProgress,
    BulkProcessingResult,
    BulkAnalysisItem,
    BulkValidationError,
} from "@/types/bulk";

import type {
    AnalysisResult,
} from "@/types/analysis";

import type {
    CustomDictionary,
} from "@/types/categories";


const BATCH_SIZE = 20;


interface BulkProcessorOptions {

    reviews: BulkReviewItem[];

    customDictionary?: CustomDictionary;

    onProgress: (
        progress: BulkProgress
    ) => void;

    onBatchComplete: (
        results: AnalysisResult[]
    ) => void;

    shouldStop: () => boolean;

}


export async function processBulkReviews({

    reviews,

    customDictionary = {},

    onProgress,

    onBatchComplete,

    shouldStop,

}: BulkProcessorOptions): Promise<BulkProcessingResult> {

    const startedAt = performance.now();


    // ========================================
    // Capture Dictionary Snapshot
    // ========================================

    const dictionarySnapshot =
        structuredClone(customDictionary);


    const results: BulkAnalysisItem[] = [];

    const errors: BulkValidationError[] = [];


    const totalBatches = Math.ceil(
        reviews.length / BATCH_SIZE
    );


    const progress: BulkProgress = {

        status: "processing",

        totalReviews: reviews.length,

        processedReviews: 0,

        successfulReviews: 0,

        failedReviews: 0,

        analyzedReviews: 0,

        unmatchedReviews: 0,

        totalAspects: 0,

        positive: 0,

        neutral: 0,

        negative: 0,

        currentBatch: 0,

        totalBatches,

        elapsedTimeMs: 0,

    };


    function emitProgress() {

        progress.elapsedTimeMs =
            performance.now() - startedAt;

        onProgress({ ...progress });

    }


    emitProgress();


    // ========================================
    // Process Batches
    // ========================================

    for (
        let index = 0;
        index < reviews.length;
        index += BATCH_SIZE
    ) {

        if (shouldStop()) {

            progress.status = "stopped";

            break;

        }


        const batch = reviews.slice(
            index,
            index + BATCH_SIZE
        );


        progress.currentBatch =
            Math.floor(index / BATCH_SIZE) + 1;


        emitProgress();


        try {

            // Use the same dictionary for every batch

            const response =
                await analyzeBulkReviews(
                    batch,
                    dictionarySnapshot
                );


            results.push(...response.results);

            errors.push(...response.errors);


            const summary = response.summary;


            progress.processedReviews +=
                summary.totalReviews;

            progress.successfulReviews +=
                summary.successfulReviews;

            progress.failedReviews +=
                summary.failedReviews;

            progress.analyzedReviews +=
                summary.analyzedReviews;

            progress.unmatchedReviews +=
                summary.unmatchedReviews;

            progress.totalAspects +=
                summary.totalAspects;

            progress.positive +=
                summary.positive;

            progress.neutral +=
                summary.neutral;

            progress.negative +=
                summary.negative;


            onBatchComplete(
                response.results.map(
                    (item) => item.result
                )
            );


            emitProgress();


        } catch (error) {

            const message =
                error instanceof Error
                    ? error.message
                    : "Batch processing failed.";


            for (const item of batch) {

                errors.push({

                    rowNumber: item.rowNumber,

                    review: item.review,

                    error: message,

                });

            }


            progress.processedReviews +=
                batch.length;

            progress.failedReviews +=
                batch.length;

            progress.status = "failed";


            emitProgress();


            break;

        }

    }


    if (progress.status === "processing") {

        progress.status = "completed";

    }


    emitProgress();


    return {

        progress: { ...progress },

        results,

        errors,

    };

}