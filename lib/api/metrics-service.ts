import apiClient from './client'
import { Campaign, CampaignMetrics, DashboardSummary } from '@/types'
import { format } from 'date-fns'

export interface MetricsQueryParams {
  start_date: string
  end_date: string
  platform?: 'meta' | 'tiktok' | 'all'
  account_id?: string
}

export interface CampaignListParams extends MetricsQueryParams {
  page?: number
  limit?: number
  sort_by?: 'spend' | 'impressions' | 'clicks' | 'roas'
  sort_order?: 'asc' | 'desc'
}

export const metricsService = {
  /**
   * Get dashboard summary with aggregated metrics
   */
  async getDashboardSummary(params: MetricsQueryParams): Promise<DashboardSummary> {
    const response = await apiClient.get<DashboardSummary>('/metrics/dashboard', {
      params: {
        start_date: params.start_date,
        end_date: params.end_date,
        platform: params.platform !== 'all' ? params.platform : undefined,
        account_id: params.account_id,
      },
    })
    return response.data
  },

  /**
   * Get list of campaigns with metrics
   */
  async getCampaigns(params: CampaignListParams): Promise<{ campaigns: CampaignMetrics[]; total: number }> {
    const response = await apiClient.get<{ campaigns: CampaignMetrics[]; total: number }>('/campaigns', {
      params,
    })
    return response.data
  },

  /**
   * Get detailed metrics for a single campaign
   */
  async getCampaignDetails(
    campaignId: string,
    params: MetricsQueryParams
  ): Promise<CampaignMetrics> {
    const response = await apiClient.get<CampaignMetrics>(`/campaigns/${campaignId}/metrics`, {
      params,
    })
    return response.data
  },

  /**
   * Get daily breakdown for a campaign
   */
  async getCampaignDailyMetrics(
    campaignId: string,
    params: MetricsQueryParams
  ): Promise<{ daily: Array<{ date: string; impressions: number; clicks: number; spend: number; conversions: number }> }> {
    const response = await apiClient.get(`/campaigns/${campaignId}/daily`, {
      params,
    })
    return response.data
  },

  /**
   * Compare multiple campaigns
   */
  async compareCampaigns(
    campaignIds: string[],
    params: MetricsQueryParams
  ): Promise<CampaignMetrics[]> {
    const response = await apiClient.post<CampaignMetrics[]>('/campaigns/compare', {
      campaign_ids: campaignIds,
      ...params,
    })
    return response.data
  },
}

/**
 * Helper function to format dates for API
 */
export function formatDateForApi(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}
