'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCampaignDetails, useCampaignDailyMetrics } from "@/lib/hooks/use-metrics"
import { useFilterStore } from "@/lib/stores/filter-store"
import {
  ArrowLeft,
  DollarSign,
  Eye,
  MousePointer,
  Target,
  TrendingUp,
  BarChart3
} from "lucide-react"
import Link from "next/link"
import { use } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: value >= 1000000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  }).format(value)
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function getPlatformBadge(platform: string) {
  const colors: Record<string, string> = {
    meta: 'bg-blue-600/10 text-blue-600 border-blue-600/20',
    tiktok: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
  }

  return (
    <Badge variant="outline" className={colors[platform]}>
      {platform.charAt(0).toUpperCase() + platform.slice(1)}
    </Badge>
  )
}

function getStatusBadge(status: string) {
  const colors: Record<string, string> = {
    active: 'bg-green-500/10 text-green-500 border-green-500/20',
    paused: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    deleted: 'bg-red-500/10 text-red-500 border-red-500/20',
  }

  return (
    <Badge variant="outline" className={colors[status.toLowerCase()] || colors.paused}>
      {status}
    </Badge>
  )
}

function MetricCard({
  title,
  value,
  icon: Icon,
  format = 'number'
}: {
  title: string
  value: number
  icon: React.ElementType
  format?: 'number' | 'currency' | 'percentage'
}) {
  const formatted = format === 'currency'
    ? formatCurrency(value)
    : format === 'percentage'
      ? `${value.toFixed(2)}%`
      : formatNumber(value)

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 text-muted-foreground mb-2">
          <Icon className="h-4 w-4" />
          {title}
        </div>
        <p className="text-2xl font-bold">{formatted}</p>
      </CardContent>
    </Card>
  )
}

function DailyTrendChart({ data }: { data: Array<{ date: string; spend: number; clicks: number; conversions: number }> }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="font-semibold mb-4">Daily Performance</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                className="text-xs"
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="spend"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                name="Spend ($)"
              />
              <Line
                type="monotone"
                dataKey="clicks"
                stroke="hsl(47, 100%, 50%)"
                strokeWidth={2}
                name="Clicks"
              />
              <Line
                type="monotone"
                dataKey="conversions"
                stroke="hsl(142, 76%, 36%)"
                strokeWidth={2}
                name="Conversions"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export default function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data: campaign, isLoading } = useCampaignDetails(id)
  const { data: dailyData, isLoading: loadingDaily } = useCampaignDailyMetrics(id)

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 bg-muted animate-pulse rounded w-48" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="h-4 bg-muted animate-pulse rounded w-20 mb-2" />
                <div className="h-8 bg-muted animate-pulse rounded w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardContent className="pt-6 h-96 bg-muted animate-pulse" />
        </Card>
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Campaign not found</p>
        <Button asChild className="mt-4">
          <Link href="/campaigns">Back to Campaigns</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/campaigns">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold">{campaign.campaign_name}</h1>
            {getPlatformBadge(campaign.platform)}
            {getStatusBadge(campaign.status)}
          </div>
          <p className="text-muted-foreground text-sm">Campaign ID: {campaign.campaign_id}</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <MetricCard
          title="Spend"
          value={campaign.metrics.spend}
          icon={DollarSign}
          format="currency"
        />
        <MetricCard
          title="Impressions"
          value={campaign.metrics.impressions}
          icon={Eye}
        />
        <MetricCard
          title="Clicks"
          value={campaign.metrics.clicks}
          icon={MousePointer}
        />
        <MetricCard
          title="Conversions"
          value={campaign.metrics.conversions}
          icon={Target}
        />
        <MetricCard
          title="ROAS"
          value={campaign.metrics.roas}
          icon={TrendingUp}
        />
        <MetricCard
          title="CPC"
          value={campaign.metrics.cpc}
          icon={BarChart3}
          format="currency"
        />
      </div>

      {/* Daily Trend Chart */}
      {loadingDaily ? (
        <Card>
          <CardContent className="pt-6 h-96 bg-muted animate-pulse" />
        </Card>
      ) : dailyData?.daily && dailyData.daily.length > 0 ? (
        <DailyTrendChart data={dailyData.daily} />
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <BarChart3 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No daily data available for this period</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
