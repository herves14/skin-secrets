import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { items, total, clientNom, clientTel, note } = body

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Le panier est vide' },
        { status: 400 }
      )
    }

    const commande = await prisma.commande.create({
      data: {
        items,
        total,
        clientNom,
        clientTel,
        note,
        statut: 'EN_ATTENTE',
      },
    })

    return NextResponse.json(commande, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}