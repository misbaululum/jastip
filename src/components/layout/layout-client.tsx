"use client"

import { useEffect } from "react"
import { BottomNav } from "./bottom-nav"
import { useAppStore } from "@/store/use-app-store"
import { MOCK_USER } from "@/lib/mock-data"

export function LayoutClient({ children }: { children: React.ReactNode }) {
  const { setUser, setIsLoading } = useAppStore()

  useEffect(() => {
    // Simulate auth load - replace with actual auth in production
    const timer = setTimeout(() => {
      setUser(MOCK_USER)
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [setUser, setIsLoading])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main content with bottom nav padding */}
      <main className="app-container-full pb-20">{children}</main>
      <BottomNav />
    </div>
  )
}