import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get("slug")
  const jastipperId = searchParams.get("jastipperId")

  const where: any = { isPublic: true }
  if (slug) where.slug = slug
  if (jastipperId) where.jastipperId = jastipperId

  const catalogs = await prisma.catalog.findMany({
    where,
    include: {
      products: { include: { variants: true } },
      jastipper: { include: { user: true } },
    },
    orderBy: { createdAt: "desc" },
  })

  return NextResponse.json(catalogs)
}

export async function POST(request: Request) {
  const body = await request.json()
  const catalog = await prisma.catalog.create({ data: body })
  return NextResponse.json(catalog, { status: 201 })
}