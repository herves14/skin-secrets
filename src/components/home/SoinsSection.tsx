'use client'

import React from 'react'
import Link from 'next/link'

const PREVIEW_SOINS = [
  {
    titre: 'Microneedling',
    description: 'Régénération cellulaire profonde pour un grain de peau parfait.',
    image: '/soins/microneedling.jpg',
  },
  {
    titre: 'BB Glow',
    description: 'Le secret d’un teint de porcelaine éclatant et unifié.',
    image: '/soins/bbglow.jpg',
  },
  {
    titre: 'Peeling au Zena',
    description: 'Traitement naturel aux algues pour une peau neuve.',
    image: '/soins/zena.jpg',
  },
]

export default function SoinsPreview() {
  return (
    <section style={{ padding: '100px 60px', background: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header de la section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
          <div>
            <p style={{ color: 'var(--gold)', letterSpacing: '5px', textTransform: 'uppercase', fontSize: '10px', marginBottom: '14px' }}>
              Nos Expertises
            </p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--dark)', fontWeight: 300, lineHeight: 1.2 }}>
              Soins <span style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Signature</span>
            </h2>
          </div>
          
          <Link 
            href="/soins" 
            style={{ 
              color: 'var(--dark)', 
              textDecoration: 'none', 
              fontSize: '11px', 
              letterSpacing: '2px', 
              textTransform: 'uppercase', 
              borderBottom: '1px solid var(--gold)',
              paddingBottom: '5px',
              fontWeight: 600
            }}
          >
            Découvrir la carte →
          </Link>
        </div>

        {/* Grille de preview */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '30px' 
        }}>
          {PREVIEW_SOINS.map((soin, i) => (
            <div key={i} style={{ group: 'true', cursor: 'pointer' }}>
              <div style={{ 
                height: '400px', 
                overflow: 'hidden', 
                marginBottom: '20px',
                position: 'relative'
              }}>
                <img 
                  src={soin.image} 
                  alt={soin.titre}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', marginBottom: '10px', color: 'var(--dark)' }}>
                {soin.titre}
              </h3>
              <p style={{ fontSize: '14px', color: '#888', lineHeight: 1.6, fontWeight: 300 }}>
                {soin.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bouton mobile uniquement (si besoin) ou CTA secondaire */}
        <div style={{ marginTop: '60px', textAlign: 'center' }}>
           <Link 
            href="/reservation"
            style={{
              display: 'inline-block',
              background: 'var(--dark)',
              color: 'var(--gold)',
              padding: '18px 45px',
              fontSize: '11px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontWeight: 600,
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            Réserver un rendez-vous
          </Link>
        </div>
      </div>
    </section>
  )
}