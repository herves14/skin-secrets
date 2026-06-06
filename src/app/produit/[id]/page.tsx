'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Produit } from '@/types'
import { useCartStore } from '@/store/cartStore'
import { formatPrix } from '@/lib/format'
import Link from 'next/link'

const BOTTLE_COLORS = [
  { bg: 'linear-gradient(160deg, #F5EED8 0%, #E8D5A0 50%, #D4BE7A 100%)', text: '#5C3D1E', cap: 'linear-gradient(180deg, #C9A96E, #8B6914)' },
  { bg: 'linear-gradient(160deg, #F0D0C8 0%, #DFA090 50%, #C87060 100%)', text: '#4A1F15', cap: 'linear-gradient(180deg, #C87060, #8B3020)' },
  { bg: 'linear-gradient(160deg, #C8D8C0 0%, #A0B898 50%, #789870 100%)', text: '#1F3015', cap: 'linear-gradient(180deg, #789870, #486040)' },
  { bg: 'linear-gradient(160deg, #B8D0E8 0%, #88A8D0 50%, #5080B8 100%)', text: '#0F1F40', cap: 'linear-gradient(180deg, #5080B8, #204080)' },
  { bg: 'linear-gradient(160deg, #F0D8A0 0%, #D8B060 50%, #B88020 100%)', text: '#3A2000', cap: 'linear-gradient(180deg, #B88020, #785010)' },
]

function getColor(id: string) {
  const idx = id.charCodeAt(id.length - 1) % BOTTLE_COLORS.length
  return BOTTLE_COLORS[idx]
}

export default function ProduitPage() {
  const params = useParams()
  const id = params.id as string
  const [produit, setProduit] = useState<Produit | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantite, setQuantite] = useState(1)
  const [added, setAdded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { addItem, openCart } = useCartStore()

  useEffect(() => {
    fetch(`/api/produits/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProduit(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [id])

  const handleAdd = () => {
    if (!produit) return
    addItem(produit, quantite)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
    openCart()
  }

  if (loading) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-serif)',
          fontSize: '24px',
          color: 'var(--text-muted)',
        }}
      >
        Chargement...
      </div>
    )
  }

  if (!produit) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          fontFamily: 'var(--font-sans)',
        }}
      >
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: 'var(--text-muted)' }}>
          Produit introuvable
        </p>
        <Link
          href="/boutique"
          style={{
            background: 'var(--dark)',
            color: 'var(--gold)',
            padding: '12px 28px',
            textDecoration: 'none',
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
          }}
        >
          Retour à la boutique
        </Link>
      </div>
    )
  }

  const color = getColor(produit.id)

  return (
    <div style={{ fontFamily: 'var(--font-sans)' }}>
      {/* Breadcrumb */}
      <div
        style={{
          padding: '16px 60px',
          background: 'var(--cream-deep)',
          borderBottom: '1px solid rgba(201,169,110,0.15)',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          fontSize: '11px',
          color: 'var(--text-muted)',
          letterSpacing: '1px',
        }}
      >
        <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Accueil</Link>
        <span>›</span>
        <Link href="/boutique" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Boutique</Link>
        <span>›</span>
        <span style={{ color: 'var(--dark)' }}>{produit.nom}</span>
      </div>

      {/* Contenu principal */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: '80vh',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '60px 40px',
          gap: '80px',
          alignItems: 'center',
        }}
      >
        {/* ============================================================
            VISUEL 3D — image Cloudinary si disponible, flacon CSS sinon
        ============================================================ */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--cream)',
            minHeight: '500px',
            perspective: '1000px',
            cursor: 'pointer',
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div
            style={{
              position: 'relative',
              transform: hovered
                ? 'rotateY(-25deg) rotateX(8deg) translateZ(40px) scale(1.08)'
                : 'rotateY(-8deg) rotateX(3deg)',
              transition: 'transform 0.7s cubic-bezier(0.23,1,0.32,1)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Ombre portée commune aux deux cas */}
            <div
              style={{
                position: 'absolute',
                bottom: hovered ? '-40px' : '-24px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: hovered ? '100px' : '140px',
                height: '30px',
                background: 'radial-gradient(ellipse, rgba(107,79,58,0.25) 0%, transparent 70%)',
                transition: 'all 0.7s ease',
                zIndex: 0,
              }}
            />

            {produit.image ? (
              // ✅ CAS 1 : image réelle uploadée sur Cloudinary — affichée en 3D
              <div
                style={{
                  position: 'relative',
                  width: '220px',
                  zIndex: 1,
                  filter: hovered
                    ? 'drop-shadow(10px 20px 40px rgba(0,0,0,0.35))'
                    : 'drop-shadow(6px 12px 24px rgba(0,0,0,0.2))',
                  transition: 'filter 0.5s ease',
                }}
              >
                <img
                  src={produit.image}
                  alt={produit.nom}
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '400px',
                    objectFit: 'contain',
                    display: 'block',
                    // Légère courbure sur le bord droit pour accentuer l'effet 3D
                    borderRadius: '4px',
                  }}
                />

                {/* Reflet latéral pour accentuer l'effet 3D sur la photo */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '18%',
                    height: '100%',
                    background: 'linear-gradient(to right, rgba(255,255,255,0.18), transparent)',
                    borderRadius: '4px 0 0 4px',
                    pointerEvents: 'none',
                  }}
                />

                {/* Face latérale simulée (côté droit) pour donner du volume */}
                <div
                  style={{
                    position: 'absolute',
                    top: '4%',
                    right: '-14px',
                    width: '14px',
                    height: '92%',
                    background: 'rgba(0,0,0,0.18)',
                    transform: 'skewY(-1deg)',
                    borderRadius: '0 2px 2px 0',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            ) : (
              // CAS 2 : pas d'image → flacon 3D CSS (comportement original)
              <>
                {/* Bouchon */}
                <div
                  style={{
                    width: '70px',
                    height: '28px',
                    background: color.cap,
                    borderRadius: '5px 5px 0 0',
                    margin: '0 auto',
                    boxShadow: '3px 0 12px rgba(0,0,0,0.25)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                />

                {/* Corps bouteille */}
                <div
                  style={{
                    width: '110px',
                    height: '280px',
                    background: color.bg,
                    borderRadius: '5px 5px 8px 8px',
                    position: 'relative',
                    overflow: 'hidden',
                    zIndex: 1,
                    boxShadow: hovered
                      ? '10px 20px 50px rgba(0,0,0,0.3), inset 3px 3px 0 rgba(255,255,255,0.3)'
                      : '6px 12px 30px rgba(0,0,0,0.18), inset 2px 2px 0 rgba(255,255,255,0.2)',
                    transition: 'box-shadow 0.5s ease',
                  }}
                >
                  {/* Reflet */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '5%',
                      left: '10%',
                      width: '20%',
                      height: '85%',
                      background: 'rgba(255,255,255,0.28)',
                      borderRadius: '50%',
                    }}
                  />

                  {/* Label */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      padding: '0 14px',
                      zIndex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '13px',
                        fontWeight: 600,
                        letterSpacing: '1.5px',
                        color: color.text,
                        textAlign: 'center',
                        lineHeight: 1.4,
                      }}
                    >
                      SKIN SECRETS
                      <br />
                      SKIN SECRETS
                      <br />
                      <em style={{ fontWeight: 300, fontSize: '11px' }}>Paris</em>
                    </span>
                    <div
                      style={{
                        width: '40px',
                        height: '1px',
                        background: color.text,
                        opacity: 0.3,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '9px',
                        fontWeight: 300,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        color: color.text,
                        textAlign: 'center',
                        lineHeight: 1.5,
                      }}
                    >
                      {produit.gamme || produit.categorie}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Infos produit — inchangé */}
        <div>
          {/* Badge */}
          {produit.badge && (
            <div
              style={{
                display: 'inline-block',
                background:
                  produit.badge === 'Best-Seller'
                    ? 'var(--gold)'
                    : 'var(--dark)',
                color:
                  produit.badge === 'Best-Seller'
                    ? 'var(--dark)'
                    : 'var(--gold)',
                fontSize: '8px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                padding: '5px 12px',
                marginBottom: '20px',
                fontWeight: 500,
              }}
            >
              {produit.badge}
            </div>
          )}

          {/* Catégorie */}
          <p
            style={{
              fontSize: '10px',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '12px',
            }}
          >
            {produit.gamme || produit.categorie}
          </p>

          {/* Nom */}
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 300,
              color: 'var(--dark)',
              lineHeight: 1.15,
              marginBottom: '20px',
            }}
          >
            {produit.nom}
          </h1>

          {/* Étoiles */}
          <div
            style={{
              display: 'flex',
              gap: '3px',
              alignItems: 'center',
              marginBottom: '24px',
            }}
          >
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="12" height="12" viewBox="0 0 10 10">
                <polygon
                  points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                  fill={i < 4 ? 'var(--gold)' : 'rgba(201,169,110,0.3)'}
                />
              </svg>
            ))}
            <span
              style={{
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginLeft: '6px',
              }}
            >
              ({(produit.id.charCodeAt(0) % 80) + 10} avis)
            </span>
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.85,
              color: 'var(--text-muted)',
              fontWeight: 300,
              marginBottom: '32px',
              paddingBottom: '32px',
              borderBottom: '1px solid rgba(201,169,110,0.15)',
            }}
          >
            {produit.description}
          </p>

          {/* Prix */}
          <div style={{ marginBottom: '28px' }}>
            <p
              style={{
                fontSize: '10px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '8px',
              }}
            >
              Prix
            </p>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '36px',
                fontWeight: 500,
                color: 'var(--dark)',
              }}
            >
              {formatPrix(produit.prix)}
            </span>
          </div>

          {/* Stock */}
          <p
            style={{
              fontSize: '11px',
              color: produit.stock > 10 ? '#2E7D32' : '#C62828',
              letterSpacing: '1px',
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: produit.stock > 10 ? '#2E7D32' : '#C62828',
                display: 'inline-block',
              }}
            />
            {produit.stock > 10
              ? 'En stock — Expédition sous 24h'
              : `Plus que ${produit.stock} en stock`}
          </p>

          {/* Quantité + Ajouter */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button
                onClick={() => setQuantite(Math.max(1, quantite - 1))}
                style={{
                  width: '44px',
                  height: '52px',
                  border: '1px solid rgba(201,169,110,0.4)',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: '20px',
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
                  width: '56px',
                  height: '52px',
                  border: '1px solid rgba(201,169,110,0.4)',
                  borderLeft: 'none',
                  borderRight: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  fontWeight: 500,
                  color: 'var(--dark)',
                }}
              >
                {quantite}
              </span>
              <button
                onClick={() => setQuantite(quantite + 1)}
                style={{
                  width: '44px',
                  height: '52px',
                  border: '1px solid rgba(201,169,110,0.4)',
                  background: 'none',
                  cursor: 'pointer',
                  fontSize: '20px',
                  color: 'var(--text)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAdd}
              style={{
                flex: 1,
                height: '52px',
                background: added ? '#25D366' : 'var(--dark)',
                color: added ? 'white' : 'var(--gold)',
                border: 'none',
                fontSize: '11px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
              }}
            >
              {added ? '✓ Ajouté au panier' : 'Ajouter au panier'}
            </button>
          </div>

          {/* Bouton WhatsApp */}
          <button
            onClick={() => {
              if (!produit) return
              const msg = encodeURIComponent(
                `Bonjour ! Je suis intéressé(e) par le produit suivant :\n\n` +
                `▸ *${produit.nom}*\n` +
                `  Prix : ${formatPrix(produit.prix)}\n\n` +
                `Pouvez-vous me confirmer la disponibilité et m'indiquer le numéro de dépôt pour le paiement ? Merci 🙏`
              )
              window.open(
                `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${msg}`,
                '_blank'
              )
            }}
            style={{
              width: '100%',
              height: '52px',
              background: 'rgba(37,211,102,0.1)',
              color: '#25D366',
              border: '1px solid rgba(37,211,102,0.3)',
              fontSize: '11px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: '28px',
            }}
          >
            <span style={{ fontSize: '18px' }}>📲</span>
            Commander directement via WhatsApp
          </button>

          {/* Infos livraison */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              padding: '20px',
              background: 'var(--cream-deep)',
              border: '1px solid rgba(201,169,110,0.15)',
            }}
          >
            {[
              { icon: '🚚', text: 'Livraison offerte dès 49 000 FCFA' },
              { icon: '✦', text: 'Paiement par dépôt bancaire sécurisé' },
              { icon: '◈', text: 'Produit authentique garanti' },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  fontWeight: 300,
                }}
              >
                <span>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}