import { LoaderCircle } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Skeleton } from "@/components/ui/skeleton";

export function AnalysisLoading() {
    return (
        <Card>

            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <LoaderCircle className="size-5 animate-spin text-blue-600" />
                    Analyzing Review
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-5">

                <p className="text-sm text-muted-foreground">
                    Detecting aspects and predicting sentiments...
                </p>

                <div className="grid grid-cols-3 gap-3">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                </div>

                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-28 w-full" />
                <Skeleton className="h-28 w-full" />

            </CardContent>

        </Card>
    );
}