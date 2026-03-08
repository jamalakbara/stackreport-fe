import apiClient from './client'
import { User } from '@/types'

export interface CreateUserRequest {
  email: string
  first_name: string
  last_name: string
  role: 'admin' | 'manager' | 'viewer'
  password?: string // Optional - will generate invitation if not provided
}

export interface UpdateUserRequest {
  first_name?: string
  last_name?: string
  role?: 'admin' | 'manager' | 'viewer'
}

export const userService = {
  /**
   * List all users in the tenant
   */
  async listUsers(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users')
    return response.data
  },

  /**
   * Get a single user by ID
   */
  async getUser(userId: string): Promise<User> {
    const response = await apiClient.get<User>(`/users/${userId}`)
    return response.data
  },

  /**
   * Create/invite a new user
   */
  async createUser(data: CreateUserRequest): Promise<User> {
    const response = await apiClient.post<User>('/users', data)
    return response.data
  },

  /**
   * Update user details
   */
  async updateUser(userId: string, data: UpdateUserRequest): Promise<User> {
    const response = await apiClient.patch<User>(`/users/${userId}`, data)
    return response.data
  },

  /**
   * Delete a user
   */
  async deleteUser(userId: string): Promise<void> {
    await apiClient.delete(`/users/${userId}`)
  },

  /**
   * Update current user's profile
   */
  async updateProfile(data: { first_name?: string; last_name?: string }): Promise<User> {
    const response = await apiClient.patch<User>('/users/me', data)
    return response.data
  },

  /**
   * Change current user's password
   */
  async changePassword(data: { current_password: string; new_password: string }): Promise<void> {
    await apiClient.post('/users/me/password', data)
  },
}
