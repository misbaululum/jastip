"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Star, MapPin, Check, Truck, ShoppingBag, ChevronRight, Shield, Award } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { JastipperProfileData, CatalogData, ProductData } from "@/types"

interface Props {
  jastipper: JastipperProfileData
  catalogs: CatalogData[]
  products: ProductData[]
}

export function ShopClient({ jastipper, catalogs, products }: Props) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/explore" className="rounded-full p-1 hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="font-semibold">{jastipper.displayName}</h1>
        </div>
      </div>

      {/* Profile Banner */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 p-6 text-white">
        <div className="flex items-center gap-4">
          <Image src={jastipper.storeLogo || "/placeholder.svg"} alt={jastipper.displayName} width={64} height={64} className="rounded-full border-2 border-white" />
          <div>
            <h2 className="text-lg font-bold">{jastipper.storeName}</h2>
            <div className="mt-1 flex items-center gap-2 text-sm text-emerald-100">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              {jastipper.rating} ({jastipper.reviewCount} ulasan)
            </div>
            <div className="mt-1 flex items-center gap-1 text-xs text-emerald-100">
              <MapPin className="h-3 w-3" />
              {jastipper.baseCity}
              {jastipper.isOnline && <span className="ml-2 rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] text-white">Online</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-4 -mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-white p-4 shadow-md">
        {[
          { label: "Pesanan", value: jastipper.totalOrders.toString() },
          { label: "Selesai", value: jastipper.totalCompleted.toString() },
          { label: "Rating", value: jastipper.rating.toString() },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-bold text-gray-900">{s.value}</p>
            <p className="text-[10px] text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-4 px-4">
        {/* Bio */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-gray-600">{jastipper.bio}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {jastipper.shippingPartners.map((p) => (
              <span key={p} className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                <Truck className="h-3 w-3" /> {p}
              </span>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="rounded-2xl bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-semibold">Sistem Escrow Aktif</span>
          </div>
          <p className="mt-1 text-xs text-emerald-600">
            Fee jastip {jastipper.jastipFee}% • Min order {formatCurrency(jastipper.minimumOrder)}
          </p>
        </div>

        {/* Katalog */}
        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-900">Katalog Tersedia</h3>
          <div className="space-y-2">
            {catalogs.length > 0 ? catalogs.map((c) => (
              <Link key={c.id} href={`/catalog/${c.slug}`} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-5 w-5 text-emerald-500" />
                  <div>
                    <p className="text-sm font-medium">{c.title}</p>
                    <p className="text-[10px] text-gray-400">{c.products?.length || 0} produk</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-300" />
              </Link>
            )) : (
              <p className="text-sm text-gray-400">Belum ada katalog</p>
            )}
          </div>
        </div>

        {/* Destinations */}
        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-900">Tujuan Pengiriman</h3>
          <div className="flex flex-wrap gap-2">
            {jastipper.availableDestinations.map((d) => (
              <span key={d} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}