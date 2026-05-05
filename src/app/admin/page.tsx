'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ produits: 0, actifs: 0, inactifs: 0 })

  useEffect(() => {
    fetch('/api/admin/produits')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setStats({
            produits: data.length,
            actifs: data.filter((p: any) => p.actif).length,
            inactifs: data.filter((p: any) => !p.actif).length,
          })
        }
      })
  }, [])

  return (
    <div style={{ padding: '48px' }}>
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
          Tableau de bord
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'var(--dark)' }}>
          Bonjour, Admin 👋
        </h1>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '48px' }}>
        {[
          { label: 'Total Produits', value: stats.produits, icon: '⬥', color: 'var(--gold)' },
          { label: 'Produits Actifs', value: stats.actifs, icon: '◉', color: '#2E7D32' },
          { label: 'Produits Inactifs', value: stats.inactifs, icon: '◈', color: '#C62828' },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'white',
              border: '1px solid rgba(201,169,110,0.15)',
              padding: '28px',
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
            }}
          >
            <div style={{ fontSize: '32px', color: stat.color }}>{stat.icon}</div>
            <div>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '40px', fontWeight: 300, color: 'var(--dark)', lineHeight: 1 }}>
                {stat.value}
              </p>
              <p style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions rapides */}
      <div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 400, color: 'var(--dark)', marginBottom: '20px' }}>
          Actions rapides
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
          {[
            { label: 'Ajouter un produit', href: '/admin/produits/nouveau', icon: '+', desc: 'Créer une nouvelle fiche produit' },
            { label: 'Voir tous les produits', href: '/admin/produits', icon: '⬥', desc: 'Gérer le catalogue complet' },
            { label: 'Voir les commandes', href: '/admin/commandes', icon: '✦', desc: 'Suivre les commandes WhatsApp' },
            { label: 'Voir le site', href: '/', icon: '◈', desc: 'Aperçu du site client' },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '20px 24px',
                background: 'white',
                border: '1px solid rgba(201,169,110,0.15)',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              <span style={{ fontSize: '24px', color: 'var(--gold)', flexShrink: 0 }}>{action.icon}</span>
              <div>
                <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)', marginBottom: '4px' }}>
                  {action.label}
                </p>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300 }}>
                  {action.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}