import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 })
    }

    // Vérifier si l'email existe déjà
    const existing = await prisma.newsletter.findUnique({
      where: { email: email.toLowerCase() }
    })

    if (existing) {
      return NextResponse.json(
        { error: "Cet email est déjà utilisé pour notre newsletter." }, 
        { status: 400 }
      )
    }

    // Inscription réussie
    await prisma.newsletter.create({
      data: { email: email.toLowerCase() }
    })

    return NextResponse.json({ message: "Inscription réussie !" }, { status: 201 })

  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}