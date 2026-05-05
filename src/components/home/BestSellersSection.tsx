'use client'

import { useEffect, useState } from 'react'
import { Produit } from '@/types'
import ProductCard3D from '@/components/ui/ProductCard3D'
import SectionHeader from './SectionHeader'
import Link from 'next/link'

export default function BestSellersSection() {
  const [produits, setProduits] = useState<Produit[]>([])

  useEffect(() => {
    fetch('/api/produits?limit=8')
      .then((r) => r.json())
      .then((data) => setProduits(data.slice(4, 8)))
  }, [])

  return (
    <section style={{ padding: '80px 60px', background: 'white' }}>
      <SectionHeader
        eyebrow="Les plus aimés"
        title="Nos Best-Sellers"
        subtitle="Les incontournables plébiscités par notre communauté"
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '28px',
          marginBottom: '48px',
        }}
      >
        {produits.map((p, i) => (
          <ProductCard3D key={p.id} produit={p} index={i} />
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <Link
          href="/boutique"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            border: '1px solid var(--gold)',
            color: 'var(--dark)',
            padding: '14px 40px',
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            fontFamily: 'var(--font-sans)',
            transition: 'all 0.3s',
          }}
        >
          Voir tous les produits →
        </Link>
      </div>
    </section>
  )
}