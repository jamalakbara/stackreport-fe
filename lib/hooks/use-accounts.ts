'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { accountService, AccountSyncStatus } from '@/lib/api/account-service'
import { AdAccount } from '@/types'
import { toast } from 'sonner'

// Query keys
export const accountKeys = {
  all: ['accounts'] as const,
  list: () => [...accountKeys.all, 'list'] as const,
  detail: (id: string) => [...accountKeys.all, 'detail', id] as const,
  syncStatus: (id: string) => [...accountKeys.all, 'sync', id] as const,
}

/**
 * Hook to list all ad accounts
 */
export function useAccounts() {
  return useQuery({
    queryKey: accountKeys.list(),
    queryFn: () => accountService.listAccounts(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

/**
 * Hook to get a single account
 */
export function useAccount(accountId: string) {
  return useQuery({
    queryKey: accountKeys.detail(accountId),
    queryFn: () => accountService.getAccount(accountId),
    enabled: !!accountId,
  })
}

/**
 * Hook to get account sync status
 */
export function useAccountSyncStatus(accountId: string) {
  return useQuery({
    queryKey: accountKeys.syncStatus(accountId),
    queryFn: () => accountService.getSyncStatus(accountId),
    enabled: !!accountId,
    refetchInterval: (query) => {
      // Poll every 5 seconds while syncing
      const data = query.state.data
      if (data && data.status === 'syncing') {
        return 5000
      }
      return false
    },
  })
}

/**
 * Hook to get OAuth URL for connecting account
 */
export function useConnectUrl(platform: 'meta' | 'tiktok') {
  return useQuery({
    queryKey: ['oauth', platform, 'url'],
    queryFn: () => accountService.getConnectUrl(platform),
    enabled: false, // Manual trigger
  })
}

/**
 * Hook to get OAuth URL (mutation style for button click)
 */
export function useOAuthUrl() {
  return useMutation({
    mutationFn: (platform: 'meta' | 'tiktok') => accountService.getConnectUrl(platform),
  })
}

/**
 * Hook to handle OAuth callback
 */
export function useOAuthCallback() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ platform, code }: { platform: 'meta' | 'tiktok'; code: string }) =>
      accountService.handleOAuthCallback(platform, code),
    onSuccess: (accounts) => {
      queryClient.invalidateQueries({ queryKey: accountKeys.all })
      toast.success(`${accounts.length} account(s) connected successfully!`)
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to connect account'
      toast.error(message)
    },
  })
}

/**
 * Hook to disconnect an account
 */
export function useDisconnectAccount() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (accountId: string) => accountService.disconnectAccount(accountId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: accountKeys.all })
      toast.success('Account disconnected')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to disconnect account'
      toast.error(message)
    },
  })
}

/**
 * Hook to trigger manual sync
 */
export function useTriggerSync() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (accountId: string) => accountService.triggerSync(accountId),
    onSuccess: (_, accountId) => {
      queryClient.invalidateQueries({ queryKey: accountKeys.syncStatus(accountId) })
      toast.success('Sync started')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to start sync'
      toast.error(message)
    },
  })
}
