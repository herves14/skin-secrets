'use client'

import { useEffect, useState } from 'react'
import { Produit } from '@/types'
import ProductCard3D from '@/components/ui/ProductCard3D'
import SectionHeader from '@/components/home/SectionHeader'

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
    <div style={{ minHeight: '80vh', fontFamily: 'var(--font-sans)' }}>
      {/* Hero boutique */}
      <div
        style={{
          background: 'var(--dark)',
          padding: '60px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '14px',
          }}
        >
          Notre sélection
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(32px, 5vw, 56px)',
            fontWeight: 300,
            color: 'white',
            marginBottom: '12px',
          }}
        >
          La Boutique
        </h1>
        <p
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.5)',
            fontWeight: 300,
          }}
        >
          {produits.length} produit{produits.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Filtres */}
      <div
        style={{
          background: 'var(--cream-deep)',
          borderBottom: '1px solid rgba(201,169,110,0.2)',
          padding: '20px 60px',
          display: 'flex',
          gap: '40px',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        {/* Filtre catégorie */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span
            style={{
              fontSize: '9px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginRight: '4px',
            }}
          >
            Catégorie :
          </span>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategorie(c)}
              style={{
                padding: '6px 16px',
                border: '1px solid',
                borderColor:
                  categorie === c
                    ? 'var(--gold)'
                    : 'rgba(201,169,110,0.3)',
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

        {/* Filtre gamme */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '9px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginRight: '4px',
            }}
          >
            Gamme :
          </span>
          {GAMMES.map((g) => (
            <button
              key={g}
              onClick={() => setGamme(g)}
              style={{
                padding: '6px 14px',
                border: '1px solid',
                borderColor:
                  gamme === g ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                background: gamme === g ? 'var(--dark)' : 'transparent',
                color: gamme === g ? 'var(--gold)' : 'var(--text-muted)',
                fontSize: '9px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                transition: 'all 0.2s',
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Grille produits */}
      <div style={{ padding: '52px 60px' }}>
        {loading ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '28px',
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  height: '420px',
                  background:
                    'linear-gradient(90deg, #f0ebe3 25%, #f8f4ee 50%, #f0ebe3 75%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s infinite',
                }}
              />
            ))}
          </div>
        ) : produits.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '24px',
                color: 'var(--text-muted)',
                marginBottom: '12px',
              }}
            >
              Aucun produit trouvé
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Essayez un autre filtre
            </p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '28px',
            }}
          >
            {produits.map((p, i) => (
              <ProductCard3D key={p.id} produit={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}