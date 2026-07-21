import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const isActive = searchParams.get("isActive") !== "false"
  const deliveryCity = searchParams.get("deliveryCity")

  const where: any = { isActive }
  if (deliveryCity) where.deliveryCity = { contains: deliveryCity }

  const requests = await prisma.openRequest.findMany({
    where,
    include: { buyer: { select: { id: true, name: true, username: true, avatarUrl: true } } },
    orderBy: [{ isUrgent: "desc" }, { createdAt: "desc" }],
  })
  return NextResponse.json(requests)
}

export async function POST(request: Request) {
  const body = await request.json()
  const req = await prisma.openRequest.create({ data: body })
  return NextResponse.json(req, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const { id, ...data } = body
  const req = await prisma.openRequest.update({ where: { id }, data })
  return NextResponse.json(req)
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })
  await prisma.openRequest.delete({ where: { id } })
  return NextResponse.json({ success: true })
}