import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const roomId = searchParams.get("roomId")
  if (!roomId) return NextResponse.json({ error: "Missing roomId" }, { status: 400 })

  const messages = await prisma.chatMessage.findMany({
    where: { roomId },
    include: { sender: { select: { id: true, name: true, avatarUrl: true } } },
    orderBy: { createdAt: "asc" },
  })
  return NextResponse.json(messages)
}

export async function POST(request: Request) {
  const body = await request.json()
  const message = await prisma.chatMessage.create({
    data: body,
    include: { sender: { select: { id: true, name: true, avatarUrl: true } } },
  })
  return NextResponse.json(message, { status: 201 })
}