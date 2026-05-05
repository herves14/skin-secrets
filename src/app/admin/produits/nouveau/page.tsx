import ProduitForm from '@/components/admin/ProduitForm'

export default function NouveauProduitPage() {
  return (
    <div style={{ padding: '48px' }}>
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
          Catalogue
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'var(--dark)' }}>
          Nouveau Produit
        </h1>
      </div>
      <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)', padding: '40px', maxWidth: '800px' }}>
        <ProduitForm mode="create" />
      </div>
    </div>
  )
}