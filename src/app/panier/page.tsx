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
        className="px-6 py-16 md:py-24"
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-sans)',
          gap: '20px',
        }}
      >
        <p style={{ fontSize: '60px', margin: 0 }}>🛍️</p>
        <h1
          className="text-2xl md:text-4xl text-center"
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 300,
            color: 'var(--dark)',
            margin: 0,
          }}
        >
          Votre panier est vide
        </h1>
        <p className="text-sm text-center" style={{ color: 'var(--text-muted)', margin: 0 }}>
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
      className="px-4 py-10 sm:px-8 md:px-10 md:py-16"
      style={{
        maxWidth: '1100px',
        margin: '0 auto',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Header */}
      <div className="mb-8 md:mb-12">
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '10px',
            marginTop: 0,
          }}
        >
          Récapitulatif
        </p>
        <h1
          className="text-3xl md:text-4xl"
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 300,
            color: 'var(--dark)',
            margin: 0,
          }}
        >
          Mon Panier{' '}
          <span style={{ fontSize: '18px', color: 'var(--text-muted)' }}>
            ({getCount()} article{getCount() > 1 ? 's' : ''})
          </span>
        </h1>
      </div>

      {/* Grid Principal Responsive */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-12 items-start">
        
        {/* Liste articles */}
        <div>
          {items.map((item) => (
            <div
              key={item.produit.id}
              className="flex flex-col sm:grid sm:grid-cols-[90px_1fr_auto] gap-5 sm:gap-6 py-6 border-b border-[rgba(201,169,110,0.15)] relative"
            >
              {/* Conteneur Rangée Haute Mobile (Visuel + Infos principales) */}
              <div className="flex gap-4 sm:contents">
                {/* Visuel produit */}
                <div
                  style={{
                    width: '90px',
                    height: '110px',
                    background: 'linear-gradient(135deg, #F5EED8 0%, #C9A96E 60%, #8B6914 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    position: 'relative',
                    flexShrink: 0,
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
                    <em style={{ fontWeight: 300 }}>Skin Secrets</em>
                  </span>
                </div>

                {/* Infos produit */}
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontSize: '9px',
                      letterSpacing: '3px',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      marginBottom: '4px',
                      marginTop: 0,
                    }}
                  >
                    {item.produit.categorie}
                  </p>
                  <h3
                    className="text-lg md:text-xl truncate"
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontWeight: 400,
                      color: 'var(--dark)',
                      marginBottom: '6px',
                      lineHeight: 1.2,
                      marginTop: 0,
                    }}
                  >
                    {item.produit.nom}
                  </h3>
                  <p
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                      marginBottom: '12px',
                      fontWeight: 300,
                      marginTop: 0,
                    }}
                  >
                    Prix unitaire : {formatPrix(item.produit.prix)}
                  </p>

                  {/* Quantité (Visible ici sur PC, s'aligne bien sur mobile) */}
                  <div className="flex items-center gap-0">
                    <button
                      onClick={() => updateQuantite(item.produit.id, item.quantite - 1)}
                      style={{
                        width: '32px',
                        height: '32px',
                        border: '1px solid rgba(201,169,110,0.4)',
                        background: 'none',
                        cursor: 'pointer',
                        fontSize: '16px',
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
                        width: '40px',
                        textAlign: 'center',
                        fontSize: '14px',
                        fontWeight: 500,
                        border: '1px solid rgba(201,169,110,0.4)',
                        borderLeft: 'none',
                        borderRight: 'none',
                        height: '32px',
                        lineHeight: '32px',
                        color: 'var(--dark)',
                      }}
                    >
                      {item.quantite}
                    </span>
                    <button
                      onClick={() => updateQuantite(item.produit.id, item.quantite + 1)}
                      style={{
                        width: '32px',
                        height: '32px',
                        border: '1px solid rgba(201,169,110,0.4)',
                        background: 'none',
                        cursor: 'pointer',
                        fontSize: '16px',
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
              </div>

              {/* Prix Total de l'article + Bouton Supprimer */}
              <div className="flex sm:flex-col justify-between sm:justify-center items-center sm:items-flex-end gap-3 mt-2 sm:mt-0 pt-4 sm:pt-0 border-t border-dashed border-[rgba(201,169,110,0.1)] sm:border-none">
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '20px',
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
                    letterSpacing: '1px',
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

          {/* Action vider panier */}
          <div className="mt-6">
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

        {/* Bloc Récapitulatif de droite */}
        <div
          className="w-full sticky top-24"
          style={{
            background: 'var(--cream-deep)',
            border: '1px solid rgba(201,169,110,0.2)',
            padding: '24px sm:padding-32px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '22px',
              fontWeight: 400,
              color: 'var(--dark)',
              marginBottom: '24px',
              paddingBottom: '16px',
              borderBottom: '1px solid rgba(201,169,110,0.2)',
              marginTop: 0,
            }}
          >
            Récapitulatif
          </h2>

          {/* Liste condensée des sous-totaux */}
          <div className="max-h-[180px] overflow-y-auto mb-4 pr-1">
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
          </div>

          {/* Prix total final */}
          <div
            style={{
              borderTop: '1px solid rgba(201,169,110,0.2)',
              paddingTop: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '24px',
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
                fontSize: '26px',
                fontWeight: 500,
                color: 'var(--dark)',
              }}
            >
              {formatPrix(getTotal())}
            </span>
          </div>

          {/* Actions de conversion de commande */}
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
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <span style={{ fontSize: '18px' }}>📲</span>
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
              marginBottom: '16px',
            }}
          >
            Continuer mes achats
          </Link>

          {/* Informations complémentaires */}
          <div
            style={{
              background: 'rgba(201,169,110,0.06)',
              border: '1px solid rgba(201,169,110,0.15)',
              padding: '14px',
              borderRadius: '2px',
            }}
          >
            <p
              style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                textAlign: 'center',
                margin: 0,
              }}
            >
              📲 En cliquant sur <strong>Commander via WhatsApp</strong>, votre message sera pré-rempli. Notre équipe vous contactera pour valider le dépôt et la livraison.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}