import apiClient from './client'

export interface Report {
  id: string
  tenant_id: string
  name: string
  status: 'pending' | 'generating' | 'completed' | 'failed'
  format: 'pdf' | 'csv'
  file_url: string | null
  file_size: number | null
  parameters: {
    start_date: string
    end_date: string
    account_ids?: string[]
    include_creatives: boolean
    group_by?: 'day' | 'week' | 'month'
  }
  created_at: string
  completed_at: string | null
  expires_at: string | null
  error_message: string | null
}

export interface GenerateReportRequest {
  name?: string
  format: 'pdf' | 'csv'
  start_date: string
  end_date: string
  account_ids?: string[]
  include_creatives?: boolean
  group_by?: 'day' | 'week' | 'month'
}

export const reportService = {
  /**
   * Generate a new report
   */
  async generateReport(data: GenerateReportRequest): Promise<Report> {
    const response = await apiClient.post<Report>('/reports', data)
    return response.data
  },

  /**
   * Get report by ID (check status)
   */
  async getReport(reportId: string): Promise<Report> {
    const response = await apiClient.get<Report>(`/reports/${reportId}`)
    return response.data
  },

  /**
   * Get report status (poll for completion)
   */
  async getReportStatus(reportId: string): Promise<{ status: Report['status']; progress?: number }> {
    const response = await apiClient.get<{ status: Report['status']; progress?: number }>(
      `/reports/${reportId}/status`
    )
    return response.data
  },

  /**
   * List all reports for the tenant
   */
  async listReports(params?: { page?: number; limit?: number }): Promise<{ reports: Report[]; total: number }> {
    const response = await apiClient.get<{ reports: Report[]; total: number }>('/reports', {
      params,
    })
    return response.data
  },

  /**
   * Delete a report
   */
  async deleteReport(reportId: string): Promise<void> {
    await apiClient.delete(`/reports/${reportId}`)
  },

  /**
   * Download report file
   */
  async downloadReport(reportId: string): Promise<Blob> {
    const response = await apiClient.get(`/reports/${reportId}/download`, {
      responseType: 'blob',
    })
    return response.data
  },
}
