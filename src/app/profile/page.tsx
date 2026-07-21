"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useAppStore } from "@/store/use-app-store"
import { formatCurrency } from "@/lib/utils"
import { cn } from "@/lib/cn"
import {
  User,
  Settings,
  ChevronRight,
  Shield,
  Wallet,
  MapPin,
  Globe,
  Package,
  Star,
  LogOut,
  HelpCircle,
  FileText,
  Bell,
  CreditCard,
  IdCard,
  Award,
  Truck,
  Languages,
  ChevronLeft,
} from "lucide-react"

const menuSections = [
  {
    title: "Akun Saya",
    items: [
      { icon: User, label: "Informasi Pribadi", href: "/profile/edit" },
      { icon: Shield, label: "Keamanan & KYC", href: "/profile/kyc", badge: "Terverifikasi" },
      { icon: Wallet, label: "Dompet & Transaksi", href: "/profile/wallet" },
      { icon: CreditCard, label: "Pembayaran", href: "/profile/payment" },
    ],
  },
  {
    title: "Jastip",
    items: [
      { icon: Package, label: "Katalog Saya", href: "/profile/catalogs" },
      { icon: MapPin, label: "Trip & Lokasi", href: "/profile/trips" },
      { icon: Award, label: "Ulasan & Rating", href: "/profile/reviews" },
    ],
  },
  {
    title: "International",
    items: [
                  { icon: IdCard, label: "Verifikasi Paspor", href: "/profile/passport", badge: "Belum" },
      { icon: Globe, label: "Pengaturan Internasional", href: "/profile/international" },
      { icon: Languages, label: "Multi Mata Uang", href: "/profile/currency" },
    ],
  },
  {
    title: "Lainnya",
    items: [
      { icon: Bell, label: "Notifikasi", href: "/profile/notifications" },
      { icon: HelpCircle, label: "Bantuan", href: "/profile/help" },
      { icon: FileText, label: "Syarat & Ketentuan", href: "/terms" },
    ],
  },
]

export default function ProfilePage() {
  const { user } = useAppStore()

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <User className="h-16 w-16 text-gray-300 mb-4" />
        <h2 className="text-lg font-semibold">Login untuk melanjutkan</h2>
        <Link
          href="/login"
          className="mt-4 rounded-xl bg-emerald-500 px-8 py-3 font-semibold text-white"
        >
          Login
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header with Cover */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 px-4 pb-20 pt-4 text-white">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold">Profil</h1>
          <button className="rounded-full bg-white/20 p-2">
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="mx-4 -mt-14 rounded-2xl bg-white p-5 shadow-lg">
        <div className="flex items-center gap-4">
          <Image
            src={user.avatarUrl || "/placeholder.svg"}
            alt={user.name}
            width={64}
            height={64}
            className="rounded-full border-4 border-white shadow-md"
          />
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-gray-900">{user.name}</h2>
            <p className="text-xs text-gray-500">@{user.username}</p>
            <div className="mt-1 flex items-center gap-2">
              {user.isKycVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
                  <Shield className="h-3 w-3" />
                  KYC Terverifikasi
                </span>
              )}
              <span className="text-[10px] text-gray-400">
                Bergabung sejak 2024
              </span>
            </div>
          </div>
          <Link
            href="/profile/edit"
            className="rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium"
          >
            Edit
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-t pt-4">
          {[
            { label: "Pesanan", value: "12", icon: Package },
            { label: "Rating", value: "4.8", icon: Star },
            { label: "Wallet", value: formatCurrency(250000), icon: Wallet },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="flex justify-center">
                <stat.icon className="h-4 w-4 text-emerald-500" />
              </div>
              <p className="mt-1 text-sm font-bold text-gray-900">
                {stat.value}
              </p>
              <p className="text-[10px] text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="mt-6 space-y-4 px-4">
        {menuSections.map((section) => (
          <div key={section.title}>
            <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
              {section.title}
            </h3>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              {section.items.map((item, idx) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-gray-50",
                      idx < section.items.length - 1 && "border-b border-gray-50"
                    )}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100">
                      <Icon className="h-4 w-4 text-gray-600" />
                    </div>
                    <span className="flex-1 text-sm font-medium text-gray-700">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-medium",
                          item.badge === "Terverifikasi"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-amber-50 text-amber-600"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="h-4 w-4 text-gray-300" />
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Logout */}
      <div className="mt-6 px-4">
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white px-4 py-3.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50">
          <LogOut className="h-4 w-4" />
          Keluar
        </button>
      </div>
    </div>
  )
}