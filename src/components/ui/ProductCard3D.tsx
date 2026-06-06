'use client'

import { useState, useRef } from 'react'
import { useCartStore } from '@/store/cartStore'
import { Produit } from '@/types'
import Link from 'next/link'
import { formatPrix } from '@/lib/format'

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

interface Props {
  produit: Produit
  index?: number
}

export default function ProductCard3D({ produit, index = 0 }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const { addItem, openCart } = useCartStore()
  const color = getColor(produit.id)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -14
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 16
    setTilt({ x, y })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(produit)
    openCart()
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        background: 'white',
        border: hovered ? '1px solid rgba(201,169,110,0.4)' : '1px solid rgba(201,169,110,0.15)',
        cursor: 'pointer',
        position: 'relative',
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? '-8px' : '0'})`,
        transition: hovered
          ? 'transform 0.1s ease, box-shadow 0.3s ease, border-color 0.3s'
          : 'transform 0.5s ease, box-shadow 0.5s ease, border-color 0.3s',
        boxShadow: hovered
          ? '0 30px 60px rgba(107,79,58,0.2), 0 10px 20px rgba(107,79,58,0.1)'
          : '0 2px 12px rgba(107,79,58,0.05)',
        opacity: 0,
        animation: `fadeUp 0.6s ease ${index * 0.1}s forwards`,
        fontFamily: 'var(--font-sans)',
      }}
    >
      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px) perspective(1000px); }
          to { opacity: 1; transform: translateY(0) perspective(1000px); }
        }
      `}</style>

      {/* Badge */}
      {produit.badge && (
        <div
          style={{
            position: 'absolute',
            top: '14px',
            left: '14px',
            background:
              produit.badge === 'Best-Seller'
                ? 'var(--gold)'
                : produit.badge.includes('%')
                ? '#8B0000'
                : 'var(--dark)',
            color:
              produit.badge === 'Best-Seller'
                ? 'var(--dark)'
                : produit.badge.includes('%')
                ? '#FFD0D0'
                : 'var(--gold)',
            fontSize: '8px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            padding: '5px 10px',
            fontWeight: 500,
            zIndex: 10,
          }}
        >
          {produit.badge}
        </div>
      )}

      {/* Zone visuel 3D */}
      <Link href={`/produit/${produit.id}`} style={{ textDecoration: 'none' }}>
        <div
          style={{
            height: '280px',
            background: 'var(--cream)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '800px',
            overflow: 'visible',
          }}
        >
          {/* Wrapper 3D commun — la rotation s'applique qu'il y ait image ou flacon CSS */}
          <div
            style={{
              position: 'relative',
              transform: hovered
                ? 'rotateY(-22deg) rotateX(8deg) translateZ(30px) scale(1.05)'
                : 'rotateY(-5deg) rotateX(2deg)',
              transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Ombre au sol */}
            <div
              style={{
                position: 'absolute',
                bottom: hovered ? '-28px' : '-18px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: hovered ? '80px' : '110px',
                height: '20px',
                background: 'radial-gradient(ellipse, rgba(107,79,58,0.3) 0%, transparent 70%)',
                transition: 'all 0.6s ease',
                zIndex: 0,
              }}
            />

            {produit.image ? (
              // ✅ CAS 1 : image Cloudinary — hérite de la rotation 3D du parent
              <div
                style={{
                  position: 'relative',
                  width: '110px',
                  zIndex: 1,
                  filter: hovered
                    ? 'drop-shadow(6px 16px 30px rgba(0,0,0,0.32))'
                    : 'drop-shadow(3px 8px 16px rgba(0,0,0,0.18))',
                  transition: 'filter 0.4s ease',
                }}
              >
                <img
                  src={produit.image}
                  alt={produit.nom}
                  style={{
                    width: '100%',
                    height: '212px', // même hauteur que bouchon (22px) + corps (190px)
                    objectFit: 'contain',
                    display: 'block',
                    borderRadius: '4px',
                  }}
                />

                {/* Reflet latéral gauche pour accentuer le volume */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '18%',
                    height: '100%',
                    background: 'linear-gradient(to right, rgba(255,255,255,0.2), transparent)',
                    borderRadius: '4px 0 0 4px',
                    pointerEvents: 'none',
                  }}
                />

                {/* Face latérale droite simulée */}
                <div
                  style={{
                    position: 'absolute',
                    top: '3%',
                    right: '-10px',
                    width: '10px',
                    height: '94%',
                    background: 'rgba(0,0,0,0.15)',
                    transform: 'skewY(-0.5deg)',
                    borderRadius: '0 2px 2px 0',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            ) : (
              // CAS 2 : pas d'image → flacon CSS 3D original
              <>
                {/* Bouchon */}
                <div
                  style={{
                    width: '52px',
                    height: '22px',
                    background: color.cap,
                    borderRadius: '4px 4px 0 0',
                    margin: '0 auto',
                    boxShadow: '2px 0 8px rgba(0,0,0,0.2)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                />

                {/* Corps bouteille */}
                <div
                  style={{
                    width: '80px',
                    height: '190px',
                    background: color.bg,
                    borderRadius: '4px 4px 6px 6px',
                    position: 'relative',
                    overflow: 'hidden',
                    zIndex: 1,
                    boxShadow: hovered
                      ? '6px 16px 40px rgba(0,0,0,0.3), inset 2px 2px 0 rgba(255,255,255,0.3)'
                      : '4px 8px 20px rgba(0,0,0,0.15), inset 2px 2px 0 rgba(255,255,255,0.2)',
                    transition: 'box-shadow 0.4s ease',
                  }}
                >
                  {/* Reflet lumière */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '5%',
                      left: '12%',
                      width: '22%',
                      height: '85%',
                      background: 'rgba(255,255,255,0.28)',
                      borderRadius: '50%',
                    }}
                  />

                  {/* Label texte */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      padding: '0 10px',
                      zIndex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '9px',
                        fontWeight: 600,
                        letterSpacing: '1px',
                        color: color.text,
                        textAlign: 'center',
                        lineHeight: 1.4,
                      }}
                    >
                      BISMID
                      <br />
                      Skin Secrets
                      <br />
                      <span style={{ fontStyle: 'italic', fontWeight: 300, fontSize: '8px' }}>
                        Paris
                      </span>
                    </span>
                    <div
                      style={{
                        width: '30px',
                        height: '1px',
                        background: color.text,
                        opacity: 0.3,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '7px',
                        fontWeight: 300,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        color: color.text,
                        textAlign: 'center',
                        lineHeight: 1.4,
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
      </Link>

      {/* Infos produit — inchangé */}
      <div style={{ padding: '20px 18px 18px', borderTop: '1px solid rgba(201,169,110,0.1)' }}>

        {/* Catégorie */}
        <p
          style={{
            fontSize: '9px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '6px',
          }}
        >
          {produit.categorie}
        </p>

        {/* Étoiles */}
        <div style={{ display: 'flex', gap: '2px', marginBottom: '8px', alignItems: 'center' }}>
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="10" height="10" viewBox="0 0 10 10">
              <polygon
                points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                fill={i < 4 ? 'var(--gold)' : 'rgba(201,169,110,0.3)'}
              />
            </svg>
          ))}
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', marginLeft: '4px' }}>
            ({Math.floor(Math.random() * 80) + 10})
          </span>
        </div>

        {/* Nom produit */}
        <Link href={`/produit/${produit.id}`} style={{ textDecoration: 'none' }}>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '18px',
              fontWeight: 400,
              color: 'var(--dark)',
              marginBottom: '6px',
              lineHeight: 1.25,
            }}
          >
            {produit.nom}
          </h3>
        </Link>

        {/* Description */}
        <p
          style={{
            fontSize: '12px',
            color: 'var(--text-muted)',
            marginBottom: '16px',
            fontWeight: 300,
            lineHeight: 1.6,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {produit.description}
        </p>

        {/* Prix + bouton ajout panier */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '18px',
              fontWeight: 500,
              color: 'var(--dark)',
              letterSpacing: '0.5px',
            }}
          >
            {formatPrix(produit.prix)}
          </span>
          <button
            onClick={handleAdd}
            style={{
              width: '40px',
              height: '40px',
              background: hovered ? 'var(--gold)' : 'var(--dark)',
              color: hovered ? 'var(--dark)' : 'var(--gold)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              flexShrink: 0,
            }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}