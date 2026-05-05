import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const result = await prisma.produit.deleteMany()
console.log(`✅ ${result.count} produits supprimés`)

await prisma.$disconnect()