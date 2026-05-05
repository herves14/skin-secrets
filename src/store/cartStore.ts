import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Produit } from '@/types'

interface CartStore {
  items: CartItem[]
  isOpen: boolean

  // Actions
  addItem: (produit: Produit, quantite?: number) => void
  removeItem: (produitId: string) => void
  updateQuantite: (produitId: string, quantite: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void

  // Computed
  getTotal: () => number
  getCount: () => number
  getWhatsAppMessage: () => string

  // Commander via WhatsApp + enregistrement BDD
  commanderViaWhatsApp: () => Promise<void>
}

function formatFCFA(montant: number): string {
  return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA'
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (produit, quantite = 1) => {
        set((state) => {
          const existing = state.items.find(
            (item) => item.produit.id === produit.id
          )
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.produit.id === produit.id
                  ? { ...item, quantite: item.quantite + quantite }
                  : item
              ),
            }
          }
          return {
            items: [...state.items, { produit, quantite }],
          }
        })
      },

      removeItem: (produitId) => {
        set((state) => ({
          items: state.items.filter(
            (item) => item.produit.id !== produitId
          ),
        }))
      },

      updateQuantite: (produitId, quantite) => {
        if (quantite < 1) {
          get().removeItem(produitId)
          return
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.produit.id === produitId
              ? { ...item, quantite }
              : item
          ),
        }))
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.produit.prix * item.quantite,
          0
        )
      },

      getCount: () => {
        return get().items.reduce(
          (count, item) => count + item.quantite,
          0
        )
      },

      getWhatsAppMessage: () => {
        const { items, getTotal } = get()
        const shopName = process.env.NEXT_PUBLIC_SHOP_NAME || 'BRILLANCE SKIN'
        if (items.length === 0) return ''

        const lignes = items
          .map(
            (item) =>
              `▸ ${item.produit.nom}\n  Qté: ${item.quantite} × ${formatFCFA(item.produit.prix)} = ${formatFCFA(item.produit.prix * item.quantite)}`
          )
          .join('\n\n')

        const message =
          `🛍️ *NOUVELLE COMMANDE — ${shopName}*\n` +
          `━━━━━━━━━━━━━━━━━━━━━\n\n` +
          `${lignes}\n\n` +
          `━━━━━━━━━━━━━━━━━━━━━\n` +
          `💰 *TOTAL : ${formatFCFA(getTotal())}*\n\n` +
          `Bonjour ! Je souhaite passer cette commande. ` +
          `Pouvez-vous m'indiquer le numéro de dépôt pour effectuer le paiement ? Merci 🙏`

        return encodeURIComponent(message)
      },

      commanderViaWhatsApp: async () => {
        const { items, getTotal, clearCart } = get()
        const shopName = process.env.NEXT_PUBLIC_SHOP_NAME || 'BRILLANCE SKIN'
        const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

        if (items.length === 0) return

        // Prépare les items pour la BDD
        const commandeItems = items.map((item) => ({
          produitId: item.produit.id,
          nom: item.produit.nom,
          prix: item.produit.prix,
          quantite: item.quantite,
          sousTotal: item.produit.prix * item.quantite,
        }))

        let ref = 'XXXXXX'

        try {
          // Enregistre la commande en base de données
          const res = await fetch('/api/commandes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              items: commandeItems,
              total: getTotal(),
            }),
          })

          if (res.ok) {
            const commande = await res.json()
            ref = commande.reference?.slice(-8).toUpperCase() || 'XXXXXX'
          }
        } catch (error) {
          console.error('Erreur enregistrement commande:', error)
          // On continue quand même vers WhatsApp
        }

        // Génère le message WhatsApp avec la référence de commande
        const lignes = items
          .map(
            (item) =>
              `▸ ${item.produit.nom}\n  Qté: ${item.quantite} × ${formatFCFA(item.produit.prix)} = ${formatFCFA(item.produit.prix * item.quantite)}`
          )
          .join('\n\n')

        const message = encodeURIComponent(
          `🛍️ *COMMANDE #${ref} — ${shopName}*\n` +
          `━━━━━━━━━━━━━━━━━━━━━\n\n` +
          `${lignes}\n\n` +
          `━━━━━━━━━━━━━━━━━━━━━\n` +
          `💰 *TOTAL : ${formatFCFA(getTotal())}*\n\n` +
          `Bonjour ! Je souhaite passer cette commande (réf: *#${ref}*).\n` +
          `Pouvez-vous m'indiquer le numéro de dépôt pour effectuer le paiement ? Merci 🙏`
        )

        // Ouvre WhatsApp
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')

        // Vide le panier après envoi
        clearCart()
      },
    }),
    {
      name: 'bismid-cart',
    }
  )
)