'use client'

import { useQuery } from '@tanstack/react-query'
import { creativeService, CreativeQueryParams } from '@/lib/api/creative-service'

// Query keys
export const creativeKeys = {
  all: ['creatives'] as const,
  list: (params?: CreativeQueryParams) => [...creativeKeys.all, 'list', params] as const,
  detail: (id: string) => [...creativeKeys.all, 'detail', id] as const,
  campaign: (campaignId: string) => [...creativeKeys.all, 'campaign', campaignId] as const,
  preview: (id: string) => [...creativeKeys.all, 'preview', id] as const,
}

/**
 * Hook to list ad creatives
 */
export function useCreatives(params?: CreativeQueryParams) {
  return useQuery({
    queryKey: creativeKeys.list(params),
    queryFn: () => creativeService.getCreatives(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

/**
 * Hook to get a single creative
 */
export function useCreative(creativeId: string) {
  return useQuery({
    queryKey: creativeKeys.detail(creativeId),
    queryFn: () => creativeService.getCreative(creativeId),
    enabled: !!creativeId,
  })
}

/**
 * Hook to get creatives for a campaign
 */
export function useCampaignCreatives(campaignId: string) {
  return useQuery({
    queryKey: creativeKeys.campaign(campaignId),
    queryFn: () => creativeService.getCampaignCreatives(campaignId),
    enabled: !!campaignId,
    staleTime: 2 * 60 * 1000,
  })
}

/**
 * Hook to get ad preview URL
 */
export function useAdPreviewUrl(creativeId: string) {
  return useQuery({
    queryKey: creativeKeys.preview(creativeId),
    queryFn: () => creativeService.getAdPreviewUrl(creativeId),
    enabled: !!creativeId,
    staleTime: 10 * 60 * 1000, // 10 minutes (preview URLs are usually stable)
  })
}
