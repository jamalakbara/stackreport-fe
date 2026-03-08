'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  useAccount,
  useAccountSyncStatus,
  useTriggerSync
} from "@/lib/hooks/use-accounts"
import {
  ArrowLeft,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Loader2
} from "lucide-react"
import Link from "next/link"
import { use } from "react"
import { formatDistanceToNow, format } from "date-fns"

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

function getStatusBadge(status: string) {
  const colors: Record<string, string> = {
    active: 'bg-green-500/10 text-green-500 border-green-500/20',
    inactive: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    deleted: 'bg-red-500/10 text-red-500 border-red-500/20',
  }

  return (
    <Badge variant="outline" className={colors[status] || colors.inactive}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

function getSyncStatusIcon(status: string) {
  switch (status) {
    case 'success':
      return <CheckCircle className="h-5 w-5 text-green-500" />
    case 'failed':
      return <XCircle className="h-5 w-5 text-red-500" />
    case 'syncing':
      return <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />
    default:
      return <Clock className="h-5 w-5 text-yellow-500" />
  }
}

export default function AccountDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { data: account, isLoading } = useAccount(id)
  const { data: syncStatus } = useAccountSyncStatus(id)
  const { mutate: triggerSync, isPending: isSyncing } = useTriggerSync()

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 bg-muted animate-pulse rounded w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-6 h-48 bg-muted animate-pulse" />
          </Card>
          <Card>
            <CardContent className="pt-6 h-48 bg-muted animate-pulse" />
          </Card>
        </div>
      </div>
    )
  }

  if (!account) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Account not found</p>
        <Button asChild className="mt-4">
          <Link href="/accounts">Back to Accounts</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/accounts">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold">{account.account_name}</h1>
            {getPlatformBadge(account.platform)}
            {getStatusBadge(account.status)}
          </div>
          <p className="text-muted-foreground text-sm">Account ID: {account.account_id}</p>
        </div>
        <Button
          onClick={() => triggerSync(account.id)}
          disabled={isSyncing}
        >
          {isSyncing ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4 mr-2" />
          )}
          Sync Now
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Account Info */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Platform</span>
              <span className="font-medium capitalize">{account.platform}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Account Name</span>
              <span className="font-medium">{account.account_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">External ID</span>
              <span className="font-medium font-mono text-sm">{account.account_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              {getStatusBadge(account.status)}
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Connected</span>
              <span className="font-medium">
                {format(new Date(account.created_at), 'MMM d, yyyy')}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Sync Status */}
        <Card>
          <CardHeader>
            <CardTitle>Sync Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted">
              {getSyncStatusIcon(account.last_sync_status)}
              <div>
                <p className="font-medium capitalize">{account.last_sync_status}</p>
                {account.last_synced_at && (
                  <p className="text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(account.last_synced_at), { addSuffix: true })}
                  </p>
                )}
              </div>
            </div>

            {account.last_sync_error && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <div className="flex items-center gap-2 text-red-500 mb-2">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="font-medium">Last Error</span>
                </div>
                <p className="text-sm text-red-400">{account.last_sync_error}</p>
              </div>
            )}

            {syncStatus && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sync Status</span>
                  <span className="font-medium capitalize">{syncStatus.status}</span>
                </div>
                {syncStatus.progress !== undefined && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{syncStatus.progress}%</span>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
