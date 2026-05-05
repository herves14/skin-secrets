'use client'

import React from 'react'
import Link from 'next/link'

// ─── DONNÉES DES SOINS ──────────────────────────────────
// Assure-toi que tes images sont bien dans public/soins/
const SOINS = [
  {
    id: 'microneedling',
    titre: 'Microneedling',
    description: 'Une technique de régénération cellulaire profonde pour traiter les cicatrices, les pores dilatés et raffermir le grain de peau via des micro-perforations contrôlées.',
    image: '/soins/microneedling.jpg',
    duree: '60 min',
  },
  {
    id: 'bb-glow',
    titre: 'BB Glow',
    description: 'Le secret d’un teint de porcelaine permanent. Ce soin unifie le teint, camoufle les imperfections et apporte un éclat instantané durable.',
    image: '/soins/bbglow.jpg',
    duree: '75 min',
  },
  {
    id: 'dermaplaning',
    titre: 'Derma Planing',
    description: 'Une exfoliation mécanique qui élimine les cellules mortes et le duvet du visage pour une peau d’une douceur incomparable et une meilleure absorption des soins.',
    image: '/soins/dermaplaning.jpg',
    duree: '45 min',
  },
  {
    id: 'peeling-zena',
    titre: 'Peeling au Zena',
    description: 'Un peeling naturel aux algues marines permettant une desquamation profonde pour traiter l’acné, les taches pigmentaires et les irrégularités.',
    image: '/soins/zena.jpg',
    duree: '60 min',
  },
  {
    id: 'soin-visage',
    titre: 'Soin du Visage Signature',
    description: 'Un rituel complet de nettoyage, d’extraction et d’hydratation profonde adapté précisément aux besoins spécifiques de votre épiderme.',
    image: '/soins/visage.jpg',
    duree: '90 min',
  },
  {
    id: 'gommage-sona',
    titre: 'Gommage Corporel au Sona',
    description: 'Une expérience sensorielle unique combinant exfoliation intense et chaleur pour purifier le corps et libérer les tensions musculaires.',
    image: '/soins/sona.jpg',
    duree: '60 min',
  },
  {
    id: 'microblading',
    titre: 'Microblading',
    description: 'Pigmentation manuelle poil par poil pour redessiner vos sourcils de manière ultra-naturelle et harmoniser les traits de votre visage.',
    image: '/soins/microblading.jpg',
    duree: '120 min',
  }
]

export default function SoinsPage() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', fontFamily: 'var(--font-sans)', color: 'var(--dark)' }}>
      
      {/* Header de la page */}
      <header style={{ 
        background: 'var(--dark)', 
        padding: '140px 20px 100px', 
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Effet de texture subtil en arrière-plan */}
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          opacity: 0.1, 
          background: 'url("/pattern.png")',
          backgroundSize: '200px'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ color: 'var(--gold)', letterSpacing: '6px', textTransform: 'uppercase', fontSize: '11px', marginBottom: '20px' }}>
            Menu Prestige
          </p>
          <h1 style={{ 
            fontFamily: 'var(--font-serif)', 
            color: 'white', 
            fontSize: 'clamp(38px, 6vw, 64px)', 
            fontWeight: 300,
            lineHeight: 1.1,
            marginBottom: '30px'
          }}>
            L'Excellence du <span style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Soin</span>
          </h1>
          <div style={{ width: '80px', height: '1px', background: 'var(--gold)', margin: '0 auto' }} />
        </div>
      </header>

      {/* Grille des Soins */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '40px' 
        }}>
          {SOINS.map((soin) => (
            <div 
              key={soin.id}
              style={{
                background: 'white',
                border: '1px solid rgba(201,169,110,0.1)',
                transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 4px 20px rgba(0,0,0,0.03)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px)'
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.08)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.03)'
              }}
            >
              {/* Image avec Overlay Durée */}
              <div style={{ width: '100%', height: '300px', overflow: 'hidden', position: 'relative' }}>
                <img 
                  src={soin.image} 
                  alt={soin.titre}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                />
                <div style={{ 
                  position: 'absolute', 
                  bottom: '20px', 
                  right: '20px', 
                  background: 'rgba(255,255,255,0.95)', 
                  backdropFilter: 'blur(4px)',
                  padding: '7px 15px', 
                  fontSize: '10px', 
                  letterSpacing: '1.5px',
                  fontWeight: 600,
                  color: 'var(--dark)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}>
                  {soin.duree}
                </div>
              </div>

              {/* Contenu Texte */}
              <div style={{ padding: '40px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ 
                  fontFamily: 'var(--font-serif)', 
                  fontSize: '26px', 
                  marginBottom: '18px',
                  fontWeight: 400
                }}>
                  {soin.titre}
                </h3>
                <p style={{ 
                  fontSize: '15px', 
                  lineHeight: '1.8', 
                  color: '#555', 
                  marginBottom: '35px',
                  flexGrow: 1,
                  fontWeight: 300
                }}>
                  {soin.description}
                </p>
                
                <Link 
                  href={`/reservation?service=${soin.id}`}
                  style={{
                    display: 'inline-block',
                    padding: '12px 0',
                    borderBottom: '2px solid var(--gold)',
                    color: 'var(--dark)',
                    textDecoration: 'none',
                    fontSize: '12px',
                    letterSpacing: '2.5px',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    width: 'fit-content',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  Réserver ce soin
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / CTA Final */}
      <footer style={{ 
        background: 'var(--dark)', 
        padding: '100px 20px', 
        textAlign: 'center', 
        color: 'white',
        position: 'relative'
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 300, marginBottom: '35px', lineHeight: 1.3 }}>
            Une hésitation sur le choix de votre soin ?
          </h2>
          <Link 
            href="/diagnostic"
            style={{ 
              display: 'inline-block',
              color: 'var(--gold)', 
              border: '1px solid var(--gold)', 
              padding: '20px 45px', 
              textDecoration: 'none',
              fontSize: '12px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontWeight: 600,
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--gold)'
              e.currentTarget.style.color = 'var(--dark)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--gold)'
            }}
          >
            Faire mon diagnostic gratuit
          </Link>
        </div>
      </footer>
    </div>
  )
}