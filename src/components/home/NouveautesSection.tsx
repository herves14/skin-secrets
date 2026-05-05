'use client'

import { useEffect, useState } from 'react'
import { Produit } from '@/types'
import ProductCard3D from '@/components/ui/ProductCard3D'
import SectionHeader from './SectionHeader'

export default function NouveautesSection() {
  const [produits, setProduits] = useState<Produit[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/produits?limit=4')
      .then((r) => r.json())
      .then((data) => {
        setProduits(data.slice(0, 4))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <section style={{ padding: '80px 60px', background: 'var(--cream)' }}>
      <SectionHeader
        eyebrow="Printemps 2025"
        title="Nouveautés à Découvrir"
        subtitle="De nouveaux soins à adopter d'urgence"
      />

      {loading ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '28px',
          }}
        >
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              style={{
                height: '420px',
                background: 'linear-gradient(90deg, #f0ebe3 25%, #f8f4ee 50%, #f0ebe3 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
              }}
            />
          ))}
          <style jsx>{`
            @keyframes shimmer {
              0% { background-position: 200% 0; }
              100% { background-position: -200% 0; }
            }
          `}</style>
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
    </section>
  )
}