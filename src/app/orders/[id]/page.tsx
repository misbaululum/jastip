"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { ArrowLeft, Shield, CheckCircle2, Clock, CreditCard, Package, Truck, ChevronRight } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { cn } from "@/lib/cn"

const MOCK_ORDERS: Record<string, any> = {
  "ord-1": {
    orderNumber: "JST-MTQ3-8K2F",
    productName: "Keripik Pisang Lampung Manis",
    productImage: "https://api.dicebear.com/7.x/icons/svg?seed=keripik",
    variant: "Sedang (250gr)",
    totalPrice: 110000,
    status: "DP_PAID",
    dpAmount: 55000,
    finalAmount: 55000,
    dpPaidAt: "2024-07-20T10:30:00Z",
    jastipperName: "Jastip Bandar Lampung",
    jastipperAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=bandarlampung",
    timeline: [
      { label: "DP Dibayar", date: "2024-07-20", completed: true },
      { label: "Barang Dibeli", date: null, completed: false },
      { label: "Dikirim", date: null, completed: false },
      { label: "Selesai", date: null, completed: false },
    ],
  },
}

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const order = MOCK_ORDERS[id as string] || MOCK_ORDERS["ord-1"]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/orders" className="rounded-full p-1 hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-sm font-semibold">Detail Pesanan</h1>
            <p className="text-[10px] text-gray-400">#{order.orderNumber}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Status Card */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
              <CreditCard className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">DP Dibayar</p>
              <p className="text-xs text-gray-400">Menunggu jastipper membelikan barang</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            {order.timeline.map((step: any, idx: number) => (
              <div key={idx} className="flex items-center">
                <div className={cn("h-2 w-2 rounded-full", step.completed ? "bg-emerald-500" : "bg-gray-200")} />
                {idx < order.timeline.length - 1 && <div className={cn("h-0.5 w-12", step.completed ? "bg-emerald-500" : "bg-gray-200")} />}
              </div>
            ))}
          </div>
        </div>

        {/* Escrow Info */}
        <div className="rounded-2xl bg-emerald-50 p-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-600" />
            <span className="font-semibold text-emerald-700">Sistem Escrow Aktif</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-lg bg-white p-2">
              <p className="text-[10px] text-gray-400">DP (50%)</p>
              <p className="font-bold text-emerald-600">{formatCurrency(order.dpAmount)}</p>
            </div>
            <div className="rounded-lg bg-white p-2">
              <p className="text-[10px] text-gray-400">Sisa Pelunasan</p>
              <p className="font-bold text-gray-900">{formatCurrency(order.finalAmount)}</p>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900">Produk</h3>
          <div className="mt-3 flex gap-3">
            <Image src={order.productImage} alt={order.productName} width={64} height={64} className="rounded-xl" />
            <div>
              <p className="font-medium text-gray-900">{order.productName}</p>
              {order.variant && <p className="text-xs text-gray-400">{order.variant}</p>}
              <p className="mt-1 font-bold text-emerald-600">{formatCurrency(order.totalPrice)}</p>
            </div>
          </div>
        </div>

        {/* Jastipper Info */}
        <Link href="/shop/jp-1" className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Image src={order.jastipperAvatar} alt={order.jastipperName} width={40} height={40} className="rounded-full" />
            <div>
              <p className="text-sm font-medium">{order.jastipperName}</p>
              <p className="text-xs text-gray-400">Jastipper</p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-300" />
        </Link>

        {/* Actions */}
        <div className="flex gap-3">
          <Link href={`/chat/chat-1`} className="flex-1 rounded-xl bg-emerald-500 py-3 text-center text-sm font-semibold text-white">Chat Jastipper</Link>
          <button className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600">Lacak Pesanan</button>
        </div>
      </div>
    </div>
  )
}