"use client";

import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@/components/ui/card";

import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

interface ColumnSelectorProps {
    columns: string[];
    selectedColumn: string;
    onChange: (column: string) => void;
}

export function ColumnSelector({
    columns,
    selectedColumn,
    onChange,
}: ColumnSelectorProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Review Column</CardTitle>

                <CardDescription>
                    Select the column containing
                    customer review text.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
                <Select
                    value={selectedColumn}
                    onValueChange={(value) => {
                        if (value !== null) {
                            onChange(value);
                        }
                    }}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue
                            placeholder="Select review column"
                        />
                    </SelectTrigger>

                    <SelectContent>
                        {columns.map((column) => (
                            <SelectItem
                                key={column}
                                value={column}
                            >
                                {column}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <p className="text-xs text-muted-foreground">
                    Only the selected column will be
                    used for sentiment analysis.
                </p>
            </CardContent>
        </Card>
    );
}