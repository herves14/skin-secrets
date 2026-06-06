'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  // Liens du footer regroupés pour une maintenance plus propre
  const sections = [
    {
      title: 'Informations',
      links: [
        { label: 'Notre histoire', href: '/notre-histoire' },
        { label: 'Nos produits', href: '/boutique' },
        { label: 'Points de vente', href: '#' },
        { label: 'Programme fidélité', href: '#' },
        { label: 'Avis clients', href: '/Avis-clients' },
      ],
    },
    {
      title: 'Service client',
      links: [
        { label: 'Nous contacter', href: '/nous-contacter' },
        { label: 'Livraisons & retours', href: '/livraisons-retours' },
        { label: 'FAQ', href: '/faq' },
        { label: 'Suivi de commande', href: '#' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { label: 'CGV', href: '/cgv' },
        { label: 'Politique de confidentialité', href: '/politique-de-confidentialite' },
        { label: 'Mentions légales', href: '/mentions-legales' },
        { label: 'Cookies', href: '/cookies' },
      ],
    },
  ]

  return (
    <footer
      style={{
        background: 'var(--dark-mid)',
        padding: '60px 24px 0', // Padding horizontal réduit pour éviter les débordements sur mobile
        borderTop: '1px solid rgba(201,169,110,0.1)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Conteneur principal avec Grid Responsive */}
      <div
        style={{
          display: 'grid',
          // Changement majeur : passe automatiquement sur 1 colonne si l'espace est < 220px
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '52px',
          maxWidth: '1200px',
          margin: '0 auto 52px auto',
        }}
      >
        {/* Colonne de Marque - Prend plus de poids visuel si l'espace le permet */}
        <div style={{ gridColumn: '1 / -1', maxWidth: '400px', marginBottom: '20px' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                fontWeight: 600,
                letterSpacing: '3px',
                color: 'white',
                display: 'block',
                marginBottom: '18px',
              }}
            >
              Skin Secrets <span style={{ color: 'var(--gold)' }}>SKIN</span>
            </span>
          </Link>

          <p
            style={{
              fontSize: '12px',
              color: 'rgba(255,255,255,0.45)', // Contraste légèrement augmenté pour l'accessibilité
              lineHeight: 1.9,
              fontWeight: 300,
              marginBottom: '24px',
            }}
          >
            Marque de cosmétiques avec une approche inédite des soins de la peau,
            prenant en compte les spécificités de chaque phototype.
          </p>

          {/* Réseaux sociaux avec effet hover local */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {['f', 'ig', 'tw', 'yt'].map((s) => <SocialLink key={s} label={s} />)}
          </div>
        </div>

        {/* Génération dynamique des listes de liens */}
        {sections.map((section) => (
          <div key={section.title}>
            <h4
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '13px',
                fontWeight: 500,
                color: 'white',
                marginBottom: '20px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              {section.title}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {section.links.map((l) => (
                <li key={l.label} style={{ marginBottom: '12px' }}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Barre de pied de page (Droits et Paiements) */}
      <div
        style={{
          borderTop: '1px solid rgba(201,169,110,0.1)',
          padding: '24px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <p
          style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.3px',
            margin: 0,
          }}
        >
          Skin Secrets {currentYear} — Tous droits réservés
        </p>
        
        {/* Zone passerelles de paiement locales & internationales */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['VISA', 'MASTERCARD', 'WAVE', 'ORANGE MONEY'].map((p) => (
            <div
              key={p}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '5px 10px',
                fontSize: '8px',
                letterSpacing: '1px',
                color: 'rgba(255,255,255,0.4)',
                fontWeight: 500,
              }}
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}

// Sous-composant pour gérer l'interaction de survol sur les liens textuels
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [isHovered, setIsHovered] = useState(false)
  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        fontSize: '12px',
        color: isHovered ? 'var(--gold)' : 'rgba(255,255,255,0.45)',
        textDecoration: 'none',
        letterSpacing: '0.3px',
        transition: 'color 0.2s ease',
        fontWeight: 300,
      }}
    >
      {children}
    </Link>
  )
}

// Sous-composant pour gérer l'interaction de survol sur les icônes sociales
function SocialLink({ label }: { label: string }) {
  const [isHovered, setIsHovered] = useState(false)
  return (
    <Link
      href="#"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '36px',
        height: '36px',
        border: isHovered ? '1px solid var(--gold)' : '1px solid rgba(201,169,110,0.2)',
        background: isHovered ? 'rgba(201,169,110,0.05)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: isHovered ? 'var(--gold)' : 'rgba(255,255,255,0.5)',
        textDecoration: 'none',
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.5px',
        textTransform: 'uppercase',
        transition: 'all 0.2s ease',
      }}
    >
      {label}
    </Link>
  )
}