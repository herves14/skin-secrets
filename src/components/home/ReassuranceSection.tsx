'use client' 

const items = [
  {
    icon: '✦',
    title: 'Livraison Offerte',
    text: "À partir de 49 000 FCFA d'achat",
  },
  {
    icon: '◈',
    title: 'Fabrication Française',
    text: 'Produits pensés, fabriqués et contrôlés en France',
  },
  {
    icon: '◉',
    title: 'Livraison Internationale',
    text: 'Expédition partout en Afrique et dans le monde',
  },
  {
    icon: '❖',
    title: 'Programme Fidélité',
    text: 'Gagnez des points à échanger contre des réductions',
  },
]

export default function ReassuranceSection() {
  return (
    <div
      style={{
        background: 'var(--dark)',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        borderTop: '1px solid rgba(201,169,110,0.15)',
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            padding: '44px 28px',
            textAlign: 'center',
            borderRight: i < items.length - 1 ? '1px solid rgba(201,169,110,0.1)' : 'none',
          }}
        >
          <div
            style={{
              fontSize: '22px',
              color: 'var(--gold)',
              marginBottom: '14px',
            }}
          >
            {item.icon}
          </div>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '15px',
              fontWeight: 500,
              color: 'white',
              marginBottom: '8px',
            }}
          >
            {item.title}
          </p>
          <p
            style={{
              fontSize: '11px',
              color: 'rgba(255,255,255,0.38)',
              fontWeight: 300,
              lineHeight: 1.7,
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.3px',
            }}
          >
            {item.text}
          </p>
        </div>
      ))}
    </div>
  )
}