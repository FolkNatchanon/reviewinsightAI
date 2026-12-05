import type {
    ParsedFile,
    BulkValidationResult,
    BulkReviewItem,
    BulkValidationError,
} from "@/types/bulk";

const MAX_REVIEW_LENGTH = 2000;

export function validateBulkReviews(
    file: ParsedFile,
    reviewColumn: string
): BulkValidationResult {
    const validReviews: BulkReviewItem[] = [];

    const invalidReviews: BulkValidationError[] = [];

    for (const row of file.rows) {
        const review = (
            row.values[reviewColumn] ?? ""
        ).trim();

        let error: string | null = null;

        if (review.length === 0) {
            error = "Review cannot be empty.";
        } else if (
            Array.from(review).length >
            MAX_REVIEW_LENGTH
        ) {
            error =
                "Review exceeds 2000 characters.";
        } else if (
            review.includes("[TGT]") ||
            review.includes("[/TGT]")
        ) {
            error =
                "Review contains reserved model tokens.";
        }

        if (error) {
            invalidReviews.push({
                rowNumber: row.rowNumber,
                review,
                error,
            });

            continue;
        }

        validReviews.push({
            rowNumber: row.rowNumber,
            review,
        });
    }

    return {
        totalRows: file.rows.length,
        validReviews,
        invalidReviews,
    };
}