'use client'

import { useAuthStore } from "@/lib/stores/auth-store"
import { useRouter } from "next/navigation"
import { useEffect, ReactNode } from "react"

interface GuestRouteProps {
  children: ReactNode
}

/**
 * Guest route wrapper that redirects authenticated users to dashboard
 */
export function GuestRoute({ children }: GuestRouteProps) {
  const { isAuthenticated, isLoading } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isLoading, isAuthenticated, router])

  // Don't render children if authenticated (will redirect)
  if (!isLoading && isAuthenticated) {
    return null
  }

  return <>{children}</>
}
