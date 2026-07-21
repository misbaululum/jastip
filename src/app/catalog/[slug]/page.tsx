import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { MOCK_CATALOGS, MOCK_PRODUCTS, MOCK_JASTIPPERS } from "@/lib/mock-data"
import { CatalogClient } from "./catalog-client"
import { notFound } from "next/navigation"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug
  const catalog = MOCK_CATALOGS.find((c) => c.slug === slug)

  if (!catalog) return { title: "Katalog Tidak Ditemukan" }

  return {
    title: catalog.metaTitle || `${catalog.title} | Jastip Platform`,
    description:
      catalog.metaDescription ||
      `Pesan ${catalog.title} via Jastip. Sistem escrow aman, DP 50%, bayar setelah barang sampai.`,
    openGraph: {
      title: catalog.metaTitle || catalog.title,
      description: catalog.metaDescription || undefined,
      images: catalog.ogImageUrl
        ? [{ url: catalog.ogImageUrl, width: 1200, height: 630 }]
        : [],
    },
  }
}

export default async function CatalogPage({ params }: Props) {
  const slug = (await params).slug
  const catalog = MOCK_CATALOGS.find((c) => c.slug === slug)

  if (!catalog) return notFound()

  const jastipper = MOCK_JASTIPPERS.find((j) => j.id === catalog.jastipperId)
  const products = MOCK_PRODUCTS.filter((p) => p.catalogId === catalog.id)

  return <CatalogClient catalog={catalog} jastipper={jastipper!} products={products} />
}