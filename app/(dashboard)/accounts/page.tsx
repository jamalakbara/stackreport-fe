'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useAccounts, useOAuthUrl, useDisconnectAccount, useTriggerSync } from "@/lib/hooks/use-accounts"
import { AdAccount } from "@/types"
import {
  RefreshCw,
  Link as LinkIcon,
  Unlink,
  CheckCircle2,
  XCircle,
  Clock,
  Loader2,
} from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { useState } from "react"

function getStatusBadge(status: string) {
  const config: Record<string, { color: string; icon: React.ReactNode }> = {
    'active': { color: 'bg-green-500/10 text-green-500 border-green-500/20', icon: <CheckCircle2 className="h-3 w-3" /> },
    'inactive': { color: 'bg-gray-500/10 text-gray-500 border-gray-500/20', icon: <XCircle className="h-3 w-3" /> },
    'deleted': { color: 'bg-red-500/10 text-red-500 border-red-500/20', icon: <XCircle className="h-3 w-3" /> },
  }

  const { color, icon } = config[status] || config.inactive

  return (
    <Badge variant="outline" className={`${color} flex items-center gap-1`}>
      {icon}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

function getSyncStatusBadge(status: string) {
  const config: Record<string, { color: string; icon: React.ReactNode }> = {
    'success': { color: 'bg-green-500/10 text-green-500 border-green-500/20', icon: <CheckCircle2 className="h-3 w-3" /> },
    'pending': { color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20', icon: <Clock className="h-3 w-3" /> },
    'failed': { color: 'bg-red-500/10 text-red-500 border-red-500/20', icon: <XCircle className="h-3 w-3" /> },
  }

  const { color, icon } = config[status] || config.pending

  return (
    <Badge variant="outline" className={`${color} flex items-center gap-1`}>
      {icon}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

function getPlatformLogo(platform: string) {
  if (platform === 'meta') {
    return (
      <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
        f
      </div>
    )
  }
  return (
    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xs">
      TT
    </div>
  )
}

function AccountCard({ account }: { account: AdAccount }) {
  const { mutate: triggerSync, isPending: isSyncing } = useTriggerSync()
  const { mutate: disconnect, isPending: isDisconnecting } = useDisconnectAccount()

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            {getPlatformLogo(account.platform)}
            <div>
              <h3 className="font-semibold">{account.account_name}</h3>
              <p className="text-sm text-muted-foreground">{account.account_id}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusBadge(account.status)}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span>Last sync:</span>
              {getSyncStatusBadge(account.last_sync_status)}
            </div>
            {account.last_synced_at && (
              <p className="mt-1">
                {formatDistanceToNow(new Date(account.last_synced_at), { addSuffix: true })}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => triggerSync(account.id)}
              disabled={isSyncing}
            >
              {isSyncing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              {isSyncing ? 'Syncing...' : 'Sync'}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="text-red-600">
                  <Unlink className="h-4 w-4 mr-1" />
                  Disconnect
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Disconnect Account</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to disconnect {account.account_name}? This will stop syncing data from this account.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => disconnect(account.id)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    {isDisconnecting ? 'Disconnecting...' : 'Disconnect'}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        {account.last_sync_error && (
          <div className="mt-3 p-2 bg-red-500/10 text-red-500 text-sm rounded">
            {account.last_sync_error}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ConnectAccountButton({ platform }: { platform: 'meta' | 'tiktok' }) {
  const { mutate: getOAuthUrl, isPending } = useOAuthUrl()
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = () => {
    setIsConnecting(true)
    getOAuthUrl(platform, {
      onSuccess: (data) => {
        // Redirect to OAuth URL
        window.location.href = data.url
      },
      onError: () => {
        setIsConnecting(false)
      }
    })
  }

  const platformConfig = {
    meta: {
      name: 'Meta (Facebook/Instagram)',
      color: 'bg-blue-600 hover:bg-blue-700',
      icon: 'f',
    },
    tiktok: {
      name: 'TikTok',
      color: 'bg-gradient-to-r from-pink-500 to-cyan-400 hover:from-pink-600 hover:to-cyan-500',
      icon: 'TT',
    },
  }

  const config = platformConfig[platform]

  return (
    <Button
      onClick={handleConnect}
      disabled={isPending || isConnecting}
      className={`${config.color} text-white`}
    >
      {isPending || isConnecting ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <LinkIcon className="mr-2 h-4 w-4" />
      )}
      Connect {config.name}
    </Button>
  )
}

export default function AccountsPage() {
  const { data: accounts, isLoading } = useAccounts()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Ad Accounts</h1>
          <p className="text-muted-foreground">
            Connect and manage your advertising accounts
          </p>
        </div>
      </div>

      {/* Connect New Account */}
      <Card>
        <CardHeader>
          <CardTitle>Connect New Account</CardTitle>
          <CardDescription>
            Link your advertising accounts to start tracking metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <ConnectAccountButton platform="meta" />
            <ConnectAccountButton platform="tiktok" />
          </div>
        </CardContent>
      </Card>

      {/* Connected Accounts */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Connected Accounts</h2>
        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[...Array(2)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <div className="h-24 bg-muted animate-pulse rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : accounts?.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                No accounts connected yet. Connect an account above to get started.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {accounts?.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
