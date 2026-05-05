'use client'

import { useCartStore } from '@/store/cartStore'
import { formatPrix } from '@/lib/format'
import Link from 'next/link'

export default function PanierPage() {
  const {
    items,
    removeItem,
    updateQuantite,
    getTotal,
    getCount,
    getWhatsAppMessage,
    clearCart,
  } = useCartStore()

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

  const handleWhatsApp = () => {
    if (items.length === 0) return
    const message = getWhatsAppMessage()
    const url = `https://wa.me/${whatsappNumber}?text=${message}`
    window.open(url, '_blank')
  }

  if (items.length === 0) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-sans)',
          gap: '20px',
          padding: '60px',
        }}
      >
        <p style={{ fontSize: '60px' }}>🛍️</p>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '36px',
            fontWeight: 300,
            color: 'var(--dark)',
          }}
        >
          Votre panier est vide
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
          Découvrez nos produits et ajoutez vos favoris
        </p>
        <Link
          href="/boutique"
          style={{
            background: 'var(--dark)',
            color: 'var(--gold)',
            padding: '14px 36px',
            textDecoration: 'none',
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginTop: '10px',
          }}
        >
          Voir la boutique
        </Link>
      </div>
    )
  }

  return (
    <div
      style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '60px 40px',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '10px',
          }}
        >
          Récapitulatif
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '42px',
            fontWeight: 300,
            color: 'var(--dark)',
          }}
        >
          Mon Panier{' '}
          <span style={{ fontSize: '20px', color: 'var(--text-muted)' }}>
            ({getCount()} article{getCount() > 1 ? 's' : ''})
          </span>
        </h1>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: '48px',
          alignItems: 'start',
        }}
      >
        {/* Liste articles */}
        <div>
          {items.map((item) => (
            <div
              key={item.produit.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '90px 1fr auto',
                gap: '24px',
                padding: '28px 0',
                borderBottom: '1px solid rgba(201,169,110,0.15)',
                alignItems: 'center',
              }}
            >
              {/* Visuel produit */}
              <div
                style={{
                  width: '90px',
                  height: '110px',
                  background:
                    'linear-gradient(135deg, #F5EED8 0%, #C9A96E 60%, #8B6914 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '5%',
                    left: '10%',
                    width: '18%',
                    height: '85%',
                    background: 'rgba(255,255,255,0.25)',
                    borderRadius: '50%',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '9px',
                    fontWeight: 600,
                    color: '#5C3D1E',
                    textAlign: 'center',
                    letterSpacing: '1px',
                    lineHeight: 1.4,
                    zIndex: 1,
                  }}
                >
                  BISMID
                  <br />
                  <em style={{ fontWeight: 300 }}>Brillance</em>
                </span>
              </div>

              {/* Info */}
              <div>
                <p
                  style={{
                    fontSize: '9px',
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    marginBottom: '6px',
                  }}
                >
                  {item.produit.categorie}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '20px',
                    fontWeight: 400,
                    color: 'var(--dark)',
                    marginBottom: '8px',
                    lineHeight: 1.2,
                  }}
                >
                  {item.produit.nom}
                </h3>
                <p
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-muted)',
                    marginBottom: '16px',
                    fontWeight: 300,
                  }}
                >
                  Prix unitaire : {formatPrix(item.produit.prix)}
                </p>

                {/* Quantité */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
                  <button
                    onClick={() =>
                      updateQuantite(item.produit.id, item.quantite - 1)
                    }
                    style={{
                      width: '36px',
                      height: '36px',
                      border: '1px solid rgba(201,169,110,0.4)',
                      background: 'none',
                      cursor: 'pointer',
                      fontSize: '18px',
                      color: 'var(--text)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      width: '48px',
                      textAlign: 'center',
                      fontSize: '15px',
                      fontWeight: 500,
                      border: '1px solid rgba(201,169,110,0.4)',
                      borderLeft: 'none',
                      borderRight: 'none',
                      height: '36px',
                      lineHeight: '36px',
                      color: 'var(--dark)',
                    }}
                  >
                    {item.quantite}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantite(item.produit.id, item.quantite + 1)
                    }
                    style={{
                      width: '36px',
                      height: '36px',
                      border: '1px solid rgba(201,169,110,0.4)',
                      background: 'none',
                      cursor: 'pointer',
                      fontSize: '18px',
                      color: 'var(--text)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Prix + supprimer */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  gap: '16px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '22px',
                    fontWeight: 500,
                    color: 'var(--dark)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatPrix(item.produit.prix * item.quantite)}
                </span>
                <button
                  onClick={() => removeItem(item.produit.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    textDecoration: 'underline',
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}

          {/* Vider panier */}
          <div style={{ marginTop: '24px' }}>
            <button
              onClick={clearCart}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-sans)',
                textDecoration: 'underline',
              }}
            >
              Vider le panier
            </button>
          </div>
        </div>

        {/* Récapitulatif commande */}
        <div
          style={{
            background: 'var(--cream-deep)',
            border: '1px solid rgba(201,169,110,0.2)',
            padding: '32px',
            position: 'sticky',
            top: '100px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '22px',
              fontWeight: 400,
              color: 'var(--dark)',
              marginBottom: '28px',
              paddingBottom: '16px',
              borderBottom: '1px solid rgba(201,169,110,0.2)',
            }}
          >
            Récapitulatif
          </h2>

          {/* Lignes articles */}
          {items.map((item) => (
            <div
              key={item.produit.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '12px',
                gap: '12px',
              }}
            >
              <span
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  lineHeight: 1.5,
                  flex: 1,
                }}
              >
                {item.produit.nom}{' '}
                <span style={{ color: 'var(--gold)' }}>×{item.quantite}</span>
              </span>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--dark)',
                  whiteSpace: 'nowrap',
                }}
              >
                {formatPrix(item.produit.prix * item.quantite)}
              </span>
            </div>
          ))}

          {/* Total */}
          <div
            style={{
              borderTop: '1px solid rgba(201,169,110,0.2)',
              marginTop: '20px',
              paddingTop: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '28px',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              Total
            </span>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '28px',
                fontWeight: 500,
                color: 'var(--dark)',
              }}
            >
              {formatPrix(getTotal())}
            </span>
          </div>

          {/* Bouton WhatsApp */}
          <button
            onClick={handleWhatsApp}
            style={{
              width: '100%',
              padding: '18px',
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
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <span style={{ fontSize: '20px' }}>📲</span>
            Commander via WhatsApp
          </button>

          <Link
            href="/boutique"
            style={{
              display: 'block',
              width: '100%',
              padding: '14px',
              background: 'none',
              color: 'var(--text-muted)',
              border: '1px solid rgba(201,169,110,0.3)',
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              textAlign: 'center',
              marginBottom: '20px',
            }}
          >
            Continuer mes achats
          </Link>

          {/* Note */}
          <div
            style={{
              background: 'rgba(201,169,110,0.08)',
              border: '1px solid rgba(201,169,110,0.2)',
              padding: '16px',
              borderRadius: '2px',
            }}
          >
            <p
              style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
                textAlign: 'center',
              }}
            >
              📲 En cliquant sur <strong>Commander via WhatsApp</strong>,
              vous serez redirigé vers WhatsApp avec votre commande
              pré-remplie. Notre équipe vous communiquera le numéro
              de dépôt pour effectuer votre paiement.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}