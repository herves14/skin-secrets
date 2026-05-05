import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  const produits = await prisma.produit.findMany({
    orderBy: { createdAt: 'desc' },
    // On s'assure de récupérer tous les champs nécessaires, y compris l'image
  })
  return NextResponse.json(produits)
}

export async function POST(request: Request) {
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  }

  try {
    const body = await request.json()
    // 1. AJOUT de "image" dans la déstructuration du body
    const { nom, description, prix, categorie, gamme, badge, stock, image } = body

    if (!nom || !description || !prix || !categorie) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    const produit = await prisma.produit.create({
      data: {
        nom,
        description,
        prix: parseFloat(prix),
        categorie,
        gamme: gamme || null,
        badge: badge || null,
        stock: parseInt(stock) || 100,
        image: image || null, // 2. AJOUT de l'image ici
        actif: true,
      },
    })

    return NextResponse.json(produit, { status: 201 })
  } catch (error) {
    console.error('Erreur création produit:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}