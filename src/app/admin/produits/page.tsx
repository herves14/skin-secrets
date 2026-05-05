'use client'

import { useEffect, useState } from 'react'
import { Produit } from '@/types'
import { formatPrix } from '@/lib/format'
import Link from 'next/link'

export default function AdminProduitsPage() {
  const [produits, setProduits] = useState<Produit[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  const fetchProduits = () => {
    fetch('/api/admin/produits')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setProduits(data)
        setLoading(false)
      })
  }

  useEffect(() => { fetchProduits() }, [])

  const handleDelete = async (id: string, nom: string) => {
    if (!confirm(`Supprimer "${nom}" ?`)) return
    setDeleting(id)
    await fetch(`/api/admin/produits/${id}`, { method: 'DELETE' })
    fetchProduits()
    setDeleting(null)
  }

  const handleToggleActif = async (produit: Produit) => {
    await fetch(`/api/admin/produits/${produit.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...produit, actif: !produit.actif }),
    })
    fetchProduits()
  }

  // Définition de la structure de la grille pour cohérence
  const gridLayout = "60px 2fr 1fr 1fr 100px 80px 120px"

  return (
    <div style={{ padding: '48px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
        <div>
          <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
            Catalogue
          </p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'var(--dark)' }}>
            Produits ({produits.length})
          </h1>
        </div>
        <Link
          href="/admin/produits/nouveau"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'var(--dark)',
            color: 'var(--gold)',
            padding: '14px 28px',
            textDecoration: 'none',
            fontSize: '10px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-sans)',
          }}
        >
          + Ajouter un produit
        </Link>
      </div>

      {/* Table */}
      {loading ? (
        <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Chargement...</p>
      ) : (
        <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)', overflow: 'hidden' }}>
          {/* En-têtes */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: gridLayout,
              gap: '16px',
              padding: '14px 20px',
              background: 'var(--dark)',
              fontSize: '9px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.5)',
              alignItems: 'center'
            }}
          >
            <span>Image</span>
            <span>Produit</span>
            <span>Catégorie</span>
            <span>Prix</span>
            <span>Stock</span>
            <span>Statut</span>
            <span>Actions</span>
          </div>

          {/* Lignes */}
          {produits.map((produit, i) => (
            <div
              key={produit.id}
              style={{
                display: 'grid',
                gridTemplateColumns: gridLayout,
                gap: '16px',
                padding: '12px 20px',
                borderBottom: '1px solid rgba(201,169,110,0.08)',
                alignItems: 'center',
                background: i % 2 === 0 ? 'white' : '#FDFAF6',
              }}
            >
              {/* Image miniature */}
              <div style={{ width: '45px', height: '45px', background: '#f0f0f0', overflow: 'hidden', borderRadius: '2px' }}>
                {produit.image ? (
                  <img 
                    src={produit.image} 
                    alt={produit.nom} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', color: '#ccc' }}>N/A</div>
                )}
              </div>

              {/* Nom */}
              <div>
                <p style={{ fontSize: '14px', fontFamily: 'var(--font-serif)', color: 'var(--dark)', marginBottom: '2px' }}>
                  {produit.nom}
                </p>
                {produit.badge && (
                  <span style={{ fontSize: '8px', letterSpacing: '1px', textTransform: 'uppercase', background: 'var(--gold)', color: 'var(--dark)', padding: '2px 6px' }}>
                    {produit.badge}
                  </span>
                )}
              </div>

              {/* Catégorie */}
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{produit.categorie}</span>

              {/* Prix */}
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', color: 'var(--dark)', fontWeight: 500 }}>
                {formatPrix(produit.prix)}
              </span>

              {/* Stock */}
              <span
                style={{
                  fontSize: '13px',
                  color: produit.stock > 10 ? '#2E7D32' : '#C62828',
                  fontWeight: 500,
                }}
              >
                {produit.stock}
              </span>

              {/* Statut toggle */}
              <button
                onClick={() => handleToggleActif(produit)}
                style={{
                  padding: '4px 10px',
                  background: produit.actif ? 'rgba(46,125,50,0.1)' : 'rgba(198,40,40,0.1)',
                  border: `1px solid ${produit.actif ? 'rgba(46,125,50,0.3)' : 'rgba(198,40,40,0.3)'}`,
                  color: produit.actif ? '#2E7D32' : '#C62828',
                  fontSize: '9px',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {produit.actif ? 'Actif' : 'Inactif'}
              </button>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <Link
                  href={`/admin/produits/${produit.id}`}
                  style={{
                    padding: '6px 12px',
                    background: 'var(--dark)',
                    color: 'var(--gold)',
                    textDecoration: 'none',
                    fontSize: '10px',
                    letterSpacing: '1px',
                  }}
                >
                  Éditer
                </Link>
                <button
                  onClick={() => handleDelete(produit.id, produit.nom)}
                  disabled={deleting === produit.id}
                  style={{
                    padding: '6px 10px',
                    background: 'rgba(198,40,40,0.1)',
                    border: '1px solid rgba(198,40,40,0.2)',
                    color: '#C62828',
                    fontSize: '10px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}