"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { formatDate } from "@/lib/utils"
import { cn } from "@/lib/cn"
import {
  MessageCircle,
  Search,
  Camera,
  Video,
  ChevronRight,
  Circle,
  ShoppingBag,
  Shield,
} from "lucide-react"

const MOCK_CHATS = [
  {
    id: "chat-1",
    user: {
      name: "Jastip Jakarta-Bandung",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=bandung",
      isOnline: true,
    },
    lastMessage: "Siap kak, nanti saya cek ke tokonya dulu ya",
    lastMessageTime: "2024-07-21T09:30:00Z",
    unread: 2,
    orderId: "ord-1",
    orderStatus: "DP_PAID",
  },
  {
    id: "chat-2",
    user: {
      name: "Jastip Pasar Baru",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=pasar baru",
      isOnline: true,
    },
    lastMessage: "Kak, untuk warna hitam stok tinggal 1",
    lastMessageTime: "2024-07-21T08:15:00Z",
    unread: 0,
    orderId: "ord-2",
    orderStatus: "AWAITING_DP",
  },
  {
    id: "chat-3",
    user: {
      name: "Budi Santoso",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi",
      isOnline: false,
    },
    lastMessage: "Makasih ya barangnya udah sampe!",
    lastMessageTime: "2024-07-19T14:00:00Z",
    unread: 0,
  },
]

export default function ChatPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredChats = MOCK_CHATS.filter((chat) =>
    chat.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold">Pesan</h1>
          <button className="rounded-full bg-emerald-500 p-2 text-white">
            <MessageCircle className="h-5 w-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari pesan..."
              className="w-full rounded-xl bg-gray-100 py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="p-4 space-y-2">
        {filteredChats.map((chat) => (
          <Link
            key={chat.id}
            href={`/chat/${chat.id}`}
            className="card-jastip flex items-start gap-3 p-4"
          >
            <div className="relative flex-shrink-0">
              <Image
                src={chat.user.avatar}
                alt={chat.user.name}
                width={48}
                height={48}
                className="rounded-full"
              />
              {chat.user.isOnline && (
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-gray-900">
                  {chat.user.name}
                </h4>
                <span className="text-[10px] text-gray-400">
                  {formatDate(chat.lastMessageTime, "relative")}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-gray-500">
                {chat.lastMessage}
              </p>
              {chat.orderId && (
                <div className="mt-2 flex items-center gap-2 rounded-lg bg-emerald-50 p-2">
                  <ShoppingBag className="h-3 w-3 text-emerald-600" />
                  <span className="text-[10px] text-emerald-600">
                    Pesanan #{chat.orderId}
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col items-center gap-2">
              {chat.unread > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[10px] font-bold text-white">
                  {chat.unread}
                </span>
              )}
              <ChevronRight className="h-4 w-4 text-gray-300" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}