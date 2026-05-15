'use client'

import { useEffect, useState } from 'react'
import { Produit } from '@/types'
import ProductCard3D from '@/components/ui/ProductCard3D'

const CATEGORIES = ['Tous', 'Soins visage', 'Soins corps']
const GAMMES = [
  'Toutes',
  'Anti-Taches',
  'Lissage & Fermeté',
  'Anti-Imperfections',
  'Éclat & Douceur',
  'Protection Solaire',
  'Peaux Déshydratées',
  'Peaux Très Sèches',
  'Peaux Atopiques',
]

export default function BoutiquePage() {
  const [produits, setProduits] = useState<Produit[]>([])
  const [loading, setLoading] = useState(true)
  const [categorie, setCategorie] = useState('Tous')
  const [gamme, setGamme] = useState('Toutes')

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams()
    if (categorie !== 'Tous') params.set('categorie', categorie)
    if (gamme !== 'Toutes') params.set('gamme', gamme)

    fetch(`/api/produits?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setProduits(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [categorie, gamme])

  return (
    <div style={{ minHeight: '80vh', fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>
      {/* Hero boutique */}
      <div className="px-6 py-12 md:py-16" style={{ background: 'var(--dark)', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px', marginTop: 0 }}>
          Notre sélection
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300, color: 'white', marginBottom: '12px', marginTop: 0 }}>
          La Boutique
        </h1>
        <p className="m-0" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 300 }}>
          {produits.length} produit{produits.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Zone des Filtres */}
      <div className="px-4 py-4 md:px-14 md:py-6 flex flex-col gap-5 md:flex-row md:gap-10 md:items-center" style={{ background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.2)' }}>
        
        {/* Filtre catégorie : Wrap propre sur mobile */}
        <div className="flex flex-wrap gap-2 items-center">
          <span style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '4px' }}>
            Catégorie :
          </span>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategorie(c)}
              style={{
                padding: '6px 16px',
                border: '1px solid',
                borderColor: categorie === c ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                background: categorie === c ? 'var(--gold)' : 'transparent',
                color: categorie === c ? 'var(--dark)' : 'var(--text-muted)',
                fontSize: '10px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                transition: 'all 0.2s',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Filtre gamme : Scroll horizontal fluide sur mobile, wrap normal sur desktop */}
        <div className="flex flex-col gap-2 md:flex-row md:items-center overflow-hidden w-full md:w-auto">
          <span style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Gamme :
          </span>
          
          <div className="flex gap-2 overflow-x-auto pb-2 pt-1 md:pb-0 md:flex-wrap scrollbar-none snap-x snap-mandatory">
            {GAMMES.map((g) => (
              <button
                key={g}
                onClick={() => setGamme(g)}
                className="snap-start shrink-0"
                style={{
                  padding: '6px 14px',
                  border: '1px solid',
                  borderColor: gamme === g ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                  background: gamme === g ? 'var(--dark)' : 'transparent',
                  color: gamme === g ? 'var(--gold)' : 'var(--text-muted)',
                  fontSize: '9px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap', // Évite que le texte du bouton se coupe sur 2 lignes
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grille produits adaptative */}
      <div className="px-4 py-8 md:px-14 md:py-12">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-7">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse"
                style={{
                  height: '380px',
                  background: 'linear-gradient(90deg, #f0ebe3 25%, #f8f4ee 50%, #f0ebe3 75%)',
                  backgroundSize: '200% 100%',
                }}
              />
            ))}
          </div>
        ) : produits.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--text-muted)', marginBottom: '12px', marginTop: 0 }}>
              Aucun produit trouvé
            </p>
            <p className="m-0" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Essayez un autre filtre
            </p>
          </div>
        ) : (
          /* Passage de 2 colonnes sur mobile à 3 puis 4 colonnes sur très grands écrans */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-7">
            {produits.map((p, i) => (
              <ProductCard3D key={p.id} produit={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}