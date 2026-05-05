'use client'

import Link from 'next/link'

const SKIN_TONES = [
  '/diagnostic/phototypeI.jpg',
  '/diagnostic/phototypeII.jpg',
  '/diagnostic/phototypeIII.jpg',
  '/diagnostic/phototypeIV.jpg',
  '/diagnostic/phototypeV.jpg',
  '/diagnostic/phototypeVI.jpg',
]

export default function DiagnosticSection() {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, var(--dark) 0%, var(--dark-mid) 100%)',
        padding: '80px 60px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '80px',
        alignItems: 'center',
      }}
    >
      {/* Texte */}
      <div>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px', fontFamily: 'var(--font-sans)' }}>
          Personnalisation
        </p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 300, color: 'white', marginBottom: '20px', lineHeight: 1.2 }}>
          Votre diagnostic en 2 minutes
        </h2>
        <div style={{ width: '56px', height: '1px', background: 'var(--gold)', marginBottom: '28px' }} />
        <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'rgba(255,255,255,0.55)', fontWeight: 300, marginBottom: '32px', fontFamily: 'var(--font-sans)' }}>
          Parce que chaque peau a ses besoins et que ces besoins méritent d'être traités
          avec le sérieux d'un laboratoire, découvrez votre routine sur-mesure.
        </p>

        <Link
          href="/diagnostic"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            border: '1px solid var(--gold)',
            color: 'var(--gold)',
            padding: '14px 32px',
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Faire mon diagnostic →
        </Link>
      </div>

      {/* Cercles tons de peau */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 70px)',
          gap: '14px',
          justifyContent: 'center',
          perspective: '800px',
          transform: 'rotateY(-8deg) rotateX(4deg)',
        }}
      >
        {SKIN_TONES.map((src, i) => (
  <Link key={i} href="/diagnostic" style={{ textDecoration: 'none' }}>
    <img
      src={src}
      alt={`Phototype ${i + 1}`}
      style={{
        width: '70px',
        height: '70px',
        borderRadius: '50%',
        objectFit: 'cover', // Très important pour ne pas déformer la photo
        boxShadow: '4px 8px 20px rgba(0,0,0,0.4)',
        cursor: 'pointer',
        border: '1px solid rgba(255,255,255,0.1)'
      }}
    />
  </Link>
  ))}
      </div>
    </section>
  )
}