'use client'

export default function BrandStrip() {
  const items = [
    'Made in France',
    'Actifs Avant-Garde',
    "95% Ingrédients Naturels",
    'Actifs Vegan',
    'Formules Brevetées',
    'Dermatologiquement Testé',
  ]

  const all = [...items, ...items]

  return (
    <>
      <style>{`
        @keyframes stripScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .strip-track {
          animation: stripScroll 22s linear infinite;
        }
      `}</style>

      <div
        style={{
          background: 'var(--cream-deep)',
          borderTop: '1px solid rgba(201,169,110,0.2)',
          borderBottom: '1px solid rgba(201,169,110,0.2)',
          overflow: 'hidden',
          padding: '14px 0',
        }}
      >
        <div
          className="strip-track"
          style={{
            display: 'flex',
            width: 'max-content',
          }}
        >
          {all.map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '0 44px',
                whiteSpace: 'nowrap',
                fontSize: '10px',
                letterSpacing: '3px',
                textTransform: 'uppercase' as const,
                color: 'var(--text-muted)',
                fontWeight: 400,
                fontFamily: 'var(--font-sans)',
                borderRight: '1px solid rgba(201,169,110,0.25)',
              }}
            >
              <span style={{ color: 'var(--gold)', fontSize: '12px' }}>⬥</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}