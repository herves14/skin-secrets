export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { status } = await req.json()
  const reservation = await prisma.reservation.update({
    where: { id: params.id },
    data: { status },
  })
  return NextResponse.json(reservation)
}