import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const catalogId = searchParams.get("catalogId")

  const where: any = { isAvailable: true }
  if (catalogId) where.catalogId = catalogId

  const products = await prisma.product.findMany({
    where,
    include: { variants: true },
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(products)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { variants, ...productData } = body

  const product = await prisma.product.create({
    data: {
      ...productData,
      images: JSON.stringify(productData.images || []),
      tags: JSON.stringify(productData.tags || []),
      variants: variants?.length
        ? { create: variants.map((v: any) => ({ ...v })) }
        : undefined,
    },
    include: { variants: true },
  })
  return NextResponse.json(product, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const { id, ...data } = body
  const product = await prisma.product.update({
    where: { id },
    data: {
      ...data,
      images: data.images ? JSON.stringify(data.images) : undefined,
      tags: data.tags ? JSON.stringify(data.tags) : undefined,
    },
  })
  return NextResponse.json(product)
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })
  await prisma.product.delete({ where: { id } })
  return NextResponse.json({ success: true })
}