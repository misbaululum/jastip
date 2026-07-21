import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  const where: any = {}
  if (userId) {
    where.participants = { some: { userId } }
  }

  const rooms = await prisma.chatRoom.findMany({
    where,
    include: {
      participants: { include: { user: true } },
      messages: { take: 1, orderBy: { createdAt: "desc" } },
    },
    orderBy: { updatedAt: "desc" },
  })
  return NextResponse.json(rooms)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { orderId, userIds, title } = body

  const room = await prisma.chatRoom.create({
    data: {
      orderId,
      title,
      participants: {
        create: userIds.map((userId: string) => ({ userId })),
      },
    },
    include: { participants: { include: { user: true } } },
  })
  return NextResponse.json(room, { status: 201 })
}