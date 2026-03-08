import apiClient from './client'
import { AdAccount, ApiResponse, PaginatedResponse } from '@/types'

export interface ConnectAccountRequest {
  platform: 'meta' | 'tiktok'
  // Additional OAuth params will be handled by the backend
}

export interface AccountSyncStatus {
  account_id: string
  status: 'pending' | 'syncing' | 'success' | 'failed'
  last_synced_at: string | null
  last_sync_error: string | null
  progress?: number
}

export const accountService = {
  /**
   * List all connected ad accounts for the tenant
   */
  async listAccounts(): Promise<AdAccount[]> {
    const response = await apiClient.get<AdAccount[]>('/ad-accounts')
    return response.data
  },

  /**
   * Get a single ad account by ID
   */
  async getAccount(accountId: string): Promise<AdAccount> {
    const response = await apiClient.get<AdAccount>(`/ad-accounts/${accountId}`)
    return response.data
  },

  /**
   * Initiate OAuth connection flow for a platform
   * Returns the OAuth URL to redirect the user to
   */
  async getConnectUrl(platform: 'meta' | 'tiktok'): Promise<{ url: string }> {
    const response = await apiClient.get<{ url: string }>(`/oauth/${platform}/authorize`)
    return response.data
  },

  /**
   * Handle OAuth callback (exchange code for tokens)
   */
  async handleOAuthCallback(platform: 'meta' | 'tiktok', code: string): Promise<AdAccount[]> {
    const response = await apiClient.post<AdAccount[]>(`/oauth/${platform}/callback`, { code })
    return response.data
  },

  /**
   * Disconnect an ad account
   */
  async disconnectAccount(accountId: string): Promise<void> {
    await apiClient.delete(`/ad-accounts/${accountId}`)
  },

  /**
   * Get sync status for an account
   */
  async getSyncStatus(accountId: string): Promise<AccountSyncStatus> {
    const response = await apiClient.get<AccountSyncStatus>(`/ad-accounts/${accountId}/sync-status`)
    return response.data
  },

  /**
   * Trigger manual sync for an account
   */
  async triggerSync(accountId: string): Promise<void> {
    await apiClient.post(`/ad-accounts/${accountId}/sync`)
  },
}
