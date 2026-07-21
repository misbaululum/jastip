"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { ArrowLeft, Send, Camera, ShoppingBag } from "lucide-react"
import { formatDate } from "@/lib/utils"

const MOCK_MESSAGES = [
  { id: "m1", sender: "jastipper", text: "Halo kak, ada yang bisa saya bantu?", time: "2024-07-21T09:00:00Z" },
  { id: "m2", sender: "me", text: "Mau nitip keripik pisang Lampung 500gr dong kak", time: "2024-07-21T09:05:00Z" },
  { id: "m3", sender: "jastipper", text: "Siap kak, nanti saya cek ke tokonya dulu ya. Ada preferensi rasa?", time: "2024-07-21T09:10:00Z" },
  { id: "m4", sender: "me", text: "Manis aja kak, yang original", time: "2024-07-21T09:12:00Z" },
  { id: "m5", sender: "jastipper", text: "Baik kak, saya ke Pusat Oleh-Oleh Lampung sekarang. Nanti saya kirim foto barangnya ya", time: "2024-07-21T09:30:00Z" },
]

const PARTNER = {
  name: "Jastip Bandar Lampung",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=bandarlampung",
  isOnline: true,
}

export default function ChatDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [messages, setMessages] = useState(MOCK_MESSAGES)
  const [input, setInput] = useState("")
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = () => {
    if (!input.trim()) return
    setMessages((prev) => [
      ...prev,
      { id: `m${Date.now()}`, sender: "me" as const, text: input, time: new Date().toISOString() },
    ])
    setInput("")
  }

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/chat" className="rounded-full p-1 hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <Image src={PARTNER.avatar} alt={PARTNER.name} width={36} height={36} className="rounded-full" />
          <div className="flex-1">
            <p className="text-sm font-semibold">{PARTNER.name}</p>
            <p className="text-[10px] text-emerald-500">{PARTNER.isOnline ? "Online" : "Offline"}</p>
          </div>
          <Link href={`/orders/${id}`} className="rounded-full bg-emerald-50 p-2">
            <ShoppingBag className="h-5 w-5 text-emerald-600" />
          </Link>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${msg.sender === "me" ? "bg-emerald-500 text-white" : "bg-white text-gray-900 shadow-sm"}`}>
              <p className="text-sm">{msg.text}</p>
              <p className={`text-[10px] mt-1 ${msg.sender === "me" ? "text-emerald-100" : "text-gray-400"}`}>{formatDate(msg.time, "short")}</p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white p-3">
        <div className="flex items-center gap-2">
          <button className="rounded-full p-2 hover:bg-gray-100">
            <Camera className="h-5 w-5 text-gray-400" />
          </button>
          <input
            type="text"
            placeholder="Ketik pesan..."
            className="flex-1 rounded-xl bg-gray-100 px-4 py-2.5 text-sm outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage} className="rounded-full bg-emerald-500 p-2.5 text-white">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}