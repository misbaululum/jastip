"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CatalogData, JastipperProfileData, ProductData } from "@/types"
import { formatCurrency } from "@/lib/utils"
import {
  Star,
  MapPin,
  Share2,
  ArrowLeft,
  ShoppingCart,
  Shield,
  Truck,
  ChevronRight,
  Check,
  CheckCheck,
} from "lucide-react"

interface Props {
  catalog: CatalogData
  jastipper: JastipperProfileData
  products: ProductData[]
}

const catalogJsonLd = (catalog: CatalogData, jastipper: JastipperProfileData) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: catalog.title,
  description: catalog.description,
  url: `https://jastip.app/catalog/${catalog.slug}`,
  itemListElement: [],
  author: {
    "@type": "Person",
    name: jastipper.displayName,
    location: { "@type": "Place", name: jastipper.baseCity },
  },
})

export function CatalogClient({ catalog, jastipper, products }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(
    products[0] || null
  )
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [copied, setCopied] = useState(false)

  const shareUrl = typeof window !== "undefined"
    ? `${window.location.origin}/catalog/${catalog.slug}`
    : `https://jastip.app/catalog/${catalog.slug}`

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: catalog.title,
        text: catalog.description || `Check out ${catalog.title} on Jastip!`,
        url: shareUrl,
      })
    } else {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleSelectProduct = (product: ProductData) => {
    setSelectedProduct(product)
    setSelectedVariant(null)
  }

  const handleSelectVariant = (product: ProductData, variantValue: string) => {
    setSelectedProduct(product)
    setSelectedVariant(variantValue)
  }

  const getPrice = (product: ProductData) => {
    if (selectedProduct?.id === product.id && selectedVariant) {
      const variant = product.variants?.find((v) => v.value === selectedVariant)
      if (variant?.price) return variant.price
    }
    return product.price
  }

  const getTotalPrice = () => {
    if (!selectedProduct) return 0
    const basePrice = getPrice(selectedProduct)
    const fee = selectedProduct.jastipFee
    const adminFee = Math.round(basePrice * 0.02)
    return basePrice + fee + adminFee
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(catalogJsonLd(catalog, jastipper)),
        }}
      />

      {/* Header */}
      <div className="sticky top-0 z-40 bg-white">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/explore" className="rounded-full p-1 hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-sm font-semibold">{catalog.title}</h1>
          <button
            onClick={handleShare}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            {copied ? (
              <CheckCheck className="h-5 w-5 text-emerald-500" />
            ) : (
              <Share2 className="h-5 w-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Jastipper Profile Card */}
      <Link
        href={`/shop/${jastipper.id}`}
        className="mx-4 mt-2 block rounded-2xl bg-white p-4 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <Image
            src={jastipper.storeLogo || "/placeholder.svg"}
            alt={jastipper.displayName}
            width={48}
            height={48}
            className="rounded-full"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-gray-900">
                {jastipper.displayName}
              </p>
              {jastipper.isVerified && (
                <Check className="h-4 w-4 text-emerald-500" />
              )}
            </div>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {jastipper.rating}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {jastipper.baseCity}
              </span>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-gray-300" />
        </div>
      </Link>

      {/* Shareable Link Prompt */}
      <div className="mx-4 mt-3 rounded-xl bg-emerald-50 p-3">
        <div className="flex items-center gap-2">
          <Share2 className="h-4 w-4 text-emerald-600" />
          <p className="flex-1 text-xs text-emerald-700">
            Bagikan katalog ini ke teman-teman kamu!
          </p>
          <button
            onClick={handleShare}
            className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-medium text-white"
          >
            {copied ? "Tersalin!" : "Salin Link"}
          </button>
        </div>
      </div>

      {/* Product Selection */}
      <div className="mt-4 space-y-3 px-4">
        <h3 className="text-sm font-semibold text-gray-900">Pilih Produk</h3>
        {products.map((product) => (
          <div
            key={product.id}
            className={`card-jastip overflow-hidden cursor-pointer transition-all ${
              selectedProduct?.id === product.id ? "ring-2 ring-emerald-500" : ""
            }`}
            onClick={() => handleSelectProduct(product)}
          >
            <div className="w-full p-4">
              <div className="flex gap-3">
                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
                  {product.thumbnailUrl && (
                    <Image
                      src={product.thumbnailUrl}
                      alt={product.name}
                      width={96}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-gray-900">{product.name}</h4>
                  <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-bold text-emerald-600">
                      {formatCurrency(product.price)}
                    </span>
                    <span className="text-xs text-gray-400">
                      Fee: {formatCurrency(product.jastipFee)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Variant Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-3 border-t pt-3">
                  <p className="mb-2 text-xs font-medium text-gray-500">
                    Pilih {product.variants[0].name}:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <span
                        key={variant.id}
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleSelectVariant(product, variant.value)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.stopPropagation()
                            handleSelectVariant(product, variant.value)
                          }
                        }}
                        className={`inline-block cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                          selectedProduct?.id === product.id &&
                          selectedVariant === variant.value
                            ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        {variant.value}
                        {variant.price && (
                          <span className="ml-1 text-[10px] text-gray-400">
                            ({formatCurrency(variant.price)})
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Price Breakdown */}
      {selectedProduct && (
        <div className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
          <h4 className="mb-3 text-sm font-semibold text-gray-900">
            Rincian Harga
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Harga Barang</span>
              <span>{formatCurrency(getPrice(selectedProduct))}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Biaya Jastip ({jastipper.jastipFee}%)</span>
              <span>{formatCurrency(selectedProduct.jastipFee)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Biaya Admin (2%)</span>
              <span>
                {formatCurrency(Math.round(getPrice(selectedProduct) * 0.02))}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Ongkos Kirim</span>
              <span className="text-amber-600">*Estimasi nanti</span>
            </div>
            <div className="border-t pt-2">
              <div className="flex justify-between font-semibold text-gray-900">
                <span>Total Sementara</span>
                <span className="text-emerald-600">
                  {formatCurrency(getTotalPrice())}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-xl bg-emerald-50 p-3">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-emerald-600" />
              <p className="text-xs text-emerald-700">
                Pembayaran Aman dengan Sistem Escrow: DP 50% dulu, sisanya
                setelah barang sampai
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-gray-600">Jumlah</span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-lg border text-gray-600"
                type="button"
              >
                -
              </button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border text-gray-600"
                type="button"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-xs font-medium text-gray-500">
              Partner Pengiriman:
            </p>
            <div className="flex flex-wrap gap-2">
              {jastipper.shippingPartners.map((partner) => (
                <span
                  key={partner}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                >
                  <Truck className="h-3 w-3" />
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CTA Button */}
      {selectedProduct && (
        <div className="fixed bottom-20 left-0 right-0 z-40 border-t bg-white p-4">
          <div className="mx-auto max-w-lg">
            <Link
              href={`/orders/checkout?product=${selectedProduct.id}&variant=${selectedVariant || ""}&qty=${quantity}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 font-semibold text-white shadow-lg transition-all active:scale-95"
            >
              <ShoppingCart className="h-5 w-5" />
              Pesan Sekarang - {formatCurrency(getTotalPrice() * quantity)}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}