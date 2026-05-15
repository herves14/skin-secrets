'use client'

export default function PromoBar() {
  const message = "✦ Livraison offerte dès 30000FRCFRA d'achat  |  NOUVEAU — Paiement 3× sans frais à partir de 50000FRCFA ✦"

  return (
    <div
      style={{
        background: 'var(--dark)',
        color: 'var(--gold-light)',
        fontSize: '11px', // Légèrement réduit pour maximiser l'élégance
        letterSpacing: '2px',
        padding: '10px 0', // Padding vertical pur
        fontWeight: 300,
        textTransform: 'uppercase',
        fontFamily: 'var(--font-sans)',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
        borderBottom: '1px solid rgba(201,169,110,0.1)',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      {/* Injection des styles de l'animation CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .marquee-content {
          display: inline-flex;
          white-space: nowrap;
          padding-left: 50%;
          animation: marquee 25s linear infinite;
        }
        /* Sur grand écran, on fige le texte au centre sans défilement inutile */
        @media (min-width: 768px) {
          .marquee-content {
            animation: none;
            padding-left: 0;
            width: 100%;
            justify-content: center;
          }
          .marquee-duplicate {
            display: none !important;
          }
        }
      `}} />

      {/* Structure du texte dupliquée pour l'effet infini transparent */}
      <div className="marquee-content" style={{ gap: '4ch' }}>
        <span>{message}</span>
        {/* Le duplicata prend le relais dès que le premier sort de l'écran sur mobile */}
        <span className="marquee-duplicate" aria-hidden="true" style={{ color: 'var(--gold-light)' }}>
          {message}
        </span>
      </div>
    </div>
  )
}