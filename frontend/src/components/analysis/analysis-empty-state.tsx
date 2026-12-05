import { BrainCircuit } from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

export function AnalysisEmptyState() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Analysis Results</CardTitle>

                <CardDescription>
                    Detected aspects, categories, and sentiment predictions.
                </CardDescription>
            </CardHeader>

            <CardContent className="flex min-h-80 flex-col items-center justify-center gap-4 text-center">
                <div className="flex size-20 items-center justify-center rounded-full bg-blue-50">
                    <BrainCircuit className="size-10 text-blue-600" />
                </div>

                <div className="space-y-2">
                    <h3 className="font-semibold">
                        Ready to analyze
                    </h3>

                    <p className="max-w-xs text-sm text-muted-foreground">
                        Enter a customer review and click Analyze Review
                        to discover aspect-level sentiments.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}