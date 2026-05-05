import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.produit.deleteMany()

    const produits = [
  {
    nom: 'Sérum Anti-Taches Puissance 4',
    description: 'Formule haute performance contre les taches pigmentaires.',
    prix: 34100,   // FCFA
    categorie: 'Soins visage',
    gamme: 'Anti-Taches',
    badge: 'Best-Seller',
    stock: 50,
  },
  {
    nom: 'Crème Éclaircissante Taches',
    description: 'Unifie et illumine le teint tout en réduisant les taches.',
    prix: 22300,   // FCFA
    categorie: 'Soins visage',
    gamme: 'Anti-Taches',
    stock: 80,
  },
  {
    nom: 'Huile Soin Métamorphose',
    description: 'Corps et cheveux. Transforme et sublime chaque jour.',
    prix: 17700,   // FCFA
    categorie: 'Soins corps',
    gamme: 'Peaux Très Sèches',
    stock: 60,
  },
  {
    nom: 'Soin Repulpant Unifiant',
    description: 'Anti-rides et uniformisant. Peau repulpée dès 4 semaines.',
    prix: 30800,   // FCFA
    categorie: 'Soins visage',
    gamme: 'Lissage & Fermeté',
    stock: 45,
  },
  {
    nom: 'Huile de Douche Émolliente',
    description: 'Pour peaux très sèches. Nettoie en douceur.',
    prix: 16300,   // FCFA
    categorie: 'Soins corps',
    gamme: 'Peaux Très Sèches',
    badge: 'Nouveau',
    stock: 70,
  },
  {
    nom: 'Baume Émollient Apaisant',
    description: 'Formule ultra-réparatrice pour peaux à tendance atopique.',
    prix: 20900,   // FCFA
    categorie: 'Soins corps',
    gamme: 'Peaux Atopiques',
    badge: 'Nouveau',
    stock: 55,
  },
  {
    nom: 'Sérum Hydratation 24H',
    description: 'Aux 4 acides hyaluroniques. Hydratation longue durée.',
    prix: 28800,   // FCFA
    categorie: 'Soins visage',
    gamme: 'Peaux Déshydratées',
    badge: 'Nouveau',
    stock: 65,
  },
  {
    nom: 'Crème Solaire Anti-Taches SPF50+',
    description: 'Invisible sur tous les phototypes. Protection anti-taches.',
    prix: 18300,   // FCFA
    categorie: 'Soins visage',
    gamme: 'Protection Solaire',
    badge: 'SPF 50+',
    stock: 90,
  },
  {
    nom: 'Lait Corps Éclaircissant Taches',
    description: 'Unifie et éclaire le teint en profondeur.',
    prix: 23600,   // FCFA
    categorie: 'Soins corps',
    gamme: 'Anti-Taches',
    stock: 75,
  },
  {
    nom: 'Gommage Corps Éclat',
    description: 'Exfoliant doux aux billes de roche volcanique.',
    prix: 13000,   // FCFA
    categorie: 'Soins corps',
    gamme: 'Éclat & Douceur',
    stock: 85,
  },
]

  for (const produit of produits) {
    await prisma.produit.create({ data: produit })
  }

  console.log(`✅ ${produits.length} produits créés avec succès !`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())