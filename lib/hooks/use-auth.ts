'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authService } from '@/lib/api/auth-service'
import { useAuthStore } from '@/lib/stores/auth-store'
import { LoginRequest, RegisterRequest } from '@/types'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

// Query keys
export const authKeys = {
  all: ['auth'] as const,
  me: () => [...authKeys.all, 'me'] as const,
}

/**
 * Hook to get current authenticated user
 */
export function useCurrentUser() {
  const { isAuthenticated } = useAuthStore()

  return useQuery({
    queryKey: authKeys.me(),
    queryFn: () => authService.getCurrentUser(),
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

/**
 * Hook for user login
 */
export function useLogin() {
  const { setAuth } = useAuthStore()
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      setAuth(response.user, response.tenant, response.token, response.refresh_token)
      queryClient.invalidateQueries({ queryKey: authKeys.all })
      toast.success('Welcome back!')
      router.push('/dashboard')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Login failed'
      toast.error(message)
    },
  })
}

/**
 * Hook for user registration
 */
export function useRegister() {
  const { setAuth } = useAuthStore()
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (response) => {
      setAuth(response.user, response.tenant, response.token, response.refresh_token)
      queryClient.invalidateQueries({ queryKey: authKeys.all })
      toast.success('Account created successfully!')
      router.push('/dashboard')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Registration failed'
      toast.error(message)
    },
  })
}

/**
 * Hook for user logout
 */
export function useLogout() {
  const { logout } = useAuthStore()
  const queryClient = useQueryClient()
  const router = useRouter()

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      logout()
      queryClient.clear()
      toast.success('Logged out successfully')
      router.push('/login')
    },
    onError: () => {
      // Still logout locally even if API call fails
      logout()
      queryClient.clear()
      router.push('/login')
    },
  })
}
