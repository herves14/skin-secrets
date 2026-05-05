import Link from 'next/link'
import SectionHeader from './SectionHeader'

export default function ExpertiseSection() {
  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: '580px',
      }}
    >
      {/* Visuel 3D */}
      <div
        style={{
          background: 'linear-gradient(135deg, #3D2C1E 0%, #6B4F3A 50%, #C9A96E 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          perspective: '1200px',
        }}
      >
        <div
          style={{
            width: '320px',
            height: '320px',
            position: 'relative',
            transformStyle: 'preserve-3d',
            animation: 'floatRotate 10s ease-in-out infinite',
          }}
        >
          {/* Produit principal */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -60%) translateZ(40px)',
              width: '82px',
              height: '180px',
              background: 'linear-gradient(160deg, #F5EED8 0%, #C9A96E 60%, #8B6914 100%)',
              borderRadius: '4px',
              boxShadow: '6px 12px 30px rgba(0,0,0,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'absolute', top: '8%', left: '12%', width: '20%', height: '80%', background: 'rgba(255,255,255,0.3)', borderRadius: '50%' }} />
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '9px', fontWeight: 600, color: '#5C3D1E', textAlign: 'center', letterSpacing: '1px', zIndex: 1, lineHeight: 1.4 }}>
              BISMID<br /><em style={{ fontWeight: 300 }}>Brillance</em>
            </span>
          </div>

          {/* Produit gauche */}
          <div
            style={{
              position: 'absolute',
              left: '8%',
              top: '50%',
              transform: 'translateY(-50%) translateZ(-20px) rotateY(20deg)',
              width: '58px',
              height: '130px',
              background: 'linear-gradient(160deg, #F0D0C8 0%, #C87060 60%, #8B3020 100%)',
              borderRadius: '4px',
              boxShadow: '4px 8px 20px rgba(0,0,0,0.3)',
            }}
          />

          {/* Produit droit */}
          <div
            style={{
              position: 'absolute',
              right: '5%',
              top: '50%',
              transform: 'translateY(-50%) translateZ(0px) rotateY(-20deg)',
              width: '52px',
              height: '148px',
              background: 'linear-gradient(160deg, #D0B8E8 0%, #8060A8 60%, #4030A0 100%)',
              borderRadius: '28px 28px 4px 4px',
              boxShadow: '-4px 8px 20px rgba(0,0,0,0.3)',
            }}
          />

          {/* Produit devant */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '4%',
              transform: 'translateX(-50%) translateZ(60px)',
              width: '48px',
              height: '108px',
              background: 'linear-gradient(160deg, #C8D8C0 0%, #789870 60%, #486040 100%)',
              borderRadius: '4px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
            }}
          />
        </div>

        <style>{`
          @keyframes floatRotate {
            0%, 100% { transform: rotateY(-15deg) rotateX(5deg); }
            50% { transform: rotateY(15deg) rotateX(-5deg); }
          }
        `}</style>
      </div>

      {/* Texte */}
      <div
        style={{
          background: 'var(--cream)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 60px',
        }}
      >
        <SectionHeader
          eyebrow="Notre approche"
          title="L'Expertise Skincare pour chaque nuance de peau"
          center={false}
        />
        <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'var(--text-muted)', fontWeight: 300, marginBottom: '14px', fontFamily: 'var(--font-sans)' }}>
          BRILLANCE SKIN, c'est une marque de cosmétiques avec une approche inédite des soins de la peau,
          prenant en compte les spécificités de chaque phototype, de 1 (peau très claire) à 6 (peau foncée).
        </p>
        <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'var(--text-muted)', fontWeight: 300, marginBottom: '14px', fontFamily: 'var(--font-sans)' }}>
          Des formules uniques conçues pour sublimer toutes les carnations, des peaux noires, mates et métissées
          aux peaux claires, avec des actifs brevetés qui agissent en harmonie avec naturalité.
        </p>
        <Link
          href="/boutique"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: 'var(--dark)',
            textDecoration: 'none',
            borderBottom: '1px solid var(--gold)',
            paddingBottom: '4px',
            marginTop: '10px',
            width: 'fit-content',
            fontFamily: 'var(--font-sans)',
            transition: 'gap 0.2s',
          }}
        >
          En savoir plus →
        </Link>
      </div>
    </section>
  )
}