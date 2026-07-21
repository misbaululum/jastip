import { Metadata } from "next"
import { MOCK_JASTIPPERS, MOCK_CATALOGS, MOCK_PRODUCTS } from "@/lib/mock-data"
import { ShopClient } from "./shop-client"
import { notFound } from "next/navigation"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = (await params).id
  const jastipper = MOCK_JASTIPPERS.find((j) => j.id === id)
  if (!jastipper) return { title: "Jastipper Tidak Ditemukan" }
  return {
    title: `${jastipper.displayName} - Jastip dari ${jastipper.baseCity}`,
    description: `Jastip dari ${jastipper.baseCity} via ${jastipper.displayName}. Rating ${jastipper.rating} dari ${jastipper.reviewCount} ulasan.`,
  }
}

export default async function ShopPage({ params }: Props) {
  const id = (await params).id
  const jastipper = MOCK_JASTIPPERS.find((j) => j.id === id)
  if (!jastipper) return notFound()

  const catalogs = MOCK_CATALOGS.filter((c) => c.jastipperId === id)
  const products = MOCK_PRODUCTS.slice(0, 4)

  return <ShopClient jastipper={jastipper} catalogs={catalogs} products={products} />
}