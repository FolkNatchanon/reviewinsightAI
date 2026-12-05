import Papa from "papaparse";
import * as XLSX from "xlsx";

import type {
    ParsedFile,
    ParsedRow,
    SupportedFileType,
} from "@/types/bulk";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_ROWS = 5000;

// Detect File Type

function getFileType(
    fileName: string
): SupportedFileType {
    const extension = fileName
        .split(".")
        .pop()
        ?.toLowerCase();

    if (
        extension === "csv" ||
        extension === "xlsx" ||
        extension === "txt"
    ) {
        return extension;
    }

    throw new Error(
        "Unsupported file type. Please upload CSV, XLSX or TXT."
    );
}

// Normalize Column Names

function normalizeColumns(
    headers: unknown[]
): string[] {
    const used = new Set<string>();

    return headers.map((header, index) => {
        const base =
            String(header ?? "").trim() ||
            `Column ${index + 1}`;

        let name = base;
        let suffix = 2;

        while (used.has(name)) {
            name = `${base}_${suffix}`;
            suffix++;
        }

        used.add(name);

        return name;
    });
}

// Create Parsed Rows

function createRows(
    data: unknown[][],
    columns: string[],
    startRow: number
): ParsedRow[] {
    return data.map((row, index) => {
        const values = Object.fromEntries(
            columns.map((column, columnIndex) => [
                column,
                String(row[columnIndex] ?? ""),
            ])
        );

        return {
            rowNumber: startRow + index,
            values,
        };
    });
}

// CSV Parser

async function parseCSV(
    file: File
): Promise<ParsedFile> {
    const text = await file.text();

    const parsed = Papa.parse<string[]>(text, {
        header: false,
        skipEmptyLines: false,
    });

    // Allow valid single-column CSV files

    const parsingErrors = parsed.errors.filter(
        (error) =>
            error.code !== "UndetectableDelimiter"
    );

    if (parsingErrors.length > 0) {
        throw new Error(
            parsingErrors[0].message
        );
    }

    const data = parsed.data;

    // Remove trailing empty records

    while (
        data.length > 0 &&
        data[data.length - 1].every(
            (value) => value.trim() === ""
        )
    ) {
        data.pop();
    }

    // Validate minimum data requirements

    if (data.length < 2) {
        throw new Error(
            "CSV must contain a header and at least one data row."
        );
    }

    const columns = normalizeColumns(data[0]);

    // Prevent silent data loss from extra columns

    const invalidRowIndex = data
        .slice(1)
        .findIndex(
            (row) => row.length > columns.length
        );

    if (invalidRowIndex !== -1) {
        throw new Error(
            `CSV row ${invalidRowIndex + 2} contains more columns than the header.`
        );
    }

    const rows = createRows(
        data.slice(1),
        columns,
        2
    );

    return {
        fileName: file.name,
        fileType: "csv",
        fileSize: file.size,
        columns,
        rows,
    };
}

// Excel Parser

async function parseExcel(
    file: File
): Promise<ParsedFile> {
    const buffer = await file.arrayBuffer();

    const workbook = XLSX.read(buffer, {
        type: "array",
    });

    const sheetName = workbook.SheetNames[0];

    if (!sheetName) {
        throw new Error(
            "No worksheet found."
        );
    }

    const worksheet =
        workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json<
        unknown[]
    >(worksheet, {
        header: 1,
        defval: "",
        blankrows: true,
        raw: false,
    });

    if (data.length < 2) {
        throw new Error(
            "Excel must contain a header and at least one data row."
        );
    }

    const columns = normalizeColumns(data[0]);

    const firstRow = worksheet["!ref"]
        ? XLSX.utils.decode_range(
            worksheet["!ref"]
        ).s.r + 1
        : 1;

    const rows = createRows(
        data.slice(1),
        columns,
        firstRow + 1
    );

    return {
        fileName: file.name,
        fileType: "xlsx",
        fileSize: file.size,
        columns,
        rows,
    };
}

// TXT Parser

async function parseTXT(
    file: File
): Promise<ParsedFile> {
    const text = await file.text();

    const lines = text
        .replace(/^\uFEFF/, "")
        .split(/\r\n|\n|\r/);

    const rows = lines
        .map((line, index) => ({
            rowNumber: index + 1,
            values: {
                Review: line.trim(),
            },
        }))
        .filter(
            (row) => row.values.Review !== ""
        );

    return {
        fileName: file.name,
        fileType: "txt",
        fileSize: file.size,
        columns: ["Review"],
        rows,
    };
}

// Main Parser

export async function parseReviewFile(
    file: File
): Promise<ParsedFile> {
    // Validate file size

    if (file.size === 0) {
        throw new Error(
            "The file is empty."
        );
    }

    if (file.size > MAX_FILE_SIZE) {
        throw new Error(
            "File size must not exceed 5 MB."
        );
    }

    // Detect file type

    const fileType = getFileType(file.name);

    let parsedFile: ParsedFile;

    // Select appropriate parser

    switch (fileType) {
        case "csv":
            parsedFile = await parseCSV(file);
            break;

        case "xlsx":
            parsedFile = await parseExcel(file);
            break;

        case "txt":
            parsedFile = await parseTXT(file);
            break;
    }

    // Validate parsed rows

    if (parsedFile.rows.length === 0) {
        throw new Error(
            "No data rows found in the file."
        );
    }

    if (parsedFile.rows.length > MAX_ROWS) {
        throw new Error(
            `Maximum ${MAX_ROWS} rows per file.`
        );
    }

    return parsedFile;
}