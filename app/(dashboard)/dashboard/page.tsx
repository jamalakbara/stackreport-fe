'use client'

import { KPICard, PerformanceChart, PlatformComparison } from "@/components/dashboard"
import { useDashboardSummary } from "@/lib/hooks/use-metrics"
import { useAuthStore } from "@/lib/stores/auth-store"
import { DollarSign, Eye, MousePointer, Target, TrendingUp, Users } from "lucide-react"

export default function DashboardPage() {
  const { data, isLoading } = useDashboardSummary()
  const { user, tenant } = useAuthStore()

  const summary = data?.summary
  const trends = data?.trends?.daily || []
  const platforms = data?.by_platform

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.first_name}! Here's your {tenant?.company_name} performance overview.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
        <KPICard
          title="Total Spend"
          value={summary?.total_spend || 0}
          icon={DollarSign}
          format="currency"
          loading={isLoading}
        />
        <KPICard
          title="Impressions"
          value={summary?.total_impressions || 0}
          icon={Eye}
          format="number"
          loading={isLoading}
        />
        <KPICard
          title="Clicks"
          value={summary?.total_clicks || 0}
          icon={MousePointer}
          format="number"
          loading={isLoading}
        />
        <KPICard
          title="Conversions"
          value={summary?.total_conversions || 0}
          icon={Target}
          format="number"
          loading={isLoading}
        />
        <KPICard
          title="Avg ROAS"
          value={summary?.avg_roas ? `${summary.avg_roas.toFixed(2)}x` : '0x'}
          icon={TrendingUp}
          loading={isLoading}
        />
        <KPICard
          title="Active Campaigns"
          value={summary?.campaigns_active || 0}
          icon={Users}
          format="number"
          loading={isLoading}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-1">
        <PerformanceChart data={trends} loading={isLoading} />
      </div>

      {/* Platform Comparison */}
      {platforms && (
        <PlatformComparison data={platforms} loading={isLoading} />
      )}
    </div>
  )
}
