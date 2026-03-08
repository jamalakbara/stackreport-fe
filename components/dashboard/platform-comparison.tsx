'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"
import { PlatformMetrics } from "@/types"

interface PlatformComparisonProps {
  data: {
    meta: PlatformMetrics
    tiktok: PlatformMetrics
  }
  loading?: boolean
}

export function PlatformComparison({ data, loading }: PlatformComparisonProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Platform Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] bg-muted/50 animate-pulse rounded flex items-center justify-center">
            <span className="text-muted-foreground">Loading chart...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  const chartData = [
    { name: 'Spend', Meta: data.meta.spend, TikTok: data.tiktok.spend },
    { name: 'Clicks', Meta: data.meta.clicks, TikTok: data.tiktok.clicks },
    { name: 'Conversions', Meta: data.meta.conversions, TikTok: data.tiktok.conversions },
  ]

  const roasData = [
    { platform: 'Meta', roas: data.meta.roas, fill: 'hsl(214, 89%, 52%)' },
    { platform: 'TikTok', roas: data.tiktok.roas, fill: 'hsl(329, 100%, 50%)' },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Platform Comparison</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Metrics Comparison */}
          <div className="h-[250px]">
            <p className="text-sm text-muted-foreground mb-4">Key Metrics by Platform</p>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis dataKey="name" type="category" tick={{ fill: 'hsl(var(--muted-foreground))' }} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="Meta" fill="hsl(214, 89%, 52%)" radius={[0, 4, 4, 0]} />
                <Bar dataKey="TikTok" fill="hsl(329, 100%, 50%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* ROAS Comparison */}
          <div className="h-[250px]">
            <p className="text-sm text-muted-foreground mb-4">ROAS by Platform</p>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={roasData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="platform" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => [`${Number(value || 0).toFixed(2)}x`, 'ROAS']}
                />
                <Bar dataKey="roas" radius={[4, 4, 0, 0]}>
                  {roasData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
