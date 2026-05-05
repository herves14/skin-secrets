'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Produit } from '@/types'
import ProduitForm from '@/components/admin/ProduitForm'

export default function EditProduitPage() {
  const params = useParams()
  const [produit, setProduit] = useState<Produit | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/produits/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        setProduit(data)
        setLoading(false)
      })
  }, [params.id])

  if (loading) {
    return (
      <div style={{ padding: '48px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
        Chargement...
      </div>
    )
  }

  return (
    <div style={{ padding: '48px' }}>
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
          Catalogue
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'var(--dark)' }}>
          Modifier : {produit?.nom}
        </h1>
      </div>
      <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)', padding: '40px', maxWidth: '800px' }}>
        {produit && <ProduitForm produit={produit} mode="edit" />}
      </div>
    </div>
  )
}