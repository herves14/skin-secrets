import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { statut } = await request.json()
  const commande = await prisma.commande.update({
    where: { id: params.id },
    data: { statut },
  })
  return NextResponse.json(commande)
}