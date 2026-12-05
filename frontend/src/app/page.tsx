"use client";

import { useMemo } from "react";

import { PageHeader } from "@/components/layout/page-header";

import { DashboardKpis } from "@/components/dashboard/dashboard-kpis";
import { SentimentDistribution } from "@/components/dashboard/sentiment-distribution";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { TopComplaints } from "@/components/dashboard/top-complaints";
import { AnalysisCoverage } from "@/components/dashboard/analysis-coverage";
import { RecentReviews } from "@/components/dashboard/recent-reviews";

import { useAnalysis } from "@/contexts/analysis-context";
import { calculateAnalytics } from "@/lib/analytics";

export default function OverviewPage() {
  const { results } = useAnalysis();

  const analytics = useMemo(
    () => calculateAnalytics(results),
    [results]
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}

      <PageHeader
        title="Overview"
        description="Monitor customer feedback and discover actionable insights."
      />

      {/* KPI Cards */}

      <DashboardKpis analytics={analytics} />

      {/* Sentiment Charts */}

      <div className="grid gap-4 xl:grid-cols-2">
        <SentimentDistribution analytics={analytics} />

        <CategoryChart analytics={analytics} />
      </div>

      {/* Complaints and Coverage */}

      <div className="grid gap-4 xl:grid-cols-2">
        <TopComplaints analytics={analytics} />

        <AnalysisCoverage analytics={analytics} />
      </div>

      {/* Recent Reviews */}

      <RecentReviews analytics={analytics} />
    </div>
  );
}