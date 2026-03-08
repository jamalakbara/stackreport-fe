'use client'

import { ProtectedRoute } from "@/components/auth"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"
import { useUIStore } from "@/lib/stores/ui-store"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { sidebarOpen } = useUIStore()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main Content Area */}
        <div
          className={cn(
            "transition-all duration-300",
            sidebarOpen ? "lg:ml-64" : "lg:ml-16"
          )}
        >
          <Header />
          <main className="p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
