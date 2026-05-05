export default function PromoBar() {
  return (
    <div
      style={{
        background: 'var(--dark)',
        color: 'var(--gold-light)',
        textAlign: 'center',
        fontSize: '12px',
        letterSpacing: '2px',
        padding: '10px 20px',
        fontWeight: 300,
        textTransform: 'uppercase',
        fontFamily: 'var(--font-sans)',
      }}
    >
      ✦ Livraison offerte dès 49€ d'achat &nbsp;|&nbsp; NOUVEAU — Paiement 3× sans frais à partir de 50€ ✦
    </div>
  )
}