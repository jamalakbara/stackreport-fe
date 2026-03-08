'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { reportService, GenerateReportRequest, Report } from '@/lib/api/report-service'
import { toast } from 'sonner'

// Query keys
export const reportKeys = {
  all: ['reports'] as const,
  list: () => [...reportKeys.all, 'list'] as const,
  detail: (id: string) => [...reportKeys.all, 'detail', id] as const,
  status: (id: string) => [...reportKeys.all, 'status', id] as const,
}

/**
 * Hook to list all reports
 */
export function useReports(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: [...reportKeys.list(), params],
    queryFn: () => reportService.listReports(params),
    staleTime: 30 * 1000, // 30 seconds
  })
}

/**
 * Hook to get a single report
 */
export function useReport(reportId: string) {
  return useQuery({
    queryKey: reportKeys.detail(reportId),
    queryFn: () => reportService.getReport(reportId),
    enabled: !!reportId,
  })
}

/**
 * Hook to poll report status
 */
export function useReportStatus(reportId: string, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: reportKeys.status(reportId),
    queryFn: () => reportService.getReportStatus(reportId),
    enabled: options?.enabled !== false && !!reportId,
    refetchInterval: (query) => {
      // Poll every 3 seconds while generating
      const data = query.state.data
      if (data?.status === 'generating') {
        return 3000
      }
      if (data?.status === 'pending') {
        return 5000
      }
      return false
    },
  })
}

/**
 * Hook to generate a new report
 */
export function useGenerateReport() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: GenerateReportRequest) => reportService.generateReport(data),
    onSuccess: (report) => {
      queryClient.invalidateQueries({ queryKey: reportKeys.list() })
      toast.success('Report generation started')
      return report
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to generate report'
      toast.error(message)
    },
  })
}

/**
 * Hook to delete a report
 */
export function useDeleteReport() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (reportId: string) => reportService.deleteReport(reportId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: reportKeys.list() })
      toast.success('Report deleted')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to delete report'
      toast.error(message)
    },
  })
}

/**
 * Hook to download a report
 */
export function useDownloadReport() {
  return useMutation({
    mutationFn: async ({ reportId, fileName }: { reportId: string; fileName: string }) => {
      const blob = await reportService.downloadReport(reportId)

      // Create download link
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to download report'
      toast.error(message)
    },
  })
}
