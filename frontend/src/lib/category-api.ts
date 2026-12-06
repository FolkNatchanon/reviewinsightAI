import type {
    CustomDictionary,
    CustomDictionaryRequest,
    DefaultDictionaryResponse,
    CustomDictionaryValidationResponse,
    DictionaryPreviewResponse,
} from "@/types/categories";

const API_URL = (
    process.env.NEXT_PUBLIC_API_URL ||
    "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const REQUEST_TIMEOUT = 15000;

function getErrorMessage(
    payload: unknown,
    fallback: string
): string {
    if (
        typeof payload !== "object" ||
        payload === null ||
        !("detail" in payload)
    ) {
        return fallback;
    }

    const detail = payload.detail;

    if (typeof detail === "string") {
        return detail;
    }

    if (Array.isArray(detail)) {
        const messages = detail
            .map((item: unknown) => {
                if (
                    typeof item === "object" &&
                    item !== null &&
                    "msg" in item &&
                    typeof item.msg === "string"
                ) {
                    return item.msg;
                }

                return null;
            })
            .filter(
                (message): message is string =>
                    message !== null
            );

        if (messages.length > 0) {
            return messages.join("; ");
        }
    }

    return fallback;
}

async function categoryRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, REQUEST_TIMEOUT);

    try {
        const headers = new Headers(options.headers);

        if (options.body) {
            headers.set(
                "Content-Type",
                "application/json"
            );
        }

        const response = await fetch(
            `${API_URL}${endpoint}`,
            {
                ...options,
                headers,
                signal: controller.signal,
                cache: "no-store",
            }
        );

        if (!response.ok) {
            const payload: unknown = await response
                .json()
                .catch(() => null);

            throw new Error(
                getErrorMessage(
                    payload,
                    `Category request failed (${response.status})`
                )
            );
        }

        return (await response.json()) as T;
    } catch (error) {
        if (controller.signal.aborted) {
            throw new Error(
                "Category request timed out. Please try again."
            );
        }

        if (error instanceof TypeError) {
            throw new Error(
                "Unable to connect to the analysis server."
            );
        }

        throw error;
    } finally {
        clearTimeout(timeout);
    }
}

// ========================================
// Get Default Dictionary
// ========================================

export async function getDefaultDictionary():
    Promise<DefaultDictionaryResponse> {
    return categoryRequest<DefaultDictionaryResponse>(
        "/api/categories/default",
        {
            method: "GET",
        }
    );
}

// ========================================
// Validate Custom Dictionary
// ========================================

export async function validateCustomDictionary(
    categories: CustomDictionary
): Promise<CustomDictionaryValidationResponse> {
    const request: CustomDictionaryRequest = {
        categories,
    };

    return categoryRequest<CustomDictionaryValidationResponse>(
        "/api/categories/validate",
        {
            method: "POST",
            body: JSON.stringify(request),
        }
    );
}

// ========================================
// Preview Merged Dictionary
// ========================================

export async function previewDictionary(
    categories: CustomDictionary
): Promise<DictionaryPreviewResponse> {
    const request: CustomDictionaryRequest = {
        categories,
    };

    return categoryRequest<DictionaryPreviewResponse>(
        "/api/categories/preview",
        {
            method: "POST",
            body: JSON.stringify(request),
        }
    );
}