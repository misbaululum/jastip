"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { formatCurrency, formatDate } from "@/lib/utils"
import { cn } from "@/lib/cn"
import {
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  CreditCard,
  Shield,
  ChevronRight,
  AlertCircle,
} from "lucide-react"

const AVATAR = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`
const PROD_ICON = (seed: string) => `https://api.dicebear.com/7.x/icons/svg?seed=${seed}`

// Mock orders data for demo
const MOCK_ORDERS = [
  {
    id: "ord-1",
    orderNumber: "JST-MTQ3-8K2F",
    productName: "Brownies Kartika Sari Klasik",
    productImage: PROD_ICON("brownies"),
    variant: "Sedang (25x25cm)",
    totalPrice: 110000,
    status: "DP_PAID" as const,
    dpAmount: 55000,
    finalAmount: 55000,
    dpPaidAt: "2024-07-20T10:30:00Z",
    jastipperName: "Jastip Jakarta-Bandung",
    jastipperAvatar: AVATAR("bandung"),
    timeline: [
      { label: "DP Dibayar", date: "2024-07-20T10:30:00Z", completed: true },
      { label: "Barang Dibeli", date: null, completed: false },
      { label: "Dikirim", date: null, completed: false },
      { label: "Selesai", date: null, completed: false },
    ],
  },
  {
    id: "ord-2",
    orderNumber: "JST-NWP2-9L1M",
    productName: "Tas Kulit Premium Pria - Hitam",
    productImage: PROD_ICON("tas"),
    totalPrice: 450000,
    status: "AWAITING_DP" as const,
    dpAmount: 225000,
    finalAmount: 225000,
    jastipperName: "Jastip Pasar Baru",
    jastipperAvatar: AVATAR("pasar baru"),
    timeline: [
      { label: "Pesanan Dibuat", date: "2024-07-21T08:00:00Z", completed: true },
      { label: "Tunggu DP", date: null, completed: false },
    ],
  },
  {
    id: "ord-3",
    orderNumber: "JST-XK9M-4R7T",
    productName: "Sneakers Original Import - Size 42",
    productImage: PROD_ICON("sneakers"),
    totalPrice: 370000,
    status: "COMPLETED" as const,
    dpAmount: 185000,
    finalAmount: 185000,
    dpPaidAt: "2024-07-15T09:00:00Z",
    finalPaidAt: "2024-07-18T14:00:00Z",
    trackingNumber: "JNE0012345678",
    jastipperName: "Jastip Pasar Baru",
    jastipperAvatar: AVATAR("pasar baru"),
    timeline: [
      { label: "DP Dibayar", date: "2024-07-15T09:00:00Z", completed: true },
      { label: "Barang Dibeli", date: "2024-07-16T10:00:00Z", completed: true },
      { label: "Dikirim", date: "2024-07-17T08:00:00Z", completed: true },
      { label: "Selesai", date: "2024-07-18T14:00:00Z", completed: true },
    ],
  },
]

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  AWAITING_DP: {
    label: "Menunggu DP",
    color: "text-amber-600 bg-amber-50",
    icon: Clock,
  },
  DP_PAID: {
    label: "DP Dibayar",
    color: "text-blue-600 bg-blue-50",
    icon: CreditCard,
  },
  PROCESSING: {
    label: "Diproses",
    color: "text-purple-600 bg-purple-50",
    icon: Package,
  },
  SHIPPED: {
    label: "Dikirim",
    color: "text-cyan-600 bg-cyan-50",
    icon: Truck,
  },
  COMPLETED: {
    label: "Selesai",
    color: "text-emerald-600 bg-emerald-50",
    icon: CheckCircle2,
  },
  CANCELLED: {
    label: "Dibatalkan",
    color: "text-red-600 bg-red-50",
    icon: XCircle,
  },
}

export default function OrdersPage() {
  const [filter, setFilter] = useState<string>("all")

  const filteredOrders =
    filter === "all"
      ? MOCK_ORDERS
      : MOCK_ORDERS.filter((o) => o.status === filter)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white">
        <div className="px-4 py-3">
          <h1 className="text-lg font-bold">Pesanan Saya</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto px-4 pb-3">
          {[
            { value: "all", label: "Semua" },
            { value: "AWAITING_DP", label: "Menunggu DP" },
            { value: "DP_PAID", label: "Diproses" },
            { value: "COMPLETED", label: "Selesai" },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all",
                filter === f.value
                  ? "bg-emerald-500 text-white"
                  : "bg-gray-100 text-gray-600"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-3">
        {filteredOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Package className="mb-3 h-12 w-12" />
            <p className="text-sm font-medium">Belum ada pesanan</p>
            <p className="mt-1 text-xs">Mulai jastip sekarang!</p>
          </div>
        )}

        {filteredOrders.map((order) => {
          const config = statusConfig[order.status] || statusConfig.AWAITING_DP
          const StatusIcon = config.icon

          return (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="card-jastip block overflow-hidden"
            >
              {/* Order Header */}
              <div className="border-b bg-gray-50 px-4 py-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-400">
                    #{order.orderNumber}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                      config.color
                    )}
                  >
                    <StatusIcon className="h-3 w-3" />
                    {config.label}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex gap-3">
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={order.productImage}
                      alt={order.productName}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-gray-900">
                      {order.productName}
                    </h4>
                    {order.variant && (
                      <p className="mt-0.5 text-xs text-gray-400">
                        {order.variant}
                      </p>
                    )}
                    <p className="mt-1 font-bold text-emerald-600">
                      {formatCurrency(order.totalPrice)}
                    </p>
                  </div>
                </div>

                {/* Jastipper Info */}
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-gray-50 p-2">
                  <Image
                    src={order.jastipperAvatar}
                    alt={order.jastipperName}
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                  <span className="text-xs text-gray-600">
                    {order.jastipperName}
                  </span>
                  <ChevronRight className="ml-auto h-3 w-3 text-gray-300" />
                </div>

                {/* Escrow Info */}
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 p-3">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <div className="flex-1 text-xs text-emerald-700">
                    <p className="font-medium">Sistem Escrow Aktif</p>
                    <p className="mt-0.5 text-emerald-600">
                      DP: {formatCurrency(order.dpAmount)} | Sisa:{" "}
                      {formatCurrency(order.finalAmount)}
                    </p>
                  </div>
                </div>

                {/* Timeline */}
                <div className="mt-3">
                  <div className="flex items-center gap-2">
                    {order.timeline.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1"
                      >
                        <div
                          className={cn(
                            "h-2 w-2 rounded-full",
                            step.completed
                              ? "bg-emerald-500"
                              : "bg-gray-200"
                          )}
                        />
                        {idx < order.timeline.length - 1 && (
                          <div
                            className={cn(
                              "h-0.5 w-8",
                              step.completed
                                ? "bg-emerald-500"
                                : "bg-gray-200"
                            )}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-1 flex justify-between text-[9px] text-gray-400">
                    {order.timeline.map((step, idx) => (
                      <span key={idx}>{step.label}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}