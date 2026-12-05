import {
  MessageSquareText,
  Tags,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const stats = [
  {
    title: "Total Reviews",
    value: "0",
    description: "Reviews analyzed",
    icon: MessageSquareText,
    color: "text-blue-600",
    background: "bg-blue-50",
  },
  {
    title: "Detected Aspects",
    value: "0",
    description: "Aspects extracted",
    icon: Tags,
    color: "text-violet-600",
    background: "bg-violet-50",
  },
  {
    title: "Positive Sentiment",
    value: "—",
    description: "Positive aspect ratio",
    icon: ThumbsUp,
    color: "text-green-600",
    background: "bg-green-50",
  },
  {
    title: "Negative Sentiment",
    value: "—",
    description: "Negative aspect ratio",
    icon: ThumbsDown,
    color: "text-red-600",
    background: "bg-red-50",
  },
];

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">
          Overview
        </h2>

        <p className="mt-1 text-muted-foreground">
          Monitor customer feedback and discover actionable insights.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>

              <div className={`rounded-lg p-2 ${stat.background}`}>
                <stat.icon className={`size-5 ${stat.color}`} />
              </div>
            </CardHeader>

            <CardContent>
              <div className="text-3xl font-bold">
                {stat.value}
              </div>

              <p className="mt-1 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Sentiment Distribution</CardTitle>
          </CardHeader>

          <CardContent className="flex min-h-72 items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No analysis data available.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sentiment by Category</CardTitle>
          </CardHeader>

          <CardContent className="flex min-h-72 items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No category data available.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Reviews</CardTitle>
        </CardHeader>

        <CardContent className="flex min-h-40 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Analyzed reviews will appear here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}