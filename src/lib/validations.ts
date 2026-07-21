import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
})

export const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  username: z
    .string()
    .min(3, "Username minimal 3 karakter")
    .regex(/^[a-z0-9_]+$/, "Username hanya boleh huruf kecil, angka, dan underscore"),
  email: z.string().email("Email tidak valid"),
  phone: z.string().regex(/^(\+62|62|0)8[1-9][0-9]{6,11}$/, "Nomor telepon tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter"),
  role: z.enum(["BUYER", "JASTIPPER"]).default("BUYER"),
})

export const jastipperRegistrationSchema = z.object({
  displayName: z.string().min(3, "Nama toko minimal 3 karakter"),
  bio: z.string().optional(),
  storeName: z.string().min(2, "Nama toko minimal 2 karakter"),
  baseCity: z.string().min(3, "Kota harus diisi"),
  jastipFee: z.number().min(0).default(0),
  jastipFeeType: z.enum(["percentage", "fixed"]).default("percentage"),
  shippingPartners: z.array(z.string()).default([]),
})

export const createCatalogSchema = z.object({
  title: z.string().min(3, "Judul katalog minimal 3 karakter"),
  description: z.string().optional(),
  storeName: z.string().optional(),
  storeLocation: z.string().optional(),
  isPublic: z.boolean().default(true),
  isShareable: z.boolean().default(true),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
})

export const createProductSchema = z.object({
  catalogId: z.string(),
  name: z.string().min(2, "Nama produk minimal 2 karakter"),
  description: z.string().optional(),
  price: z.number().min(1, "Harga harus lebih dari 0"),
  currency: z.string().default("IDR"),
  jastipFee: z.number().default(0),
  images: z.array(z.string()).default([]),
  thumbnailUrl: z.string().optional(),
  externalUrl: z.string().url("URL tidak valid").optional().or(z.literal("")),
  sourceStore: z.string().optional(),
  stock: z.number().int().default(0),
  weight: z.number().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).default([]),
  barcode: z.string().optional(),
  variants: z
    .array(
      z.object({
        name: z.string(),
        value: z.string(),
        price: z.number().optional(),
        stock: z.number().int().default(0),
        sku: z.string().optional(),
      })
    )
    .default([]),
})

export const createOrderSchema = z.object({
  productId: z.string(),
  variantName: z.string().optional(),
  variantValue: z.string().optional(),
  quantity: z.number().int().min(1).default(1),
  buyerNote: z.string().optional(),
  sourceUrl: z.string().optional(),
})

export const createShippingAddressSchema = z.object({
  label: z.string().optional(),
  recipientName: z.string().min(2, "Nama penerima minimal 2 karakter"),
  phone: z.string().min(10, "Nomor telepon minimal 10 digit"),
  streetAddress: z.string().min(5, "Alamat minimal 5 karakter"),
  city: z.string().min(3, "Kota harus diisi"),
  district: z.string().optional(),
  province: z.string().min(3, "Provinsi harus diisi"),
  postalCode: z.string().regex(/^[0-9]{5}$/, "Kode pos harus 5 digit"),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  notes: z.string().optional(),
})

export const updateOrderStatusSchema = z.object({
  orderId: z.string(),
  status: z.enum([
    "DRAFT",
    "AWAITING_DP",
    "DP_PAID",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "COMPLETED",
    "CANCELLED",
    "REFUNDED",
    "DISPUTED",
  ]),
  trackingNumber: z.string().optional(),
  shippingCourier: z.string().optional(),
})

export const processPaymentSchema = z.object({
  orderId: z.string(),
  transactionType: z.enum(["DP", "PELUNASAN"]),
  amount: z.number().min(1),
  idempotencyKey: z.string(),
})

export const instantDisbursalSchema = z.object({
  orderId: z.string(),
  receiptImageUrl: z.string(),
  barcodeScanned: z.string().optional(),
  idempotencyKey: z.string(),
})

export const validateReceiptSchema = z.object({
  receiptImageUrl: z.string(),
  barcodeScanned: z.string().optional(),
  amount: z.number(),
  storeName: z.string().optional(),
})

export const sendMessageSchema = z.object({
  roomId: z.string(),
  content: z.string().max(5000, "Pesan terlalu panjang").optional(),
  type: z.enum(["TEXT", "IMAGE", "VIDEO", "PRODUCT", "ORDER_UPDATE", "ALTERNATIVE_CHOICE", "SYSTEM"]).default("TEXT"),
  mediaUrl: z.string().optional(),
  mediaType: z.string().optional(),
  mediaDuration: z.number().optional(),
})

export const createAlternativeChoiceSchema = z.object({
  roomId: z.string(),
  orderId: z.string(),
  originalProductName: z.string(),
  originalVariant: z.string().optional(),
  alternatives: z.array(
    z.object({
      name: z.string(),
      variantName: z.string().optional(),
      price: z.number(),
      imageUrl: z.string().optional(),
      stockAvailable: z.boolean().default(true),
    })
  ),
})

export const createOpenRequestSchema = z.object({
  title: z.string().min(5, "Judul minimal 5 karakter"),
  description: z.string().optional(),
  productName: z.string().min(2, "Nama produk minimal 2 karakter"),
  productUrl: z.string().url("URL tidak valid").optional().or(z.literal("")),
  storeName: z.string().min(2, "Nama toko harus diisi"),
  storeLocation: z.string().min(3, "Lokasi toko harus diisi"),
  storeLat: z.number().optional(),
  storeLng: z.number().optional(),
  geofenceRadius: z.number().optional(),
  deliveryCity: z.string().min(3, "Kota tujuan harus diisi"),
  maxBudget: z.number().optional(),
  jastipFee: z.number().optional(),
  isUrgent: z.boolean().default(false),
  expiresAt: z.string().optional(),
  backupPreferences: z.string().optional(),
})

export const scrapeLinkSchema = z.object({
  url: z.string().url("URL tidak valid"),
  sourceStore: z.string().optional(),
})

export const withdrawalSchema = z.object({
  amount: z.number().min(10000, "Minimal penarikan Rp 10.000"),
  bankAccountNumber: z.string().min(5),
  bankName: z.string().min(2),
  idempotencyKey: z.string(),
})

// HTML sanitizer - escapes special characters
export function sanitizeHtml(input: unknown): string {
  const str = typeof input === "string" ? input : String(input || "")
  return str
    .replace(/[&<>"'\/]/g, function(c: string): string {
      switch(c) {
        case "&": return "&" + "amp;"
        case "<": return "&" + "lt;"
        case ">": return "&" + "gt;"
        case '"': return "&" + "quot;"
        case "'": return "&#x" + "27;"
        case "/": return "&#x" + "2F;"
        default: return c
      }
    })
}

export const sanitizedString = z.string().transform((val) => sanitizeHtml(val))
