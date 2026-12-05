import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import {
    Table,
    TableHeader,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
} from "@/components/ui/table";

import type { ParsedFile } from "@/types/bulk";

interface DataPreviewProps {
    file: ParsedFile;
    selectedColumn: string;
}

const PREVIEW_LIMIT = 10;

export function DataPreview({
    file,
    selectedColumn,
}: DataPreviewProps) {
    const previewRows = file.rows.slice(
        0,
        PREVIEW_LIMIT
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle>Data Preview</CardTitle>

                <CardDescription>
                    Showing first {previewRows.length} of{" "}
                    {file.rows.length.toLocaleString()} rows.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <div className="overflow-x-auto rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>

                                {file.columns.map((column) => (
                                    <TableHead
                                        key={column}
                                        className={
                                            column === selectedColumn
                                                ? "bg-blue-50 font-semibold text-blue-700"
                                                : ""
                                        }
                                    >
                                        {column}

                                        {column === selectedColumn && (
                                            <span className="ml-2 rounded bg-blue-100 px-2 py-1 text-xs">
                                                Review
                                            </span>
                                        )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {previewRows.map((row) => (
                                <TableRow key={row.rowNumber}>

                                    <TableCell className="text-muted-foreground">
                                        {row.rowNumber}
                                    </TableCell>

                                    {file.columns.map((column) => (
                                        <TableCell
                                            key={column}
                                            className={
                                                column === selectedColumn
                                                    ? "bg-blue-50/50"
                                                    : ""
                                            }
                                        >
                                            <p
                                                className="max-w-[400px] truncate"
                                                title={row.values[column]}
                                            >
                                                {row.values[column] || "—"}
                                            </p>
                                        </TableCell>
                                    ))}

                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}