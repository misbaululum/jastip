import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  const city = searchParams.get("city")

  const where: any = {}
  if (id) where.id = id
  if (city) where.baseCity = { contains: city }

  const profiles = await prisma.jastipperProfile.findMany({
    where,
    include: { user: { select: { id: true, name: true, avatarUrl: true } } },
    orderBy: { rating: "desc" },
  })
  return NextResponse.json(profiles)
}