'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const slides = [
  {
    eyebrow: 'Nouveauté Printemps 2025',
    title: 'Votre huile de douche',
    titleItalic: 'offerte',
    desc: "Pour l'achat du Baume Émollient Apaisant, l'huile de douche est offerte. Jusqu'au 30 avril.",
    cta: "Découvrir l'offre",
    href: '/boutique?gamme=Peaux Très Sèches',
    image: '/images/hero/slide-1.jpg',
    bg: 'linear-gradient(135deg, #2E1F0E 0%, #5C3D1E 40%, #8B6914 80%, #C9A96E 100%)',
  },
  {
    eyebrow: 'Promotion Exclusive',
    title: '−30% sur',
    titleItalic: "l'Anti-Imperfections",
    desc: "Toute la gamme Anti-Imperfections à −30% jusqu'à la fin du mois.",
    cta: "J'en profite",
    href: '/boutique?gamme=Anti-Imperfections',
    image: '/images/hero/slide-2.jpg',
    bg: 'linear-gradient(135deg, #1A1614 0%, #3D2C1E 50%, #6B4F3A 100%)',
  },
  {
    eyebrow: 'Nouveautés Solaires 2025',
    title: 'Protections solaires',
    titleItalic: 'SPF 50+',
    desc: 'Crème invisible, crèmes teintées, crème anti-taches. Découvrez notre gamme complète.',
    cta: 'Voir la gamme',
    href: '/boutique?gamme=Protection Solaire',
    image: '/images/hero/slide-3.jpg',
    bg: 'linear-gradient(135deg, #2C1810 0%, #8B4513 50%, #C9A96E 100%)',
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % slides.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [current])

  const goTo = (n: number) => {
    if (animating || n === current) return
    setAnimating(true)
    setCurrent(n)
    setTimeout(() => setAnimating(false), 900)
  }

  return (
    <section
      className="relative min-h-[580px] h-[calc(100vh-122px)] md:h-[calc(100vh-122px)] flex items-center"
      style={{ overflow: 'hidden' }}
    >
      {/* Slides images en fond */}
      {slides.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${s.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundColor: 'transparent',
            background: `url(${s.image}) center/cover no-repeat, ${s.bg}`,
            opacity: current === i ? 1 : 0,
            transform: current === i ? 'scale(1)' : 'scale(1.04)',
            transition: 'opacity 0.9s ease, transform 6s ease',
            zIndex: 0,
          }}
        />
      ))}

      {/* Overlay sombre progressif s'adaptant à l'écran */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(to bottom, rgba(20,14,8,0.85) 0%, rgba(20,14,8,0.6) 60%, rgba(20,14,8,0.8) 100%), linear-gradient(90deg, rgba(20,14,8,0.7) 0%, rgba(20,14,8,0.3) 100%)',
        }}
      />

      {/* Contenu texte */}
      <div
        className="relative z-[2] w-full max-w-[640px] px-6 sm:px-12 md:px-20"
        style={{
          opacity: animating ? 0 : 1,
          transform: animating ? 'translateY(16px)' : 'translateY(0)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}
      >
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '16px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 400,
          }}
        >
          {slides[current].eyebrow}
        </p>

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(32px, 5.5vw, 68px)',
            fontWeight: 300,
            color: 'white',
            lineHeight: 1.15,
            marginBottom: '20px',
          }}
        >
          {slides[current].title}
          <br />
          <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>
            {slides[current].titleItalic}
          </em>
        </h1>

        <p
          style={{
            fontSize: '14px',
            lineHeight: 1.75,
            color: 'rgba(255,255,255,0.75)',
            marginBottom: '32px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 300,
            letterSpacing: '0.3px',
          }}
        >
          {slides[current].desc}
        </p>

        <Link
          href={slides[current].href}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: 'var(--gold)',
            color: 'var(--dark)',
            padding: '14px 32px',
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
          }}
        >
          {slides[current].cta}
          <span style={{ fontSize: '16px' }}>→</span>
        </Link>
      </div>

      {/* Miniatures des slides — Uniquement visibles à partir des tablettes (PC/Tablettes) */}
      <div
        className="hidden md:flex absolute bottom-10 right-[60px] gap-3 z-[3]"
      >
        {slides.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: '64px',
              height: '40px',
              padding: 0,
              border: i === current ? '2px solid var(--gold)' : '2px solid rgba(255,255,255,0.2)',
              cursor: 'pointer',
              overflow: 'hidden',
              opacity: i === current ? 1 : 0.5,
              transition: 'all 0.3s ease',
              background: `url(${s.image}) center/cover no-repeat, ${s.bg}`,
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      {/* Barre de navigation simplifiée pour mobile / Design original PC */}
      <div
        className="absolute bottom-8 left-6 sm:left-12 md:left-20 flex items-center gap-6 z-[3]"
      >
        {/* Ligne d'indicateurs (Dots) */}
        <div className="flex gap-2.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{
                width: i === current ? '40px' : '20px',
                height: '2px',
                background: i === current ? 'var(--gold)' : 'rgba(255,255,255,0.3)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'all 0.4s ease',
              }}
            />
          ))}
        </div>

        {/* Numéro de slide */}
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '12px',
            color: 'rgba(255,255,255,0.4)',
            letterSpacing: '2px',
          }}
        >
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </div>
      </div>
    </section>
  )
}