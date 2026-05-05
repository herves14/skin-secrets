'use client'

import { useCartStore } from '@/store/cartStore'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const menus = [
  {
    label: 'Vos besoins',
    href: '/boutique',
    sub: [
      { label: 'Anti-taches', href: '/boutique?gamme=Anti-Taches' },
      { label: 'Anti-imperfections', href: '/boutique?gamme=Anti-Imperfections' },
      { label: 'Éclat & Douceur', href: '/boutique?gamme=Eclat' },
      { label: 'Lissage & Fermeté', href: '/boutique?gamme=Lissage' },
      { label: 'Protection solaire', href: '/boutique?gamme=Protection Solaire' },
    ],
  },
  {
    label: 'Soins visage',
    href: '/boutique?categorie=Soins visage',
    sub: [
      { label: 'Sérums & Concentrés', href: '/boutique?categorie=Soins visage' },
      { label: 'Crèmes & Fluides', href: '/boutique?categorie=Soins visage' },
      { label: 'Contours des yeux', href: '/boutique?categorie=Soins visage' },
      { label: 'Masques & Gommages', href: '/boutique?categorie=Soins visage' },
    ],
  },
  {
    label: 'Soins corps',
    href: '/boutique?categorie=Soins corps',
    sub: [
      { label: 'Gels douche', href: '/boutique?categorie=Soins corps' },
      { label: 'Laits & Baumes', href: '/boutique?categorie=Soins corps' },
      { label: 'Huiles de soin', href: '/boutique?categorie=Soins corps' },
      { label: 'Gommages', href: '/boutique?categorie=Soins corps' },
    ],
  },
  { label: 'Routines & Packs', href: '/boutique' },
  { label: 'Blog', href: '/blog' },
]

export default function Navbar() {
  const { openCart } = useCartStore()
  const [count, setCount] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Fix hydration — lit le count uniquement côté client
  useEffect(() => {
    const update = () => setCount(useCartStore.getState().getCount())
    update()
    const unsub = useCartStore.subscribe(update)
    return unsub
  }, [])

  return (
    <>
      <style>{`
        /* Desktop Hover Dropdown */
        .nav-item:hover .nav-dropdown {
          display: block !important;
        }
        .nav-dropdown-link:hover {
          color: var(--gold) !important;
          padding-left: 32px !important;
        }

        /* Responsive Logic */
        @media (max-width: 1100px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-burger {
            display: flex !important;
          }
          .nav-container {
            padding: 0 20px !important;
            gap: 15px !important;
          }
        }
      `}</style>

      <nav
        className="nav-container"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          background: 'rgba(250,247,242,0.97)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(201,169,110,0.2)',
          height: '80px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 40px',
          gap: '40px',
          fontFamily: 'var(--font-sans)',
        }}
      >
        {/* Burger Button (Mobile Only) */}
        <button
          className="mobile-burger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            color: 'var(--dark)',
            cursor: 'pointer',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '5px',
          }}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', flexShrink: 0, marginRight: 'auto' }}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(16px, 4vw, 22px)',
              fontWeight: 600,
              letterSpacing: '3px',
              color: 'var(--dark)',
            }}
          >
            BRILLANCE <span style={{ color: 'var(--gold)' }}>SKIN</span>
          </span>
        </Link>

        {/* Menu Desktop */}
        <ul
          className="desktop-menu"
          style={{
            display: 'flex',
            listStyle: 'none',
            flex: 1,
            justifyContent: 'center',
            height: '80px',
            margin: 0,
            padding: 0,
          }}
        >
          {menus.map((menu) => (
            <li
              key={menu.label}
              className="nav-item"
              style={{ position: 'relative' }}
            >
              <Link
                href={menu.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 14px',
                  height: '80px',
                  fontSize: '11px',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'var(--text)',
                  textDecoration: 'none',
                  fontWeight: 400,
                  whiteSpace: 'nowrap',
                }}
              >
                {menu.label}
              </Link>

              {menu.sub && (
                <div
                  className="nav-dropdown"
                  style={{
                    display: 'none',
                    position: 'absolute',
                    top: '80px',
                    left: 0,
                    background: 'white',
                    minWidth: '220px',
                    border: '1px solid rgba(201,169,110,0.2)',
                    borderTop: '2px solid var(--gold)',
                    padding: '12px 0',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                    zIndex: 100,
                  }}
                >
                  {menu.sub.map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      className="nav-dropdown-link"
                      style={{
                        display: 'block',
                        padding: '10px 24px',
                        fontSize: '11px',
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)',
                        textDecoration: 'none',
                        transition: 'all 0.2s',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Actions (Boutique & Panier) */}
        <div
          style={{
            display: 'flex',
            gap: '15px',
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          <Link
            href="/boutique"
            className="desktop-menu"
            style={{
              fontSize: '11px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--text)',
              textDecoration: 'none',
            }}
          >
            Boutique
          </Link>

          <button
            onClick={openCart}
            style={{
              background: 'var(--dark)',
              color: 'var(--gold-light)',
              border: 'none',
              padding: '10px 16px',
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span className="desktop-menu">Panier</span>
            <span className="mobile-only" style={{ fontSize: '16px' }}>🛒</span>
            {count > 0 && (
              <span
                style={{
                  background: 'var(--gold)',
                  color: 'var(--dark)',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  fontSize: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                }}
              >
                {count}
              </span>
            )}
          </button>
        </div>

        {/* Menu Mobile (Overlay) */}
        {isMenuOpen && (
          <div
            style={{
              position: 'fixed',
              top: '80px',
              left: 0,
              width: '100%',
              height: 'calc(100vh - 80px)',
              background: 'var(--cream)',
              zIndex: 999,
              display: 'flex',
              flexDirection: 'column',
              padding: '20px',
              overflowY: 'auto',
            }}
          >
            {menus.map((menu) => (
              <div key={menu.label} style={{ marginBottom: '20px' }}>
                <Link
                  href={menu.href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    color: 'var(--dark)',
                    textDecoration: 'none',
                    display: 'block',
                    marginBottom: '10px',
                    letterSpacing: '2px',
                  }}
                >
                  {menu.label}
                </Link>
                {menu.sub && (
                  <div style={{ paddingLeft: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {menu.sub.map((s) => (
                      <Link
                        key={s.label}
                        href={s.href}
                        onClick={() => setIsMenuOpen(false)}
                        style={{
                          fontSize: '13px',
                          color: 'var(--text-muted)',
                          textDecoration: 'none',
                        }}
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}