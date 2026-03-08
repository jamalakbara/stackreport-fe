'use client'

import { useQuery } from '@tanstack/react-query'
import { metricsService, MetricsQueryParams, CampaignListParams, formatDateForApi } from '@/lib/api/metrics-service'
import { useFilterStore } from '@/lib/stores/filter-store'

// Query keys
export const metricsKeys = {
  all: ['metrics'] as const,
  dashboard: (params: MetricsQueryParams) => [...metricsKeys.all, 'dashboard', params] as const,
  campaigns: (params: CampaignListParams) => [...metricsKeys.all, 'campaigns', params] as const,
  campaign: (id: string, params: MetricsQueryParams) => [...metricsKeys.all, 'campaign', id, params] as const,
  campaignDaily: (id: string, params: MetricsQueryParams) => [...metricsKeys.all, 'campaign', id, 'daily', params] as const,
  compare: (ids: string[], params: MetricsQueryParams) => [...metricsKeys.all, 'compare', ids, params] as const,
}

/**
 * Hook to build query params from filter store
 */
export function useMetricsParams(): MetricsQueryParams {
  const { startDate, endDate, platform, selectedAccountId } = useFilterStore()

  return {
    start_date: formatDateForApi(startDate),
    end_date: formatDateForApi(endDate),
    platform: platform === 'all' ? undefined : platform,
    account_id: selectedAccountId || undefined,
  }
}

/**
 * Hook to get dashboard summary
 */
export function useDashboardSummary() {
  const params = useMetricsParams()

  return useQuery({
    queryKey: metricsKeys.dashboard(params),
    queryFn: () => metricsService.getDashboardSummary(params),
    staleTime: 60 * 1000, // 1 minute
  })
}

/**
 * Hook to get campaigns list with metrics
 */
export function useCampaigns(options?: { page?: number; limit?: number; sortBy?: string; sortOrder?: 'asc' | 'desc' }) {
  const baseParams = useMetricsParams()
  const params: CampaignListParams = {
    ...baseParams,
    page: options?.page,
    limit: options?.limit ?? 20,
    sort_by: options?.sortBy as any,
    sort_order: options?.sortOrder,
  }

  return useQuery({
    queryKey: metricsKeys.campaigns(params),
    queryFn: () => metricsService.getCampaigns(params),
    staleTime: 60 * 1000, // 1 minute
  })
}

/**
 * Hook to get single campaign details
 */
export function useCampaignDetails(campaignId: string) {
  const params = useMetricsParams()

  return useQuery({
    queryKey: metricsKeys.campaign(campaignId, params),
    queryFn: () => metricsService.getCampaignDetails(campaignId, params),
    enabled: !!campaignId,
    staleTime: 60 * 1000,
  })
}

/**
 * Hook to get campaign daily breakdown
 */
export function useCampaignDailyMetrics(campaignId: string) {
  const params = useMetricsParams()

  return useQuery({
    queryKey: metricsKeys.campaignDaily(campaignId, params),
    queryFn: () => metricsService.getCampaignDailyMetrics(campaignId, params),
    enabled: !!campaignId,
    staleTime: 60 * 1000,
  })
}

/**
 * Hook to compare multiple campaigns
 */
export function useCampaignComparison(campaignIds: string[]) {
  const params = useMetricsParams()

  return useQuery({
    queryKey: metricsKeys.compare(campaignIds, params),
    queryFn: () => metricsService.compareCampaigns(campaignIds, params),
    enabled: campaignIds.length >= 2,
    staleTime: 60 * 1000,
  })
}
