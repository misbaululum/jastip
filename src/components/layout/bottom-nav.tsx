"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/cn"
import { useAppStore } from "@/store/use-app-store"
import {
  Home,
  Search,
  MessageCircle,
  ClipboardList,
  User,
} from "lucide-react"

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/explore", label: "Jelajahi", icon: Search },
  { href: "/chat", label: "Chat", icon: MessageCircle, badge: true },
  { href: "/orders", label: "Pesanan", icon: ClipboardList, badge: true },
  { href: "/profile", label: "Profil", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()
  const { unreadCount } = useAppStore()

  // Hide on auth pages
  if (pathname?.startsWith("/login") || pathname?.startsWith("/register")) {
    return null
  }

  return (
    <nav className="bottom-nav safe-bottom">
      <div className="mx-auto flex max-w-lg items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-0.5 px-3 py-1 transition-colors",
                isActive
                  ? "text-emerald-600"
                  : "text-gray-400 hover:text-gray-600"
              )}
            >
              <div className="relative">
                <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 1.5} />
                {/* Badge for unread count */}
                {item.badge && unreadCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}