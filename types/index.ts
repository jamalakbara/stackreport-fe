// User types
export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  role: 'admin' | 'manager' | 'viewer'
  tenant_id: string
  created_at: string
  updated_at: string
}

export interface Tenant {
  id: string
  company_name: string
  slug: string
  subscription_plan: 'starter' | 'professional' | 'enterprise'
  max_accounts: number
  max_users: number
  created_at: string
  updated_at: string
}

// Auth types
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  company_name: string
  first_name: string
  last_name: string
}

export interface AuthResponse {
  token: string
  refresh_token: string
  user: User
  tenant: Tenant
}

// Ad Account types
export interface AdAccount {
  id: string
  tenant_id: string
  platform: 'meta' | 'tiktok'
  account_id: string
  account_name: string
  status: 'active' | 'inactive' | 'deleted'
  last_synced_at: string | null
  last_sync_status: 'pending' | 'success' | 'failed'
  last_sync_error: string | null
  created_at: string
  updated_at: string
}

// Campaign types
export interface Campaign {
  id: string
  ad_account_id: string
  tenant_id: string
  platform: 'meta' | 'tiktok'
  campaign_id: string
  campaign_name: string
  status: string
  objective: string
  daily_budget: number | null
  lifetime_budget: number | null
  created_at: string
  updated_at: string
}

// Metrics types
export interface CampaignMetrics {
  id: string
  campaign_id: string
  platform: string
  campaign_name: string
  status: string
  metrics: {
    impressions: number
    clicks: number
    spend: number
    conversions: number
    conversion_value: number
    roas: number
    cpc: number
    cpm: number
  }
  date_range: {
    start: string
    end: string
  }
}

export interface DashboardSummary {
  summary: {
    total_spend: number
    total_impressions: number
    total_clicks: number
    total_conversions: number
    avg_roas: number
    campaigns_active: number
    accounts_connected: number
  }
  by_platform: {
    meta: PlatformMetrics
    tiktok: PlatformMetrics
  }
  trends: {
    daily: DailyTrend[]
  }
}

export interface PlatformMetrics {
  spend: number
  impressions: number
  clicks: number
  conversions: number
  roas: number
}

export interface DailyTrend {
  date: string
  impressions: number
  clicks: number
  spend: number
  conversions: number
}

// Creative types
export interface Creative {
  id: string
  campaign_id: string
  platform: 'meta' | 'tiktok'
  creative_id: string
  name: string
  type: 'image' | 'video' | 'carousel'
  thumbnail_url: string | null
  preview_url: string | null
  status: 'active' | 'paused' | 'archived'
  metrics: {
    impressions: number
    clicks: number
    spend: number
    conversions: number
    ctr: number
    cpc: number
  }
  created_at: string
  updated_at: string
}

// API Response types
export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}

export interface ApiError {
  success: false
  error: {
    code: string
    message: string
    details?: Record<string, unknown>
  }
  timestamp: string
  request_id: string
}
