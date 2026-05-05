export interface Produit {
  id: string
  nom: string
  description: string
  prix: number
  categorie: string
  gamme: string | null
  image: string | null
  badge: string | null
  stock: number
  actif: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CartItem {
  produit: Produit
  quantite: number
}

export interface Cart {
  items: CartItem[]
  total: number
}

export interface CommandeItem {
  produitId: string
  nom: string
  prix: number
  quantite: number
  sousTotal: number
}

export interface Commande {
  id: string
  reference: string
  items: CommandeItem[]
  total: number
  statut: string
  clientTel: string | null
  clientNom: string | null
  note: string | null
  createdAt: Date
}