'use client'

import Link from 'next/link'
import SectionHeader from './SectionHeader'

const gammes = [
  {
    nom: 'Anti-Taches',
    href: '/boutique?gamme=Anti-Taches',
    bg: 'linear-gradient(135deg, #C9A96E, #E8D5B0)',
    image: '/images/gammes/anti-taches.jpg',
  },
  {
    nom: 'Lissage & Fermeté',
    href: '/boutique?gamme=Lissage',
    bg: 'linear-gradient(135deg, #D4A0C8, #EED0E8)',
    image: '/images/gammes/lissage-fermete.jpg',
  },
  {
    nom: 'Anti-Imperfections',
    href: '/boutique?gamme=Anti-Imperfections',
    bg: 'linear-gradient(135deg, #A0C4A0, #C8E0C8)',
    image: '/images/gammes/anti-imperfections.jpg',
  },
  {
    nom: 'Éclat & Douceur',
    href: '/boutique?gamme=Eclat',
    bg: 'linear-gradient(135deg, #A0C0D8, #C8E0F0)',
    image: '/images/gammes/eclat-douceur.jpg',
  },
  {
    nom: 'Protection Solaire',
    href: '/boutique?gamme=Protection Solaire',
    bg: 'linear-gradient(135deg, #D8A080, #F0C8A0)',
    image: '/images/gammes/protection-solaire.jpg',
  },
  {
    nom: 'Peaux Déshydratées',
    href: '/boutique?gamme=Peaux Deshydratees',
    bg: 'linear-gradient(135deg, #C0C0A0, #E0E0C0)',
    image: '/images/gammes/peaux-deshydratees.jpg',
  },
  {
    nom: 'Peaux Très Sèches',
    href: '/boutique?gamme=Peaux Tres Seches',
    bg: 'linear-gradient(135deg, #D0B0A0, #E8D0C0)',
    image: '/images/gammes/peaux-tres-seches.jpg',
  },
]

export default function GammesSection() {
  return (
    <section style={{ background: 'var(--dark)', padding: '80px 60px' }}>
      <SectionHeader
        eyebrow="Notre expertise"
        title="Gammes Adaptées à Chaque Peau"
        subtitle="Composez votre routine sur-mesure"
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
          gap: '18px',
          marginTop: '8px',
        }}
      >
        {gammes.map((g) => (
          <Link key={g.nom} href={g.href} style={{ textDecoration: 'none' }}>
            <div
              className="gamme-card"
              style={{
                aspectRatio: '3/4',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
              }}
            >
              {/* Image avec fallback gradient */}
              <div
                className="gamme-bg"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: g.bg,
                  backgroundImage: `url(${g.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: 'transform 0.6s ease',
                }}
              />

              {/* Overlay dégradé */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(0deg, rgba(26,22,20,0.88) 0%, rgba(26,22,20,0.15) 60%, transparent 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '20px 16px',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '17px',
                    fontWeight: 400,
                    color: 'white',
                    marginBottom: '6px',
                    lineHeight: 1.2,
                  }}
                >
                  {g.nom}
                </p>
                <span
                  style={{
                    fontSize: '9px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  Découvrir →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        .gamme-card:hover .gamme-bg {
          transform: scale(1.07);
        }
      `}</style>
    </section>
  )
}