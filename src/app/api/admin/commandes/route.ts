import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const commandes = await prisma.commande.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(commandes)
}