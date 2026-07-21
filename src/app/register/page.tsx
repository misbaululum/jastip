"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingBag, ArrowLeft } from "lucide-react"

export default function RegisterPage() {
  const [role, setRole] = useState<"BUYER" | "JASTIPPER">("BUYER")

  return (
    <div className="flex min-h-screen flex-col bg-white px-4">
      <div className="py-4">
        <Link href="/login" className="inline-flex items-center gap-1 text-sm text-gray-500">
          <ArrowLeft className="h-4 w-4" /> Kembali
        </Link>
      </div>
      <div className="flex flex-1 flex-col justify-center pb-16">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500">
          <ShoppingBag className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-center text-2xl font-bold text-gray-900">Daftar Akun</h1>
        <p className="mt-1 text-center text-sm text-gray-500">Mulai jastip atau jadi jastipper</p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            onClick={() => setRole("BUYER")}
            className={`rounded-xl border-2 p-4 text-center transition-all ${role === "BUYER" ? "border-emerald-500 bg-emerald-50" : "border-gray-200"}`}
          >
            <ShoppingBag className={`mx-auto h-6 w-6 ${role === "BUYER" ? "text-emerald-500" : "text-gray-300"}`} />
            <p className={`mt-1 font-semibold ${role === "BUYER" ? "text-emerald-600" : "text-gray-500"}`}>Pembeli</p>
            <p className="text-xs text-gray-400">Saya mau titip barang</p>
          </button>
          <button
            onClick={() => setRole("JASTIPPER")}
            className={`rounded-xl border-2 p-4 text-center transition-all ${role === "JASTIPPER" ? "border-emerald-500 bg-emerald-50" : "border-gray-200"}`}
          >
            <ShoppingBag className={`mx-auto h-6 w-6 ${role === "JASTIPPER" ? "text-emerald-500" : "text-gray-300"}`} />
            <p className={`mt-1 font-semibold ${role === "JASTIPPER" ? "text-emerald-600" : "text-gray-500"}`}>Jastipper</p>
            <p className="text-xs text-gray-400">Saya mau nitipin barang</p>
          </button>
        </div>

        <form className="mt-6 space-y-3">
          <input type="text" placeholder="Nama Lengkap" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500" />
          <input type="text" placeholder="Username" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500" />
          <input type="email" placeholder="Email" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500" />
          <input type="tel" placeholder="No. HP (contoh: 081234567890)" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500" />
          <input type="password" placeholder="Password (min 8 karakter)" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500" />

          <button type="submit" className="w-full rounded-xl bg-emerald-500 py-3 font-semibold text-white shadow-lg transition-all active:scale-95 hover:bg-emerald-600">
            Daftar
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-gray-400">
          Dengan mendaftar, kamu menyetujui{" "}
          <Link href="/terms" className="text-emerald-600 underline">Syarat & Ketentuan</Link> kami
        </p>

        <p className="mt-4 text-center text-sm text-gray-500">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-emerald-600 hover:underline">Masuk</Link>
        </p>
      </div>
    </div>
  )
}