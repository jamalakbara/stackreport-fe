'use client'

import { GuestRoute } from "@/components/auth"
import { ReactNode } from "react"

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <GuestRoute>{children}</GuestRoute>
}
