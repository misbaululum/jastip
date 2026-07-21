"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useAppStore } from "@/store/use-app-store"
import {
  MOCK_JASTIPPERS,
  MOCK_CATALOGS,
  MOCK_PRODUCTS,
  MOCK_OPEN_REQUESTS,
} from "@/lib/mock-data"
import { formatCurrency, formatDate } from "@/lib/utils"
import {
  Star,
  MapPin,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Package,
  Clock,
  ChevronRight,
  Search,
  Bell,
  ShoppingBag,
  Camera,
  Link as LinkIcon,
} from "lucide-react"

export default function HomePage() {
  const { user, notifications } = useAppStore()
  const [activeTab, setActiveTab] = useState<"explore" | "requests">("explore")

  const featuredJastippers = MOCK_JASTIPPERS.slice(0, 3)
  const featuredCatalogs = MOCK_CATALOGS
  const activeRequests = MOCK_OPEN_REQUESTS.filter((r) => r.isActive)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
              <ShoppingBag className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Jastip</h1>
              <p className="text-[10px] text-gray-500">Platform Titip Aman</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-full p-2 hover:bg-gray-100">
              <Bell className="h-5 w-5 text-gray-600" />
              {notifications.length > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
              )}
            </button>
            {user?.avatarUrl && (
              <Image
                src={user.avatarUrl}
                alt={user.name}
                width={32}
                height={32}
                className="rounded-full"
              />
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-3">
          <Link
            href="/explore"
            className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-2.5 text-sm text-gray-400"
          >
            <Search className="h-4 w-4" />
            <span>Cari produk, jastipper, atau toko...</span>
          </Link>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="mx-4 overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 text-white">
        <div className="relative z-10">
          <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
            <Shield className="h-3 w-3" />
            Aman dengan Sistem Escrow
          </div>
          <h2 className="mt-3 text-xl font-bold leading-tight">
            Titip Beli Barang
            <br />
            dari Mana Aja!
          </h2>
          <p className="mt-2 text-sm text-emerald-100">
            DP 50% dulu, bayar sisanya setelah barang sampai
          </p>
          <div className="mt-4 flex gap-2">
            <Link
              href="/explore"
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-emerald-600"
            >
              Mulai Belanja
            </Link>
            <Link
              href="/register?role=JASTIPPER"
              className="rounded-full border border-white/30 px-4 py-2 text-xs font-semibold text-white"
            >
              Jadi Jastipper
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-3 px-4">
        {[
          { icon: Camera, label: "Jastip Via Foto", href: "/orders" },
          { icon: LinkIcon, label: "Link URL", href: "/explore" },
          { icon: MapPin, label: "Titip Massal", href: "/explore?tab=requests" },
          { icon: Zap, label: "Instant", href: "/catalog/oleh-oleh-bandar-lampung" },
        ].map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex flex-col items-center gap-1.5 rounded-xl bg-white p-3 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50">
              <action.icon className="h-5 w-5 text-emerald-600" />
            </div>
            <span className="text-center text-[10px] font-medium text-gray-600">
              {action.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Featured Jastippers */}
      <div className="px-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">
            Jastipper Terpercaya
          </h3>
          <Link
            href="/explore"
            className="flex items-center text-xs font-medium text-emerald-600"
          >
            Lihat Semua
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {featuredJastippers.map((jastipper) => (
            <Link
              key={jastipper.id}
              href={`/shop/${jastipper.id}`}
              className="flex-shrink-0"
            >
              <div className="card-jastip w-44 p-3">
                <div className="flex items-center gap-2">
                  <Image
                    src={jastipper.storeLogo || "/placeholder.svg"}
                    alt={jastipper.displayName}
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">
                      {jastipper.displayName}
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {jastipper.rating}
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-[10px] text-gray-400">
                  <MapPin className="h-3 w-3" />
                  {jastipper.baseCity}
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {jastipper.shippingPartners.slice(0, 2).map((p) => (
                    <span
                      key={p}
                      className="rounded-full bg-gray-100 px-2 py-0.5 text-[9px] text-gray-500"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Catalog Section */}
      <div className="px-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Katalog Populer</h3>
          <Link
            href="/explore"
            className="flex items-center text-xs font-medium text-emerald-600"
          >
            Trending
            <TrendingUp className="ml-1 h-3 w-3" />
          </Link>
        </div>
        <div className="space-y-3">
          {featuredCatalogs.map((catalog) => (
            <Link
              key={catalog.id}
              href={`/catalog/${catalog.slug}`}
              className="card-jastip block p-4"
            >
              <div className="flex items-start gap-3">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
                  {catalog.ogImageUrl && (
                    <Image
                      src={catalog.ogImageUrl}
                      alt={catalog.title}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-semibold text-gray-900">
                    {catalog.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-gray-500 line-clamp-1">
                    {catalog.description}
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <Package className="h-3 w-3" />
                      {catalog.viewCount} dilihat
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {catalog.storeLocation}
                    </span>
                  </div>
                </div>
                <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-gray-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Active Open Requests (Titip Massal) */}
      <div className="px-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">
            Permintaan Titip Aktif
          </h3>
          <Link
            href="/explore?tab=requests"
            className="flex items-center text-xs font-medium text-emerald-600"
          >
            <Users className="mr-1 h-3 w-3" />
            {activeRequests.length} Request
          </Link>
        </div>
        <div className="space-y-3">
          {activeRequests.map((request) => (
            <Link
              key={request.id}
              href={`/explore/request/${request.id}`}
              className="card-jastip block p-4"
            >
              <div className="flex items-start gap-3">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
                  {request.productImage && (
                    <Image
                      src={request.productImage}
                      alt={request.productName}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-gray-900">
                      {request.title}
                    </h4>
                    {request.isUrgent && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[9px] font-medium text-red-600">
                        Urgent
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500 line-clamp-1">
                    {request.storeName} - {request.storeLocation}
                  </p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-gray-400">
                    <span>
                      Budget: {formatCurrency(request.maxBudget || 0)}
                    </span>
                    {request.matchedJastippers > 0 && (
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {request.matchedJastippers} Jastipper
                      </span>
                    )}
                    {request.expiresAt && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDate(request.expiresAt, "relative")}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Spacing */}
      <div className="h-4" />
    </div>
  )
}