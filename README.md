# StackReport Frontend

A modern marketing metrics dashboard built with Next.js 16, React 19, shadcn/ui, and Tailwind CSS 4.

## 🚀 Features

- **Multi-Platform Analytics** - Unified view of Meta and TikTok ad campaigns
- **Real-Time Dashboard** - KPIs, charts, and performance metrics
- **Campaign Management** - View, filter, and analyze campaign performance
- **Account Connections** - OAuth integration for Meta and TikTok
- **Creative Gallery** - Preview ad creatives with performance metrics
- **Report Generation** - Export reports in PDF/CSV formats
- **Team Management** - Role-based access control (Admin/Manager/Viewer)
- **Responsive Design** - Mobile-first approach with adaptive layouts

## 📦 Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 | React framework with App Router |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS 4 | Utility-first styling |
| shadcn/ui | Component library |
| TanStack Query | Server state management |
| Zustand | Client state management |
| Recharts | Data visualization |
| Axios | HTTP client |
| React Hook Form + Zod | Form handling & validation |

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm/yarn/pnpm
- Backend API running at `http://localhost:8080`

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
```

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (dashboard)/       # Dashboard pages
│   │   ├── dashboard/     # Main dashboard
│   │   ├── campaigns/     # Campaigns list & detail
│   │   ├── accounts/      # Ad accounts management
│   │   ├── creatives/     # Creative gallery
│   │   ├── reports/       # Report generation
│   │   └── settings/      # User settings
│   ├── layout.tsx         # Root layout with providers
│   ├── error.tsx          # Global error boundary
│   └── not-found.tsx      # 404 page
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── dashboard/         # Dashboard components
│   └── providers/         # Context providers
├── lib/
│   ├── api/               # API service modules
│   ├── hooks/             # Custom React hooks
│   ├── stores/            # Zustand stores
│   └── utils.ts           # Utility functions
└── types/                 # TypeScript type definitions
```

## 🎨 Component Library

### shadcn/ui Components

All UI components are built with [shadcn/ui](https://ui.shadcn.com/) for accessibility and customization:

- `Button`, `Input`, `Label` - Form elements
- `Card` - Content containers
- `Table` - Data display
- `Dialog`, `AlertDialog`, `Sheet` - Overlays
- `Tabs` - Navigation
- `Select`, `DropdownMenu` - Selection
- `Badge`, `Avatar` - Status indicators
- `Skeleton` - Loading states
- `Toast` (Sonner) - Notifications

### Custom Components

| Component | Location | Description |
|-----------|----------|-------------|
| KPICard | `components/dashboard/` | Metric display cards |
| PerformanceChart | `components/dashboard/` | Line/area charts |
| PlatformComparison | `components/dashboard/` | Platform comparison charts |
| DateRangePicker | `components/ui/` | Date selection |
| GlobalFilters | `components/dashboard/` | Platform & date filters |

## 🔄 State Management

### Zustand Stores

```typescript
// Auth Store - User authentication
useAuthStore: { user, token, login, logout }

// UI Store - UI state
useUIStore: { sidebarOpen, theme, toggleSidebar }

// Filter Store - Dashboard filters
useFilterStore: { dateRange, platform, selectedAccountId }
```

### TanStack Query Hooks

```typescript
// Metrics
useDashboardSummary()
useCampaigns()
useCampaignDetails(id)

// Accounts
useAccounts()
useAccount(id)
useOAuthUrl()

// Users
useUsers()
useProfile()
useChangePassword()

// Creatives
useCreatives()

// Reports
useReports()
useGenerateReport()
```

## 🔐 Authentication

- JWT-based authentication with refresh tokens
- Automatic token refresh on 401 responses
- Protected routes with `AuthGuard` component
- Role-based access control (RBAC)

### User Roles

| Role | Permissions |
|------|-------------|
| Admin | Full access, team management |
| Manager | View + edit campaigns, accounts |
| Viewer | Read-only access |

## 📱 Responsive Design

- Mobile-first approach
- Collapsible sidebar on mobile
- Responsive data tables
- Touch-friendly interactions
- Optimized charts for small screens

## 🧪 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint check
npm run typecheck # TypeScript check
```

## 📝 License

MIT
