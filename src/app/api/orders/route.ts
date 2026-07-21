import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const buyerId = searchParams.get("buyerId")
  const status = searchParams.get("status")

  const where: any = {}
  if (buyerId) where.buyerId = buyerId
  if (status) where.status = status

  const orders = await prisma.order.findMany({
    where,
    include: {
      items: true,
      shippingAddress: true,
      escrowTransactions: true,
    },
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(orders)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { items, ...orderData } = body

  const order = await prisma.order.create({
    data: {
      ...orderData,
      orderNumber: `JST-${Date.now().toString(36).toUpperCase()}`,
      items: { create: items || [] },
    },
    include: { items: true },
  })
  return NextResponse.json(order, { status: 201 })
}

export async function PUT(request: Request) {
  const body = await request.json()
  const { id, ...data } = body
  const order = await prisma.order.update({
    where: { id },
    data,
    include: { items: true },
  })
  return NextResponse.json(order)
}