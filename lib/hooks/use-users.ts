'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { userService, CreateUserRequest, UpdateUserRequest } from '@/lib/api/user-service'
import { toast } from 'sonner'

// Query keys
export const userKeys = {
  all: ['users'] as const,
  list: () => [...userKeys.all, 'list'] as const,
  detail: (id: string) => [...userKeys.all, 'detail', id] as const,
}

/**
 * Hook to list all users
 */
export function useUsers() {
  return useQuery({
    queryKey: userKeys.list(),
    queryFn: () => userService.listUsers(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

/**
 * Hook to get a single user
 */
export function useUser(userId: string) {
  return useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: () => userService.getUser(userId),
    enabled: !!userId,
  })
}

/**
 * Hook to create/invite a user
 */
export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateUserRequest) => userService.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.list() })
      toast.success('User invited successfully')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to create user'
      toast.error(message)
    },
  })
}

/**
 * Hook to update a user
 */
export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, data }: { userId: string; data: UpdateUserRequest }) =>
      userService.updateUser(userId, data),
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: userKeys.list() })
      queryClient.invalidateQueries({ queryKey: userKeys.detail(userId) })
      toast.success('User updated successfully')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to update user'
      toast.error(message)
    },
  })
}

/**
 * Hook to delete a user
 */
export function useDeleteUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (userId: string) => userService.deleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.list() })
      toast.success('User deleted successfully')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to delete user'
      toast.error(message)
    },
  })
}

/**
 * Hook to update current user's profile
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: { first_name?: string; last_name?: string }) =>
      userService.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] })
      toast.success('Profile updated successfully')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to update profile'
      toast.error(message)
    },
  })
}

/**
 * Hook to change password
 */
export function useChangePassword() {
  return useMutation({
    mutationFn: (data: { current_password: string; new_password: string }) =>
      userService.changePassword(data),
    onSuccess: () => {
      toast.success('Password changed successfully')
    },
    onError: (error: any) => {
      const message = error?.response?.data?.error?.message || 'Failed to change password'
      toast.error(message)
    },
  })
}
