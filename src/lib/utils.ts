import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = "IDR"): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: Date | string, format: "short" | "long" | "relative" = "short"): string {
  const d = typeof date === "string" ? new Date(date) : date
  
  if (format === "relative") {
    const now = new Date()
    const diff = now.getTime() - d.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    
    if (minutes < 1) return "Baru saja"
    if (minutes < 60) return `${minutes} menit yang lalu`
    if (hours < 24) return `${hours} jam yang lalu`
    if (days < 7) return `${days} hari yang lalu`
    return formatDate(d, "short")
  }
  
  if (format === "long") {
    return d.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
  
  return d.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function generateOrderNumber(): string {
  const prefix = "JST"
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `${prefix}-${timestamp}-${random}`
}

export function calculateTax(amount: number, taxRate: number = 0.11): number {
  return amount * taxRate
}

export function calculateCustomsTax(
  itemCategory: string,
  price: number,
  country: string = "ID"
): { taxAmount: number; taxable: boolean; breakdown: string } {
  // Indonesia customs rules (placeholder for international)
  const EXEMPTION_LIMIT_USD = 500 // $500 personal exemption for Indonesia
  const TAX_RATE = 0.10 // 10% import tax
  const INCOME_TAX_RATE = 0.075 // 7.5% income tax (for >$1500)
  const THRESHOLD_HIGH_VALUE = 1500

  if (price <= EXEMPTION_LIMIT_USD) {
    return {
      taxAmount: 0,
      taxable: false,
      breakdown: `Under $${EXEMPTION_LIMIT_USD} - No customs tax`,
    }
  }

  let taxAmount = price * TAX_RATE
  let breakdown = `Import Duty (10%): ${formatCurrency(taxAmount)}`

  if (price > THRESHOLD_HIGH_VALUE) {
    const incomeTax = (price - EXEMPTION_LIMIT_USD) * INCOME_TAX_RATE
    taxAmount += incomeTax
    breakdown += ` + Income Tax (7.5%): ${formatCurrency(incomeTax)}`
  }

  return {
    taxAmount,
    taxable: true,
    breakdown,
  }
}

export function trackBaggageWeight(
  currentWeight: number,
  allowanceLimit: number
): { status: "safe" | "warning" | "critical"; remainingWeight: number } {
  const remaining = allowanceLimit - currentWeight
  const usagePercent = (currentWeight / allowanceLimit) * 100

  if (usagePercent >= 90) {
    return { status: "critical", remainingWeight: Math.max(0, remaining) }
  }
  if (usagePercent >= 70) {
    return { status: "warning", remainingWeight: remaining }
  }
  return { status: "safe", remainingWeight: remaining }
}

export function maskString(value: string, visibleChars: number = 4): string {
  if (value.length <= visibleChars) return value
  const visible = value.slice(-visibleChars)
  const masked = "*".repeat(value.length - visibleChars)
  return masked + visible
}

export function generateIdempotencyKey(): string {
  return `${Date.now()}-${crypto.randomUUID()}`
}

export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180)
}