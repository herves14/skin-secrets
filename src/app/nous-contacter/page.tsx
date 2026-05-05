'use client'

import { useState } from 'react'

export default function NousContacterPage() {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: '',
    type: 'question',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Génère un message WhatsApp avec les infos du formulaire
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
    const message = encodeURIComponent(
      `📩 *NOUVEAU MESSAGE — BRILLANCE SKIN*\n` +
      `━━━━━━━━━━━━━━━━━━━━━\n\n` +
      `*Nom :* ${form.nom}\n` +
      `*Email :* ${form.email}\n` +
      `*Type :* ${form.type}\n` +
      `*Sujet :* ${form.sujet}\n\n` +
      `*Message :*\n${form.message}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━`
    )

    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
    }, 800)
  }

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div style={{ background: 'var(--dark)', padding: '72px 60px', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Support client
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300, color: 'white', marginBottom: '16px' }}>
          Nous Contacter
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>
          Notre équipe est à votre écoute. Nous vous répondons dans les meilleurs délais.
        </p>
      </div>

      {/* Canaux de contact rapide */}
      <div style={{ background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.2)', padding: '40px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, je souhaite obtenir des informations.')}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <div style={{
              padding: '28px 24px',
              background: 'white',
              border: '1px solid rgba(201,169,110,0.15)',
              textAlign: 'center',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>📲</div>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>
                WhatsApp
              </p>
              <p style={{ fontSize: '12px', color: '#25D366', fontWeight: 400, marginBottom: '8px' }}>
                Réponse en moins de 2h
              </p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.5 }}>
                Lun–Sam, 8h–20h
              </p>
            </div>
          </a>

          {/* Email */}
          <a href="mailto:contact@bismidbrillance.com" style={{ textDecoration: 'none' }}>
            <div style={{
              padding: '28px 24px',
              background: 'white',
              border: '1px solid rgba(201,169,110,0.15)',
              textAlign: 'center',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>✉️</div>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>
                Email
              </p>
              <p style={{ fontSize: '12px', color: 'var(--gold)', fontWeight: 400, marginBottom: '8px' }}>
                contact@bismidbrillance.com
              </p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.5 }}>
                Réponse sous 24h ouvrées
              </p>
            </div>
          </a>

          {/* FAQ */}
          <a href="/faq" style={{ textDecoration: 'none' }}>
            <div style={{
              padding: '28px 24px',
              background: 'white',
              border: '1px solid rgba(201,169,110,0.15)',
              textAlign: 'center',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>💬</div>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>
                FAQ
              </p>
              <p style={{ fontSize: '12px', color: 'var(--gold)', fontWeight: 400, marginBottom: '8px' }}>
                Réponse immédiate
              </p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.5 }}>
                Consultez nos questions fréquentes
              </p>
            </div>
          </a>

        </div>
      </div>

      {/* Formulaire + Infos */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '72px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '60px', alignItems: 'start' }}>

          {/* Formulaire */}
          <div>
            <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '10px' }}>
              Formulaire de contact
            </p>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 300, color: 'var(--dark)', marginBottom: '8px' }}>
              Envoyez-nous un message
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, marginBottom: '36px', lineHeight: 1.6 }}>
              Remplissez ce formulaire et votre message sera envoyé directement à notre équipe via WhatsApp.
            </p>

            {submitted ? (
              <div style={{ padding: '40px', background: 'rgba(46,125,50,0.06)', border: '1px solid rgba(46,125,50,0.2)', textAlign: 'center' }}>
                <p style={{ fontSize: '48px', marginBottom: '16px' }}>✅</p>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--dark)', marginBottom: '10px' }}>
                  Message envoyé !
                </p>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.7 }}>
                  Votre message a été transmis à notre équipe via WhatsApp. Nous vous répondrons dans les meilleurs délais.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ nom: '', email: '', sujet: '', message: '', type: 'question' }) }}
                  style={{ marginTop: '20px', padding: '12px 28px', background: 'var(--dark)', color: 'var(--gold)', border: 'none', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                >
                  Nouveau message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* Type de demande */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    Type de demande *
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {[
                      { val: 'question', label: '❓ Question produit' },
                      { val: 'commande', label: '🛍️ Ma commande' },
                      { val: 'retour', label: '🔄 Retour / Remboursement' },
                      { val: 'partenariat', label: '🤝 Partenariat' },
                      { val: 'autre', label: '💬 Autre' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setForm({ ...form, type: opt.val })}
                        style={{
                          padding: '8px 14px',
                          border: '1px solid',
                          borderColor: form.type === opt.val ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                          background: form.type === opt.val ? 'rgba(201,169,110,0.12)' : 'white',
                          color: form.type === opt.val ? 'var(--dark)' : 'var(--text-muted)',
                          fontSize: '12px',
                          cursor: 'pointer',
                          fontFamily: 'var(--font-sans)',
                          transition: 'all 0.15s',
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nom + Email */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Nom complet *
                    </label>
                    <input
                      required
                      type="text"
                      name="nom"
                      value={form.nom}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      style={{ width: '100%', padding: '13px 16px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      style={{ width: '100%', padding: '13px 16px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none' }}
                    />
                  </div>
                </div>

                {/* Sujet */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Sujet *
                  </label>
                  <input
                    required
                    type="text"
                    name="sujet"
                    value={form.sujet}
                    onChange={handleChange}
                    placeholder="Ex: Question sur le Sérum Anti-Taches"
                    style={{ width: '100%', padding: '13px 16px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none' }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Message *
                  </label>
                  <textarea
                    required
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Décrivez votre demande en détail..."
                    style={{ width: '100%', padding: '13px 16px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none', resize: 'vertical' }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    padding: '16px 32px',
                    background: loading ? 'rgba(26,22,20,0.5)' : 'var(--dark)',
                    color: 'var(--gold)',
                    border: 'none',
                    fontSize: '11px',
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    transition: 'all 0.2s',
                  }}
                >
                  {loading ? (
                    <>Envoi en cours...</>
                  ) : (
                    <><span style={{ fontSize: '16px' }}>📲</span> Envoyer via WhatsApp</>
                  )}
                </button>

                <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  En soumettant ce formulaire, vous serez redirigé vers WhatsApp avec votre message pré-rempli pour notre équipe.
                </p>
              </form>
            )}
          </div>

          {/* Informations de contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>
              Informations
            </p>

            {/* Adresse */}
            <div style={{ padding: '20px', background: 'white', border: '1px solid rgba(201,169,110,0.15)' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '22px', flexShrink: 0 }}>📍</span>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>Adresse</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.7 }}>
                    Cotonou, République du Bénin<br />
                    Afrique de l'Ouest
                  </p>
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div style={{ padding: '20px', background: 'white', border: '1px solid rgba(201,169,110,0.15)' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '22px', flexShrink: 0 }}>🕐</span>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)', marginBottom: '10px' }}>Horaires d'ouverture</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {[
                      { jour: 'Lundi — Vendredi', heure: '8h00 — 20h00' },
                      { jour: 'Samedi', heure: '9h00 — 18h00' },
                      { jour: 'Dimanche', heure: 'Fermé' },
                    ].map((h) => (
                      <div key={h.jour} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 300 }}>
                        <span style={{ color: 'var(--text-muted)' }}>{h.jour}</span>
                        <span style={{ color: h.heure === 'Fermé' ? '#C62828' : 'var(--dark)', fontWeight: h.heure !== 'Fermé' ? 400 : 300 }}>
                          {h.heure}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Temps de réponse */}
            <div style={{ padding: '20px', background: 'white', border: '1px solid rgba(201,169,110,0.15)' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '22px', flexShrink: 0 }}>⚡</span>
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)', marginBottom: '10px' }}>Temps de réponse</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      { canal: 'WhatsApp', temps: '< 2 heures', color: '#25D366' },
                      { canal: 'Email', temps: '< 24 heures', color: 'var(--gold)' },
                      { canal: 'Formulaire', temps: '< 24 heures', color: 'var(--gold)' },
                    ].map((c) => (
                      <div key={c.canal} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300 }}>{c.canal}</span>
                        <span style={{ fontSize: '11px', color: c.color, fontWeight: 500, letterSpacing: '0.5px' }}>{c.temps}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div style={{ padding: '20px', background: 'var(--dark)', border: '1px solid rgba(201,169,110,0.1)' }}>
              <p style={{ fontSize: '12px', fontWeight: 500, color: 'white', marginBottom: '14px' }}>
                Suivez-nous
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { label: 'Facebook', icon: 'f' },
                  { label: 'Instagram', icon: 'ig' },
                  { label: 'TikTok', icon: 'tt' },
                  { label: 'YouTube', icon: 'yt' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    title={s.label}
                    style={{
                      width: '38px',
                      height: '38px',
                      border: '1px solid rgba(201,169,110,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'rgba(255,255,255,0.4)',
                      textDecoration: 'none',
                      fontSize: '11px',
                      fontWeight: 500,
                      transition: 'all 0.2s',
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}