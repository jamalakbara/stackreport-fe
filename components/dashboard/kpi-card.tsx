'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, MousePointer, Eye, Target } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon: React.ElementType
  format?: 'number' | 'currency' | 'percent'
  loading?: boolean
}

function formatValue(value: string | number, format?: 'number' | 'currency' | 'percent'): string {
  if (typeof value === 'string') return value

  switch (format) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(value)
    case 'percent':
      return `${value.toFixed(2)}%`
    case 'number':
    default:
      return new Intl.NumberFormat('en-US', {
        notation: value >= 1000000 ? 'compact' : 'standard',
        maximumFractionDigits: 1,
      }).format(value)
  }
}

export function KPICard({
  title,
  value,
  change,
  changeLabel = "vs last period",
  icon: Icon,
  format = 'number',
  loading = false,
}: KPICardProps) {
  const isPositive = change !== undefined && change >= 0

  if (loading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="h-4 w-24 bg-muted animate-pulse rounded" />
          <div className="h-4 w-4 bg-muted animate-pulse rounded" />
        </CardHeader>
        <CardContent>
          <div className="h-8 w-32 bg-muted animate-pulse rounded mb-1" />
          <div className="h-3 w-20 bg-muted animate-pulse rounded" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatValue(value, format)}</div>
        {change !== undefined && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            {isPositive ? (
              <TrendingUp className="h-3 w-3 text-green-500" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-500" />
            )}
            <span className={cn(isPositive ? "text-green-500" : "text-red-500")}>
              {isPositive ? '+' : ''}{change.toFixed(1)}%
            </span>
            <span>{changeLabel}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Pre-configured KPI cards for common metrics
export const kpiConfig = {
  spend: { title: "Total Spend", icon: DollarSign, format: 'currency' as const },
  impressions: { title: "Impressions", icon: Eye, format: 'number' as const },
  clicks: { title: "Clicks", icon: MousePointer, format: 'number' as const },
  conversions: { title: "Conversions", icon: Target, format: 'number' as const },
  roas: { title: "ROAS", icon: TrendingUp, format: 'number' as const },
}
