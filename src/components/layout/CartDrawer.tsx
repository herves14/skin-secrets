'use client'

import { useCartStore } from '@/store/cartStore'
import { useRouter } from 'next/navigation'

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantite,
    getTotal,
    getWhatsAppMessage,
    getCount,
  } = useCartStore()

  const router = useRouter()
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

  const handleWhatsApp = () => {
    if (items.length === 0) return
    const message = getWhatsAppMessage()
    const url = `https://wa.me/${whatsappNumber}?text=${message}`
    window.open(url, '_blank')
  }

  const handleVoirPanier = () => {
    closeCart()
    router.push('/panier')
  }

  return (
    <>
      {/* Overlay — Version Tailwind responsive avec floutage */}
      {isOpen && (
        <div
          onClick={closeCart}
          className="fixed inset-0 bg-[#1a1614]/50 backdrop-blur-[4px]"
          style={{ zIndex: 1998 }}
        />
      )}

      {/* Drawer — Corrigé pour le Responsive mobile */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:max-w-[420px] shadow-[-20px_0_60px_rgba(0,0,0,0.15)] flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)]`}
        style={{
          background: 'var(--cream)',
          zIndex: 1999,
          fontFamily: 'var(--font-sans)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '28px 28px 20px',
            borderBottom: '1px solid rgba(201,169,110,0.2)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <p style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>
              Mon panier
            </p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 400, color: 'var(--dark)' }}>
              {getCount()} article{getCount() > 1 ? 's' : ''}
            </h2>
          </div>
          <button
            onClick={closeCart}
            style={{
              background: 'none',
              border: '1px solid rgba(201,169,110,0.3)',
              width: '36px',
              height: '36px',
              cursor: 'pointer',
              fontSize: '18px',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', paddingTop: '60px' }}>
              <p style={{ fontSize: '40px', marginBottom: '16px' }}>🛍️</p>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                Votre panier est vide
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300 }}>
                Découvrez nos produits et ajoutez vos favoris
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.produit.id}
                style={{
                  display: 'flex',
                  gap: '16px',
                  padding: '16px 0',
                  borderBottom: '1px solid rgba(201,169,110,0.1)',
                }}
              >
                {/* Visual produit */}
                <div
                  style={{
                    width: '70px',
                    height: '80px',
                    background: 'linear-gradient(135deg, #F5EED8, #C9A96E)',
                    flexShrink: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--dark)',
                    textAlign: 'center',
                    padding: '8px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Reflet */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: '10%',
                    width: '20%',
                    height: '100%',
                    background: 'rgba(255,255,255,0.25)',
                    borderRadius: '50%',
                  }} />
                  <span style={{ fontSize: '9px', fontWeight: 600, letterSpacing: '1px', lineHeight: 1.2, zIndex: 1 }}>
                    BISMID
                  </span>
                  <span style={{ fontSize: '8px', fontStyle: 'italic', fontWeight: 300, letterSpacing: '0.5px', zIndex: 1 }}>
                    Brillance
                  </span>
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '15px',
                      fontWeight: 400,
                      color: 'var(--dark)',
                      marginBottom: '4px',
                      lineHeight: 1.3,
                    }}
                  >
                    {item.produit.nom}
                  </h3>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                    {item.produit.categorie}
                  </p>

                  {/* Quantité + Prix */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        onClick={() => updateQuantite(item.produit.id, item.quantite - 1)}
                        style={{
                          width: '26px', height: '26px',
                          border: '1px solid rgba(201,169,110,0.4)',
                          background: 'none',
                          cursor: 'pointer',
                          fontSize: '14px',
                          color: 'var(--text)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        −
                      </button>
                      <span style={{ fontSize: '13px', fontWeight: 500, minWidth: '20px', textAlign: 'center' }}>
                        {item.quantite}
                      </span>
                      <button
                        onClick={() => updateQuantite(item.produit.id, item.quantite + 1)}
                        style={{
                          width: '26px', height: '26px',
                          border: '1px solid rgba(201,169,110,0.4)',
                          background: 'none',
                          cursor: 'pointer',
                          fontSize: '14px',
                          color: 'var(--text)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        +
                      </button>
                    </div>
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '17px', fontWeight: 500, color: 'var(--dark)' }}>
                      {(item.produit.prix * item.quantite).toFixed(2)}€
                    </span>
                  </div>
                </div>

                {/* Supprimer */}
                <button
                  onClick={() => removeItem(item.produit.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    fontSize: '16px',
                    alignSelf: 'flex-start',
                    padding: '4px',
                    transition: 'color 0.2s',
                  }}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            style={{
              padding: '20px 28px 28px',
              borderTop: '1px solid rgba(201,169,110,0.2)',
              background: 'var(--cream)',
            }}
          >
            {/* Total */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
                padding: '16px',
                background: 'var(--cream-deep)',
                border: '1px solid rgba(201,169,110,0.2)',
              }}
            >
              <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Total
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 500, color: 'var(--dark)' }}>
                {getTotal().toFixed(2)}€
              </span>
            </div>

            {/* Bouton WhatsApp */}
            <button
              onClick={handleWhatsApp}
              style={{
                width: '100%',
                padding: '16px',
                background: '#25D366',
                color: 'white',
                border: 'none',
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                marginBottom: '10px',
                transition: 'background 0.2s',
              }}
            >
              <span style={{ fontSize: '18px' }}>📲</span>
              Commander via WhatsApp
            </button>

            {/* Voir panier complet */}
            <button
              onClick={handleVoirPanier}
              style={{
                width: '100%',
                padding: '13px',
                background: 'none',
                color: 'var(--text-muted)',
                border: '1px solid rgba(201,169,110,0.3)',
                fontSize: '10px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Voir le panier complet
            </button>

            <p style={{ fontSize: '10px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '12px', lineHeight: 1.6 }}>
              Vous serez redirigé vers WhatsApp pour finaliser votre commande avec notre équipe.
            </p>
          </div>
        )}
      </div>
    </>
  )
}