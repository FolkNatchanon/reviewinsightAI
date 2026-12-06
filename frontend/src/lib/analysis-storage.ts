import { openDB, type DBSchema } from "idb";

import type { AnalysisResult } from "@/types/analysis";

const DB_NAME = "reviewinsight-ai";
const DB_VERSION = 1;
const STORE_NAME = "analysis-results";

interface ReviewInsightDB extends DBSchema {
    "analysis-results": {
        key: string;
        value: AnalysisResult;
    };
}

function getDatabase() {
    return openDB<ReviewInsightDB>(
        DB_NAME,
        DB_VERSION,
        {
            upgrade(db) {
                if (
                    !db.objectStoreNames.contains(
                        STORE_NAME
                    )
                ) {
                    db.createObjectStore(
                        STORE_NAME,
                        {
                            keyPath: "id",
                        }
                    );
                }
            },
        }
    );
}


// ========================================
// Load All Results
// ========================================

export async function loadAnalysisResults():
    Promise<AnalysisResult[]> {

    const db = await getDatabase();

    try {
        const results = await db.getAll(STORE_NAME);

        return results.sort(
            (a, b) =>
                Date.parse(b.analyzedAt) -
                Date.parse(a.analyzedAt)
        );
    } finally {
        db.close();
    }
}


// ========================================
// Save Analysis Results
// ========================================

export async function saveAnalysisResults(
    results: AnalysisResult[]
): Promise<void> {

    const db = await getDatabase();

    try {
        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        await Promise.all([
            ...results.map(
                (result) =>
                    transaction.store.put(result)
            ),
            transaction.done,
        ]);
    } finally {
        db.close();
    }
}


// ========================================
// Delete Single Result
// ========================================

export async function deleteAnalysisResult(
    id: string
): Promise<void> {

    const db = await getDatabase();

    try {
        await db.delete(STORE_NAME, id);
    } finally {
        db.close();
    }
}


// ========================================
// Clear All Results
// ========================================

export async function clearAnalysisResults():
    Promise<void> {

    const db = await getDatabase();

    try {
        await db.clear(STORE_NAME);
    } finally {
        db.close();
    }
}