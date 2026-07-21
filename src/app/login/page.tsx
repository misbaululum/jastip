"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShoppingBag, Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/")
  }

  return (
    <div className="flex min-h-screen flex-col bg-white px-4">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500">
          <ShoppingBag className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-center text-2xl font-bold text-gray-900">Masuk ke Jastip</h1>
        <p className="mt-1 text-center text-sm text-gray-500">Platform jastip aman dengan sistem escrow</p>

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Email atau No. HP</label>
            <input type="email" placeholder="nama@email.com" defaultValue="demo@jastip.app" className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="relative mt-1">
              <input type={showPassword ? "text" : "password"} placeholder="Masukkan password" defaultValue="demo1234" className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-10 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-emerald-500" />
              <span className="text-gray-600">Ingat saya</span>
            </label>
            <button type="button" className="text-emerald-600 hover:underline">Lupa password?</button>
          </div>
          <button type="submit" className="w-full rounded-xl bg-emerald-500 py-3 font-semibold text-white shadow-lg transition-all active:scale-95 hover:bg-emerald-600">
            Masuk
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Belum punya akun?{" "}
            <Link href="/register" className="font-semibold text-emerald-600 hover:underline">
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}