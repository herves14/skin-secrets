'use client'

import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setMessage(data.error || "Une erreur est survenue.")
      } else {
        setStatus('success')
        setEmail('')
      }
    } catch (err) {
      setStatus('error')
      setMessage("Impossible de se connecter au serveur.")
    }
  }

  return (
    <section
      style={{
        background: 'var(--cream-deep)',
        padding: '80px 60px',
        textAlign: 'center',
        borderTop: '1px solid rgba(201,169,110,0.2)',
      }}
    >
      <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px', fontFamily: 'var(--font-sans)' }}>
        Restez informé
      </p>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 300, color: 'var(--dark)', marginBottom: '12px' }}>
        La Newsletter BRILLANCE SKIN
      </h2>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '36px', fontWeight: 300, fontFamily: 'var(--font-sans)' }}>
        Recevez en avant-première nos nouveaux produits et offres exclusives.
      </p>

      {status === 'success' ? (
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--gold)', letterSpacing: '1px' }}>
          ✦ Merci ! Vous êtes bien inscrit.
        </div>
      ) : (
        <div style={{ maxWidth: '460px', margin: '0 auto' }}>
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              border: '1px solid rgba(201,169,110,0.4)',
              opacity: status === 'loading' ? 0.7 : 1,
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail"
              required
              disabled={status === 'loading'}
              style={{
                flex: 1,
                padding: '16px 22px',
                border: 'none',
                background: 'white',
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                color: 'var(--text)',
                outline: 'none',
                letterSpacing: '0.3px',
              }}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              style={{
                padding: '16px 26px',
                background: 'var(--dark)',
                color: 'var(--gold)',
                border: 'none',
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {status === 'loading' ? 'Envoi...' : "S'abonner"}
            </button>
          </form>
          
          {status === 'error' && (
            <p style={{ 
              marginTop: '15px', 
              fontSize: '12px', 
              color: '#d93025', 
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.5px'
            }}>
              {message}
            </p>
          )}
        </div>
      )}
    </section>
  )
}