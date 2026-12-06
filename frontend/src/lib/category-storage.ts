import { openDB, type DBSchema } from "idb";

import type {
    CustomDictionary,
} from "@/types/categories";


const DB_NAME = "reviewinsight-categories";

const DB_VERSION = 1;

const STORE_NAME = "category-settings";

const DICTIONARY_KEY = "custom-dictionary";


// ========================================
// Database Schema
// ========================================

interface CategoryDatabase extends DBSchema {

    "category-settings": {

        key: string;

        value: CustomDictionary;

    };

}


// ========================================
// Open Database
// ========================================

function getDatabase() {

    return openDB<CategoryDatabase>(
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
                        STORE_NAME
                    );

                }

            },
        }
    );

}


// ========================================
// Load Custom Dictionary
// ========================================

export async function loadCustomDictionary():
    Promise<CustomDictionary> {

    const db = await getDatabase();

    try {

        const dictionary = await db.get(
            STORE_NAME,
            DICTIONARY_KEY
        );

        return dictionary ?? {};

    } finally {

        db.close();

    }

}


// ========================================
// Save Custom Dictionary
// ========================================

export async function saveCustomDictionary(
    dictionary: CustomDictionary
): Promise<void> {

    const db = await getDatabase();

    try {

        await db.put(
            STORE_NAME,
            dictionary,
            DICTIONARY_KEY
        );

    } finally {

        db.close();

    }

}


// ========================================
// Clear Custom Dictionary
// ========================================

export async function clearCustomDictionary():
    Promise<void> {

    const db = await getDatabase();

    try {

        await db.delete(
            STORE_NAME,
            DICTIONARY_KEY
        );

    } finally {

        db.close();

    }

}