'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--dark-mid)',
        padding: '60px 60px 0',
        borderTop: '1px solid rgba(201,169,110,0.1)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '60px',
          marginBottom: '52px',
        }}
      >
        {/* Brand */}
        <div>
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
              BRILLANCE <span style={{ color: 'var(--gold)' }}>SKIN</span>
            </span>
          </Link>

          <p
            style={{
              fontSize: '12px',
              color: 'rgba(255,255,255,0.38)',
              lineHeight: 1.9,
              fontWeight: 300,
              marginBottom: '24px',
            }}
          >
            Marque de cosmétiques avec une approche inédite des soins de la peau,
            prenant en compte les spécificités de chaque phototype.
          </p>

          {/* Réseaux sociaux */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {['f', 'ig', 'tw', 'yt'].map((s) => (
              <Link
                key={s}
                href="#"
                style={{
                  width: '34px',
                  height: '34px',
                  border: '1px solid rgba(201,169,110,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,255,255,0.4)',
                  textDecoration: 'none',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.5px',
                }}
              >
                {s}
              </Link>
            ))}
          </div>
        </div>

        {/* Col Informations */}
        <div>
          <h4
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '14px',
              fontWeight: 500,
              color: 'white',
              marginBottom: '20px',
              letterSpacing: '1px',
            }}
          >
            Informations
          </h4>
          <ul style={{ listStyle: 'none' }}>
            {[
              { label: 'Notre histoire', href: '/notre-histoire' },
              { label: 'Nos produits', href: '/boutique' },
              { label: 'Points de vente', href: '#' },
              { label: 'Programme fidélité', href: '#' },
              { label: 'Avis clients', href: '/Avis-clients' },
            ].map((l) => (
              <li key={l.label} style={{ marginBottom: '10px' }}>
                <Link
                  href={l.href}
                  style={{
                    fontSize: '11px',
                    color: 'rgba(255,255,255,0.38)',
                    textDecoration: 'none',
                    letterSpacing: '0.3px',
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col Service client */}
        <div>
          <h4
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '14px',
              fontWeight: 500,
              color: 'white',
              marginBottom: '20px',
              letterSpacing: '1px',
            }}
          >
            Service client
          </h4>
          <ul style={{ listStyle: 'none' }}>
            {[
              { label: 'Nous contacter', href: '/nous-contacter' },
              { label: 'Livraisons & retours', href: '/livraisons-retours' },
              { label: 'FAQ', href: '/faq' },
              { label: 'Suivi de commande', href: '#' },
            ].map((l) => (
              <li key={l.label} style={{ marginBottom: '10px' }}>
                <Link
                  href={l.href}
                  style={{
                    fontSize: '11px',
                    color: 'rgba(255,255,255,0.38)',
                    textDecoration: 'none',
                    letterSpacing: '0.3px',
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col Légal */}
        <div>
          <h4
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '14px',
              fontWeight: 500,
              color: 'white',
              marginBottom: '20px',
              letterSpacing: '1px',
            }}
          >
            Légal
          </h4>
          <ul style={{ listStyle: 'none' }}>
            {[
              { label: 'CGV', href: '/cgv' },
              { label: 'Politique de confidentialité', href: '/politique-de-confidentialite' },
              { label: 'Mentions légales', href: '/mentions-legales' },
              { label: 'Cookies', href: '/cookies' },
              { label: 'Notre histoire', href: '/notre-histoire' },
            ].map((l) => (
              <li key={l.label} style={{ marginBottom: '10px' }}>
                <Link
                  href={l.href}
                  style={{
                    fontSize: '11px',
                    color: 'rgba(255,255,255,0.38)',
                    textDecoration: 'none',
                    letterSpacing: '0.3px',
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid rgba(201,169,110,0.1)',
          padding: '24px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <p
          style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.22)',
            letterSpacing: '0.3px',
          }}
        >
          BRILLANCE SKIN 2025 — Tous droits réservés
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          {['VISA', 'MASTERCARD', 'PAYPAL', 'WAVE', 'ORANGE MONEY'].map((p) => (
            <div
              key={p}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.08)',
                padding: '4px 8px',
                fontSize: '8px',
                letterSpacing: '1px',
                color: 'rgba(255,255,255,0.3)',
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