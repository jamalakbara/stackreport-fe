'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useCampaigns } from "@/lib/hooks/use-metrics"
import { useFilterStore } from "@/lib/stores/filter-store"
import { Search, Filter, ArrowUpDown, ExternalLink } from "lucide-react"
import Link from "next/link"
import { CampaignMetrics } from "@/types"

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: value >= 1000000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  }).format(value)
}

function getStatusBadge(status: string) {
  const statusColors: Record<string, string> = {
    'active': 'bg-green-500/10 text-green-500 border-green-500/20',
    'paused': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    'completed': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'draft': 'bg-gray-500/10 text-gray-500 border-gray-500/20',
  }

  return (
    <Badge variant="outline" className={statusColors[status.toLowerCase()] || statusColors.draft}>
      {status}
    </Badge>
  )
}

function getPlatformBadge(platform: string) {
  const platformColors: Record<string, string> = {
    'meta': 'bg-blue-600/10 text-blue-600 border-blue-600/20',
    'tiktok': 'bg-pink-500/10 text-pink-500 border-pink-500/20',
  }

  return (
    <Badge variant="outline" className={platformColors[platform] || ''}>
      {platform.charAt(0).toUpperCase() + platform.slice(1)}
    </Badge>
  )
}

export default function CampaignsPage() {
  const { platform, setPlatform } = useFilterStore()
  const { data: campaigns, isLoading } = useCampaigns({})

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Campaigns</h1>
          <p className="text-muted-foreground">
            View and analyze your advertising campaigns
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search campaigns..." className="pl-10" />
            </div>
            <Select value={platform} onValueChange={(v) => setPlatform(v as any)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="meta">Meta</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Campaigns</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-muted animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">
                    <Button variant="ghost" size="sm" className="h-8 -ml-3">
                      Campaign <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Platform</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Spend</TableHead>
                  <TableHead className="text-right">Impressions</TableHead>
                  <TableHead className="text-right">Clicks</TableHead>
                  <TableHead className="text-right">Conversions</TableHead>
                  <TableHead className="text-right">ROAS</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns?.campaigns?.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                      No campaigns found. Connect an ad account to get started.
                    </TableCell>
                  </TableRow>
                ) : (
                  campaigns?.campaigns?.map((campaign: CampaignMetrics) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">
                        {campaign.campaign_name}
                      </TableCell>
                      <TableCell>{getPlatformBadge(campaign.platform)}</TableCell>
                      <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(campaign.metrics.spend)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(campaign.metrics.impressions)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(campaign.metrics.clicks)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(campaign.metrics.conversions)}
                      </TableCell>
                      <TableCell className="text-right">
                        {campaign.metrics.roas.toFixed(2)}x
                      </TableCell>
                      <TableCell>
                        <Link href={`/campaigns/${campaign.id}`}>
                          <Button variant="ghost" size="icon">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
