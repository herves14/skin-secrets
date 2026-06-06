'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: '◈' },
  { label: 'Produits', href: '/admin/produits', icon: '⬥' },
  { label: 'Commandes', href: '/admin/commandes', icon: '✦' },
  { label: 'reservation', href: '/admin/reservation', icon: '✦' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (status === 'unauthenticated' && pathname !== '/admin/login') {
      router.push('/admin/login')
    }
  }, [status, pathname, router])

  if (pathname === '/admin/login') return <>{children}</>

  if (status === 'loading') {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-serif)', fontSize: '20px' }}>Chargement...</p>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: 'var(--font-sans)', background: '#F8F5F0' }}>

      {/* Sidebar */}
      <aside
        style={{
          width: '260px',
          background: 'var(--dark)',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100vh',
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <div style={{ padding: '32px 24px', borderBottom: '1px solid rgba(201,169,110,0.1)' }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 600, letterSpacing: '2px', color: 'white' }}>
              BISMID <span style={{ color: 'var(--gold)' }}>Skin Secrets</span>
            </span>
          </Link>
          <p style={{ fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginTop: '6px' }}>
            Administration
          </p>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '24px 12px' }}>
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  marginBottom: '4px',
                  background: active ? 'rgba(201,169,110,0.15)' : 'transparent',
                  borderLeft: active ? '2px solid var(--gold)' : '2px solid transparent',
                  color: active ? 'var(--gold)' : 'rgba(255,255,255,0.5)',
                  textDecoration: 'none',
                  fontSize: '11px',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  transition: 'all 0.2s',
                }}
              >
                <span style={{ fontSize: '14px' }}>{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* User + Déconnexion */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid rgba(201,169,110,0.1)' }}>
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '4px', letterSpacing: '0.5px' }}>
            Connecté en tant que
          </p>
          <p style={{ fontSize: '12px', color: 'var(--gold)', marginBottom: '16px', letterSpacing: '0.5px' }}>
            {session?.user?.email}
          </p>
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            style={{
              width: '100%',
              padding: '10px',
              background: 'none',
              border: '1px solid rgba(201,169,110,0.2)',
              color: 'rgba(255,255,255,0.4)',
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              transition: 'all 0.2s',
            }}
          >
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <main style={{ flex: 1, marginLeft: '260px', minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  )
}