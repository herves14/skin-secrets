import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const dateFrom = searchParams.get('dateFrom')
  const dateTo = searchParams.get('dateTo')

  const where: any = {}

  if (dateFrom && dateTo) {
    where.createdAt = {
      gte: new Date(dateFrom),
      lte: new Date(new Date(dateTo).setHours(23, 59, 59, 999)),
    }
  } else if (dateFrom) {
    where.createdAt = {
      gte: new Date(dateFrom),
      lte: new Date(new Date(dateFrom).setHours(23, 59, 59, 999)),
    }
  }

  const commandes = await prisma.commande.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  })

  return NextResponse.json(commandes)
}