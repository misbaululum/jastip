"use client"

import { Suspense, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  MOCK_JASTIPPERS,
  MOCK_CATALOGS,
  MOCK_OPEN_REQUESTS,
} from "@/lib/mock-data"
import { formatCurrency, formatDate } from "@/lib/utils"
import {
  Star,
  MapPin,
  Users,
  Clock,
  Search,
  SlidersHorizontal,
  ArrowLeft,
} from "lucide-react"
import { cn } from "@/lib/cn"

function ExploreContent() {
  const searchParams = useSearchParams()
  const defaultTab = searchParams.get("tab") || "catalogs"
  const [activeTab, setActiveTab] = useState<"catalogs" | "requests">(
    defaultTab === "requests" ? "requests" : "catalogs"
  )
  const [searchQuery, setSearchQuery] = useState("")

  const filteredJastippers = MOCK_JASTIPPERS.filter(
    (j) =>
      j.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.storeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.baseCity.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredCatalogs = MOCK_CATALOGS.filter(
    (c) =>
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredRequests = MOCK_OPEN_REQUESTS.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.storeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.productName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link href="/" className="rounded-full p-1 hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari jastipper, katalog, atau request..."
              className="w-full rounded-xl bg-gray-100 py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="rounded-full p-2 hover:bg-gray-100">
            <SlidersHorizontal className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b px-4">
          {[
            { id: "catalogs" as const, label: "Katalog" },
            { id: "requests" as const, label: "Titip Massal" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative px-4 py-3 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "text-emerald-600"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {/* Jastippers Row */}
        {activeTab === "catalogs" && (
          <>
            <div className="mb-4">
              <h3 className="mb-3 text-sm font-semibold text-gray-900">
                Jastipper Terpercaya
              </h3>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {filteredJastippers.map((jastipper) => (
                  <Link
                    key={jastipper.id}
                    href={`/shop/${jastipper.id}`}
                    className="flex-shrink-0"
                  >
                    <div className="card-jastip w-40 p-3">
                      <Image
                        src={jastipper.storeLogo || "/placeholder.svg"}
                        alt={jastipper.displayName}
                        width={48}
                        height={48}
                        className="mx-auto rounded-full"
                      />
                      <p className="mt-2 text-center text-xs font-semibold">
                        {jastipper.displayName}
                      </p>
                      <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-gray-400">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {jastipper.rating} ({jastipper.reviewCount})
                      </div>
                      <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-gray-400">
                        <MapPin className="h-3 w-3" />
                        {jastipper.baseCity}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Katalog Populer
            </h3>
            <div className="space-y-3">
              {filteredCatalogs.map((catalog) => (
                <Link
                  key={catalog.id}
                  href={`/catalog/${catalog.slug}`}
                  className="card-jastip block p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
                      {catalog.ogImageUrl && (
                        <Image
                          src={catalog.ogImageUrl}
                          alt={catalog.title}
                          width={80}
                          height={80}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-gray-900">
                        {catalog.title}
                      </h4>
                      <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                        {catalog.description}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-[10px] text-gray-400">
                        <span>{catalog.viewCount} dilihat</span>
                        <span>•</span>
                        <MapPin className="h-3 w-3" />
                        <span>{catalog.storeLocation}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Open Requests */}
        {activeTab === "requests" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                {filteredRequests.length} permintaan aktif
              </p>
              <button className="rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white">
                + Buat Request
              </button>
            </div>
            {filteredRequests.map((request) => (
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
                    <p className="mt-0.5 text-xs text-gray-500">
                      {request.storeName} • {request.storeLocation}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-gray-400">
                      <span className="font-medium text-emerald-600">
                        Budget: {formatCurrency(request.maxBudget || 0)}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {request.deliveryCity}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {request.matchedJastippers} matched
                      </span>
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
        )}
      </div>
    </>
  )
}

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-pulse text-gray-400">Memuat...</div>
        </div>
      }>
        <ExploreContent />
      </Suspense>
    </div>
  )
}