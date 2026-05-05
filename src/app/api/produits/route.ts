import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    
    // Récupération des filtres
    const categorie = searchParams.get('categorie')
    const gamme = searchParams.get('gamme')
    const limit = parseInt(searchParams.get('limit') || '50')

    // On définit les champs dont on a besoin pour les cartes produits
    // Cela évite de charger les descriptions très longues qui ralentissent l'API
    const produits = await prisma.produit.findMany({
      where: {
        actif: true,
        ...(categorie && { categorie }),
        ...(gamme && { gamme }),
      },
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        nom: true,
        prix: true,
        image: true,
        badge: true,
        gamme: true,
        categorie: true,
        // On ne sélectionne PAS 'description' ni 'updatedAt' ici
        // car ils ne sont utiles que sur la page de détail du produit.
      },
    })

    // Ajout d'un header pour le cache (optionnel mais recommandé pour la vitesse)
    return NextResponse.json(produits, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=10, stale-while-revalidate=59',
      },
    })

  } catch (error) {
    console.error('ERREUR API PRODUITS:', error)
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la récupération des produits." },
      { status: 500 }
    )
  }
}