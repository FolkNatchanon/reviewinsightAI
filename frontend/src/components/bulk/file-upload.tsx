"use client";

import { useRef, useState } from "react";

import {
    UploadCloud,
    FileSpreadsheet,
    X,
    Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import type { ParsedFile } from "@/types/bulk";

interface FileUploadProps {
    file: ParsedFile | null;
    isLoading: boolean;
    onFileSelect: (file: File) => void;
    onRemove: () => void;
}

export function FileUpload({
    file,
    isLoading,
    onFileSelect,
    onRemove,
}: FileUploadProps) {
    const inputRef =
        useRef<HTMLInputElement>(null);

    const [isDragging, setIsDragging] =
        useState(false);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Upload Review File</CardTitle>

                <CardDescription>
                    Import customer reviews from CSV,
                    Excel or text files.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <input
                    ref={inputRef}
                    type="file"
                    accept=".csv,.xlsx,.txt"
                    className="hidden"
                    disabled={isLoading}
                    onChange={(event) => {
                        const selected =
                            event.target.files?.[0];

                        if (selected) {
                            onFileSelect(selected);
                        }

                        event.target.value = "";
                    }}
                />

                {isLoading ? (
                    <div className="flex min-h-[220px] flex-col items-center justify-center gap-3">

                        <Loader2 className="size-10 animate-spin text-blue-600" />

                        <p className="font-medium">
                            Reading file...
                        </p>

                    </div>
                ) : file ? (
                    <div className="flex items-center justify-between gap-4 rounded-xl border bg-green-50/50 p-5">

                        <div className="flex min-w-0 items-center gap-4">

                            <div className="rounded-xl bg-green-100 p-3">
                                <FileSpreadsheet className="size-8 text-green-600" />
                            </div>

                            <div className="min-w-0">
                                <p className="truncate font-semibold">
                                    {file.fileName}
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    {file.rows.length.toLocaleString()} rows
                                    {" · "}
                                    {file.columns.length} columns
                                </p>

                                <p className="text-xs text-muted-foreground">
                                    {(file.fileSize / 1024).toFixed(2)} KB
                                </p>
                            </div>

                        </div>

                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Remove file"
                            onClick={onRemove}
                        >
                            <X className="size-5" />
                        </Button>

                    </div>
                ) : (
                    <div
                        onDragOver={(event) => {
                            event.preventDefault();
                            setIsDragging(true);
                        }}
                        onDragLeave={() =>
                            setIsDragging(false)
                        }
                        onDrop={(event) => {
                            event.preventDefault();
                            setIsDragging(false);

                            const selected =
                                event.dataTransfer.files[0];

                            if (selected) {
                                onFileSelect(selected);
                            }
                        }}
                        className={`flex min-h-[240px] flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-6 text-center transition-colors ${isDragging
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-300 bg-slate-50/50"
                            }`}
                    >
                        <div className="rounded-full bg-blue-50 p-4">
                            <UploadCloud className="size-10 text-blue-600" />
                        </div>

                        <div>
                            <p className="font-semibold">
                                Drag and drop your file here
                            </p>

                            <p className="mt-1 text-sm text-muted-foreground">
                                CSV, XLSX or TXT · Maximum 5 MB
                            </p>
                        </div>

                        <Button
                            onClick={() =>
                                inputRef.current?.click()
                            }
                        >
                            Browse Files
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}