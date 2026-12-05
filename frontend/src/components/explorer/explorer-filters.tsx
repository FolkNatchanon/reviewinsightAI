"use client";

import { Search, RotateCcw } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    defaultExplorerFilters,
    type ExplorerFilters,
} from "@/types/explorer";

interface ExplorerFiltersProps {
    filters: ExplorerFilters;
    categories: string[];
    onChange: (filters: ExplorerFilters) => void;
}

export function ReviewExplorerFilters({
    filters,
    categories,
    onChange,
}: ExplorerFiltersProps) {
    return (
        <Card>
            <CardContent className="space-y-4 p-5">

                {/* Search */}

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                        className="pl-9"
                        placeholder="Search reviews or aspects..."
                        value={filters.search}
                        onChange={(event) =>
                            onChange({
                                ...filters,
                                search: event.target.value,
                            })
                        }
                    />
                </div>

                {/* Filters */}

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

                    {/* Sentiment */}

                    <div className="space-y-2">
                        <p className="text-xs font-medium">
                            Sentiment
                        </p>

                        <Select
                            value={filters.sentiment}
                            onValueChange={(value) =>
                                onChange({
                                    ...filters,
                                    sentiment:
                                        value as ExplorerFilters["sentiment"],
                                })
                            }
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="All sentiments" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="all">
                                    All Sentiments
                                </SelectItem>

                                <SelectItem value="positive">
                                    Positive
                                </SelectItem>

                                <SelectItem value="neutral">
                                    Neutral
                                </SelectItem>

                                <SelectItem value="negative">
                                    Negative
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Category */}

                    <div className="space-y-2">
                        <p className="text-xs font-medium">
                            Category
                        </p>

                        <Select
                            value={filters.category}
                            onValueChange={(value) =>
                                onChange({
                                    ...filters,
                                    category: value ?? "all",
                                })
                            }
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="All categories" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="all">
                                    All Categories
                                </SelectItem>

                                {categories.map((category) => (
                                    <SelectItem
                                        key={category}
                                        value={category}
                                    >
                                        {category}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Status */}

                    <div className="space-y-2">
                        <p className="text-xs font-medium">
                            Analysis Status
                        </p>

                        <Select
                            value={filters.status}
                            onValueChange={(value) =>
                                onChange({
                                    ...filters,
                                    status:
                                        value as ExplorerFilters["status"],
                                })
                            }
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="All statuses" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="all">
                                    All Statuses
                                </SelectItem>

                                <SelectItem value="analyzed">
                                    Analyzed
                                </SelectItem>

                                <SelectItem value="no_aspects">
                                    No Aspects
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Reset */}

                    <div className="flex items-end">
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={() =>
                                onChange(defaultExplorerFilters)
                            }
                        >
                            <RotateCcw className="mr-2 size-4" />
                            Reset Filters
                        </Button>
                    </div>

                </div>
            </CardContent>
        </Card>
    );
}