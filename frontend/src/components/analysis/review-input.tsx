"use client";

import { Sparkles, RotateCcw, MessageSquareText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { sampleReviews } from "@/lib/sample-reviews";

interface ReviewInputProps {
    review: string;
    onReviewChange: (value: string) => void;
    onAnalyze: () => void;
    isAnalyzing: boolean;
}

const MAX_CHARACTERS = 2000;

export function ReviewInput({
    review,
    onReviewChange,
    onAnalyze,
    isAnalyzing,
}: ReviewInputProps) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <MessageSquareText className="size-5 text-blue-600" />
                    <CardTitle>Customer Review</CardTitle>
                </div>

                <CardDescription>
                    Enter an English restaurant review to analyze its
                    aspect-level sentiments.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
                <div className="space-y-2">
                    <Textarea
                        aria-label="Customer review"
                        placeholder="Enter your customer review here..."
                        value={review}
                        onChange={(e) => onReviewChange(e.target.value)}
                        maxLength={MAX_CHARACTERS}
                        disabled={isAnalyzing}
                        className="min-h-48 resize-y text-sm leading-relaxed"
                    />

                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>English reviews only</span>

                        <span>
                            {review.length.toLocaleString()} /{" "}
                            {MAX_CHARACTERS.toLocaleString()}
                        </span>
                    </div>
                </div>

                <div className="space-y-3">
                    <p className="text-sm font-medium">
                        Try an example
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {sampleReviews.map((sample) => (
                            <Button
                                key={sample.title}
                                variant="outline"
                                size="sm"
                                disabled={isAnalyzing}
                                onClick={() => onReviewChange(sample.text)}
                            >
                                {sample.title}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="flex gap-2 border-t pt-4">
                    <Button
                        className="flex-1 bg-blue-600 text-white hover:bg-blue-700"
                        onClick={onAnalyze}
                        disabled={!review.trim() || isAnalyzing}
                    >
                        <Sparkles className="size-4" />

                        {isAnalyzing ? "Analyzing..." : "Analyze Review"}
                    </Button>

                    <Button
                        variant="outline"
                        disabled={!review || isAnalyzing}
                        onClick={() => onReviewChange("")}
                    >
                        <RotateCcw className="size-4" />
                        Clear
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}