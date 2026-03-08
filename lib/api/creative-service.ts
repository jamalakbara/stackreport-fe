import apiClient from './client'

export interface AdCreative {
  id: string
  campaign_id: string
  ad_id: string
  platform: 'meta' | 'tiktok'
  title: string
  body: string
  thumbnail_url: string | null
  video_url: string | null
  image_url: string | null
  cta_type: string | null
  destination_url: string | null
  metrics?: {
    impressions: number
    clicks: number
    spend: number
    ctr: number
  }
  created_at: string
}

export interface CreativeQueryParams {
  campaign_id?: string
  platform?: 'meta' | 'tiktok'
  page?: number
  limit?: number
}

export const creativeService = {
  /**
   * Get list of ad creatives
   */
  async getCreatives(params?: CreativeQueryParams): Promise<{ creatives: AdCreative[]; total: number }> {
    const response = await apiClient.get<{ creatives: AdCreative[]; total: number }>('/creatives', {
      params,
    })
    return response.data
  },

  /**
   * Get a single ad creative with full details
   */
  async getCreative(creativeId: string): Promise<AdCreative> {
    const response = await apiClient.get<AdCreative>(`/creatives/${creativeId}`)
    return response.data
  },

  /**
   * Get creatives for a specific campaign
   */
  async getCampaignCreatives(campaignId: string): Promise<AdCreative[]> {
    const response = await apiClient.get<AdCreative[]>(`/campaigns/${campaignId}/creatives`)
    return response.data
  },

  /**
   * Get ad preview URL (for embedding in iframe)
   */
  async getAdPreviewUrl(creativeId: string): Promise<{ preview_url: string }> {
    const response = await apiClient.get<{ preview_url: string }>(`/creatives/${creativeId}/preview`)
    return response.data
  },
}
