"use client";

import { useMemo } from "react";

import { PageHeader } from "@/components/layout/page-header";

// Dashboard Components

import { DashboardKpis } from "@/components/dashboard/dashboard-kpis";
import { SentimentDistribution } from "@/components/dashboard/sentiment-distribution";
import { CategoryChart } from "@/components/dashboard/category-chart";
import { TopComplaints } from "@/components/dashboard/top-complaints";
import { AnalysisCoverage } from "@/components/dashboard/analysis-coverage";
import { RecentReviews } from "@/components/dashboard/recent-reviews";

// Hybrid Analytics Components

import { AspectDetectionStats } from "@/components/dashboard/aspect-detection-stats";
import { AspectTypeChart } from "@/components/dashboard/aspect-type-chart";
import { CategorizationMethodChart } from "@/components/dashboard/categorization-method-chart";

// Export Components

import { ExportReportButton } from "@/components/export/export-report-button";

// Context and Analytics

import { useAnalysis } from "@/contexts/analysis-context";
import { calculateAnalytics } from "@/lib/analytics";


export default function OverviewPage() {

  const { results } = useAnalysis();

  const analytics = useMemo(
    () => calculateAnalytics(results),
    [results]
  );


  return (

    <div className="min-w-0 space-y-6">

      {/* Page Header */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        <PageHeader
          title="Overview"
          description="Monitor customer feedback and business performance."
        />

        <ExportReportButton
          results={results}
        />

      </div>


      {/* Main KPI Cards */}

      <DashboardKpis
        analytics={analytics}
      />


      {/* Sentiment Charts */}

      <div className="grid gap-4 xl:grid-cols-2">

        <SentimentDistribution
          analytics={analytics}
        />

        <CategoryChart
          analytics={analytics}
        />

      </div>


      {/* Complaints and Coverage */}

      <div className="grid gap-4 xl:grid-cols-2">

        <TopComplaints
          analytics={analytics}
        />

        <AnalysisCoverage
          analytics={analytics}
        />

      </div>


      {/* Hybrid Aspect Detection Analytics */}

      <section className="space-y-4">

        <div>

          <h2 className="text-xl font-semibold tracking-tight text-slate-900">

            Aspect Detection Analytics

          </h2>

          <p className="mt-1 text-sm text-slate-500">

            Explore how the hybrid AI pipeline
            detects and categorizes customer feedback.

          </p>

        </div>


        <AspectDetectionStats
          analytics={analytics}
        />


        <div className="grid gap-4 xl:grid-cols-2">

          <AspectTypeChart
            analytics={analytics}
          />

          <CategorizationMethodChart
            analytics={analytics}
          />

        </div>

      </section>


      {/* Recent Reviews */}

      <RecentReviews
        analytics={analytics}
      />

    </div>

  );

}