'use client'

import { useAuthStore } from "@/lib/stores/auth-store"
import { useRouter } from "next/navigation"
import { useEffect, ReactNode } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface ProtectedRouteProps {
  children: ReactNode
  requiredRole?: 'admin' | 'manager' | 'viewer'
}

/**
 * Protected route wrapper that redirects unauthenticated users to login
 */
export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isLoading, isAuthenticated, router])

  // Check role-based access
  useEffect(() => {
    if (!isLoading && isAuthenticated && requiredRole && user) {
      const roleHierarchy: Record<string, number> = {
        viewer: 1,
        manager: 2,
        admin: 3,
      }

      const userRoleLevel = roleHierarchy[user.role] || 0
      const requiredRoleLevel = roleHierarchy[requiredRole] || 0

      if (userRoleLevel < requiredRoleLevel) {
        router.push('/dashboard')
      }
    }
  }, [isLoading, isAuthenticated, user, requiredRole, router])

  // Show loading skeleton while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen p-8">
        <div className="space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
          <div className="grid gap-4 md:grid-cols-4 mt-8">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
          <Skeleton className="h-64 mt-8" />
        </div>
      </div>
    )
  }

  // Don't render children if not authenticated
  if (!isAuthenticated) {
    return null
  }

  // Don't render if role check fails
  if (requiredRole && user) {
    const roleHierarchy: Record<string, number> = {
      viewer: 1,
      manager: 2,
      admin: 3,
    }

    const userRoleLevel = roleHierarchy[user.role] || 0
    const requiredRoleLevel = roleHierarchy[requiredRole] || 0

    if (userRoleLevel < requiredRoleLevel) {
      return null
    }
  }

  return <>{children}</>
}
