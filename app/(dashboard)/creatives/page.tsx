'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useCreatives } from "@/lib/hooks/use-creatives"
import { useFilterStore } from "@/lib/stores/filter-store"
import { AdCreative } from "@/lib/api/creative-service"
import {
  Search,
  Image as ImageIcon,
  Video,
  Eye,
  MousePointer,
  DollarSign,
  Percent
} from "lucide-react"
import { useState } from "react"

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

function getCreativeType(creative: AdCreative): 'image' | 'video' {
  return creative.video_url ? 'video' : 'image'
}

function getTypeIcon(type: 'image' | 'video') {
  return type === 'video' ? <Video className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />
}

function getTypeBadge(type: 'image' | 'video') {
  const colors = {
    image: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    video: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  }

  return (
    <Badge variant="outline" className={`${colors[type]} flex items-center gap-1`}>
      {getTypeIcon(type)}
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  )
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

function CreativeCard({ creative, onClick }: { creative: AdCreative; onClick: () => void }) {
  const type = getCreativeType(creative)
  const thumbnailUrl = creative.thumbnail_url || creative.image_url

  return (
    <Card className="overflow-hidden cursor-pointer hover:border-primary/50 transition-colors" onClick={onClick}>
      {/* Thumbnail */}
      <div className="aspect-square relative bg-muted">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={creative.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            {getTypeIcon(type)}
          </div>
        )}
        <div className="absolute top-2 right-2">
          {getTypeBadge(type)}
        </div>
        <div className="absolute bottom-2 left-2">
          {getPlatformBadge(creative.platform)}
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4">
        <h3 className="font-medium truncate mb-2" title={creative.title}>
          {creative.title || 'Untitled Ad'}
        </h3>
        {creative.metrics && (
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Eye className="h-3 w-3" />
              {formatNumber(creative.metrics.impressions)}
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MousePointer className="h-3 w-3" />
              {formatNumber(creative.metrics.clicks)}
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <DollarSign className="h-3 w-3" />
              {formatCurrency(creative.metrics.spend)}
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Percent className="h-3 w-3" />
              {creative.metrics.ctr.toFixed(2)}%
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function CreativePreviewModal({
  creative,
  open,
  onOpenChange
}: {
  creative: AdCreative | null;
  open: boolean;
  onOpenChange: (open: boolean) => void
}) {
  if (!creative) return null

  const type = getCreativeType(creative)
  const previewUrl = creative.video_url || creative.image_url || creative.thumbnail_url

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {creative.title || 'Untitled Ad'}
            {getTypeBadge(type)}
            {getPlatformBadge(creative.platform)}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Preview */}
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            {previewUrl ? (
              type === 'video' && creative.video_url ? (
                <video
                  src={creative.video_url}
                  controls
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src={previewUrl}
                  alt={creative.title}
                  className="w-full h-full object-contain"
                />
              )
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ImageIcon className="h-16 w-16 text-muted-foreground" />
              </div>
            )}
          </div>

          {/* Details & Metrics */}
          <div className="space-y-4">
            {creative.body && (
              <div>
                <h4 className="font-medium mb-1">Ad Copy</h4>
                <p className="text-sm text-muted-foreground">{creative.body}</p>
              </div>
            )}

            {creative.cta_type && (
              <div>
                <h4 className="font-medium mb-1">Call to Action</h4>
                <Badge variant="secondary">{creative.cta_type}</Badge>
              </div>
            )}

            {creative.metrics && (
              <>
                <h3 className="font-semibold pt-4">Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Eye className="h-4 w-4" />
                        Impressions
                      </div>
                      <p className="text-2xl font-bold">{formatNumber(creative.metrics.impressions)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <MousePointer className="h-4 w-4" />
                        Clicks
                      </div>
                      <p className="text-2xl font-bold">{formatNumber(creative.metrics.clicks)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <DollarSign className="h-4 w-4" />
                        Spend
                      </div>
                      <p className="text-2xl font-bold">{formatCurrency(creative.metrics.spend)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Percent className="h-4 w-4" />
                        CTR
                      </div>
                      <p className="text-2xl font-bold">{creative.metrics.ctr.toFixed(2)}%</p>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default function CreativesPage() {
  const { platform, setPlatform } = useFilterStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [selectedCreative, setSelectedCreative] = useState<AdCreative | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)

  const { data, isLoading } = useCreatives({
    platform: platform === 'all' ? undefined : platform,
  })

  const creatives = data?.creatives || []

  const filteredCreatives = creatives.filter((creative) => {
    const matchesSearch = (creative.title || '').toLowerCase().includes(searchQuery.toLowerCase())
    const type = getCreativeType(creative)
    const matchesType = typeFilter === 'all' || type === typeFilter
    return matchesSearch && matchesType
  })

  const handleCreativeClick = (creative: AdCreative) => {
    setSelectedCreative(creative)
    setPreviewOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Creative Gallery</h1>
        <p className="text-muted-foreground">
          Browse and analyze your ad creatives across platforms
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search creatives..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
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
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="image">Image</SelectItem>
                <SelectItem value="video">Video</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Gallery Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <Card key={i}>
              <div className="aspect-square bg-muted animate-pulse" />
              <CardContent className="p-4">
                <div className="h-4 bg-muted animate-pulse rounded mb-2" />
                <div className="h-8 bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredCreatives.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <ImageIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">
              No creatives found. Connect an ad account to see your creatives.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredCreatives.map((creative) => (
            <CreativeCard
              key={creative.id}
              creative={creative}
              onClick={() => handleCreativeClick(creative)}
            />
          ))}
        </div>
      )}

      {/* Preview Modal */}
      <CreativePreviewModal
        creative={selectedCreative}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </div>
  )
}
