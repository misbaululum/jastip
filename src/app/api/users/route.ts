import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const users = await prisma.user.findMany({
    include: { jastipperProfile: true, wallet: true },
  })
  return NextResponse.json(users)
}

export async function POST(request: Request) {
  const body = await request.json()
  const { email, name, username, phone, password, role } = body

  const user = await prisma.user.create({
    data: {
      email,
      name,
      username,
      phone,
      passwordHash: password, // In production: hash with bcrypt
      role: role || "BUYER",
    },
  })
  return NextResponse.json(user)
}