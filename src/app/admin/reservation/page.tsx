'use client'

import { useEffect, useState } from 'react'

interface Reservation {
  id: string
  name: string
  phone: string
  date: string
  slot: string
  status: string
  createdAt: string
}

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  pending:   { bg: 'rgba(201,169,110,0.15)', color: '#8B6914' },
  confirmed: { bg: 'rgba(46,125,50,0.1)',    color: '#2E7D32' },
  cancelled: { bg: 'rgba(198,40,40,0.1)',    color: '#C62828' },
}

const STATUS_LABELS: Record<string, string> = {
  pending:   'En attente',
  confirmed: 'Confirmé',
  cancelled: 'Annulé',
}

const STATUS_ICONS: Record<string, string> = {
  pending:   '⏳',
  confirmed: '✓',
  cancelled: '✕',
}

const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split('-')
  return `${d} ${MONTHS[parseInt(m) - 1]} ${y}`
}

export default function AdminReservationPage() {
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Reservation | null>(null)
  const [updating, setUpdating] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('TOUS')
  const [showConfirmAnnulation, setShowConfirmAnnulation] = useState(false)

  const fetchReservations = () => {
    setLoading(true)
    fetch('/api/admin/reservations')
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setReservations(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  useEffect(() => { fetchReservations() }, [])

  const handleStatus = async (id: string, status: string) => {
    setUpdating(true)
    try {
      await fetch(`/api/admin/reservations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      fetchReservations()
      setSelected(prev => prev ? { ...prev, status } : null)
    } finally {
      setUpdating(false)
      setShowConfirmAnnulation(false)
    }
  }

  const handleWhatsApp = (r: Reservation) => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
    const message = encodeURIComponent(
      `Bonjour ${r.name} 👋\n\n` +
      `Nous confirmons votre rendez-vous chez *${process.env.NEXT_PUBLIC_SHOP_NAME || 'BRILLANCE SKIN'}*.\n\n` +
      `📅 *Date :* ${formatDate(r.date)}\n` +
      `🕐 *Heure :* ${r.slot}\n\n` +
      `Merci de nous contacter si vous souhaitez modifier ou annuler votre rendez-vous. 🙏`
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
  }

  const reservationsFiltrees = filterStatus === 'TOUS'
    ? reservations
    : reservations.filter(r => r.status === filterStatus)

  const statsCount = (status: string) => reservations.filter(r => r.status === status).length

  return (
    <div style={{ padding: '48px', fontFamily: 'var(--font-sans)' }}>

      {/* Header */}
      <div style={{ marginBottom: '36px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
          Gestion des rendez-vous
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'var(--dark)' }}>
            Réservations ({reservations.length})
          </h1>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Confirmées
            </p>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 300, color: '#2E7D32' }}>
              {statsCount('confirmed')}
            </p>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setFilterStatus('TOUS')}
          style={{
            padding: '10px 18px',
            background: filterStatus === 'TOUS' ? 'var(--dark)' : 'white',
            border: '1px solid rgba(201,169,110,0.2)',
            color: filterStatus === 'TOUS' ? 'var(--gold)' : 'var(--text-muted)',
            fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase',
            cursor: 'pointer', fontFamily: 'var(--font-sans)',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}
        >
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 300 }}>{reservations.length}</span>
          Toutes
        </button>

        {['pending', 'confirmed', 'cancelled'].map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            style={{
              padding: '10px 18px',
              background: filterStatus === s ? STATUS_COLORS[s].bg : 'white',
              border: `1px solid ${filterStatus === s ? STATUS_COLORS[s].color : 'rgba(201,169,110,0.15)'}`,
              color: STATUS_COLORS[s].color,
              fontSize: '9px', letterSpacing: '1.5px', textTransform: 'uppercase',
              cursor: 'pointer', fontFamily: 'var(--font-sans)',
              display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.15s',
            }}
          >
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 300 }}>{statsCount(s)}</span>
            {STATUS_LABELS[s]}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Chargement...</p>
      ) : reservationsFiltrees.length === 0 ? (
        <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)', padding: '80px', textAlign: 'center' }}>
          <p style={{ fontSize: '48px', marginBottom: '16px' }}>📅</p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Aucune réservation {filterStatus !== 'TOUS' ? `"${STATUS_LABELS[filterStatus]}"` : ''}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300 }}>
            Les réservations effectuées par les clients apparaîtront ici.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 400px' : '1fr', gap: '24px', alignItems: 'start' }}>

          {/* Liste */}
          <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)', overflow: 'hidden' }}>

            {/* En-têtes */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px 130px 140px', padding: '14px 20px', background: 'var(--dark)', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
              <span>Client</span>
              <span>Téléphone</span>
              <span>Créneau</span>
              <span>Statut</span>
              <span>Date RDV</span>
            </div>

            {reservationsFiltrees.map((r, i) => {
              const isSelected = selected?.id === r.id
              const isCancelled = r.status === 'cancelled'

              return (
                <div
                  key={r.id}
                  onClick={() => setSelected(isSelected ? null : r)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 120px 130px 140px',
                    padding: '16px 20px',
                    borderBottom: '1px solid rgba(201,169,110,0.08)',
                    alignItems: 'center',
                    background: isSelected
                      ? 'rgba(201,169,110,0.06)'
                      : isCancelled ? 'rgba(198,40,40,0.03)'
                      : i % 2 === 0 ? 'white' : '#FDFAF6',
                    cursor: 'pointer',
                    borderLeft: isSelected
                      ? '3px solid var(--gold)'
                      : isCancelled ? '3px solid rgba(198,40,40,0.3)'
                      : '3px solid transparent',
                    transition: 'all 0.15s',
                    opacity: isCancelled ? 0.65 : 1,
                  }}
                >
                  {/* Nom */}
                  <div>
                    <p style={{ fontSize: '13px', color: 'var(--dark)', fontWeight: 500 }}>{r.name}</p>
                    <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {new Date(r.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                    </p>
                  </div>

                  {/* Téléphone */}
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{r.phone}</span>

                  {/* Créneau */}
                  <div>
                    <p style={{ fontSize: '13px', color: 'var(--gold-dark)', fontWeight: 600 }}>{r.slot}</p>
                  </div>

                  {/* Statut */}
                  <span style={{
                    padding: '4px 10px',
                    background: STATUS_COLORS[r.status]?.bg || 'transparent',
                    color: STATUS_COLORS[r.status]?.color || 'var(--text-muted)',
                    fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase',
                    display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap',
                  }}>
                    {STATUS_ICONS[r.status]} {STATUS_LABELS[r.status] || r.status}
                  </span>

                  {/* Date RDV */}
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {formatDate(r.date)}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Panel détail */}
          {selected && (
            <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.2)', position: 'sticky', top: '24px', overflow: 'hidden' }}>

              {/* Header panel */}
              <div style={{ background: 'var(--dark)', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>
                    Détail réservation
                  </p>
                  <p style={{ fontSize: '16px', color: 'white', fontWeight: 500 }}>{selected.name}</p>
                </div>
                <button
                  onClick={() => { setSelected(null); setShowConfirmAnnulation(false) }}
                  style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '22px', cursor: 'pointer' }}
                >
                  ×
                </button>
              </div>

              <div style={{ padding: '24px', maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>

                {/* Statut actuel */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '12px 16px',
                  background: STATUS_COLORS[selected.status]?.bg,
                  border: `1px solid ${STATUS_COLORS[selected.status]?.color}30`,
                  marginBottom: '20px',
                }}>
                  <span style={{ fontSize: '18px' }}>{STATUS_ICONS[selected.status]}</span>
                  <div>
                    <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: STATUS_COLORS[selected.status]?.color, marginBottom: '2px' }}>
                      Statut actuel
                    </p>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: STATUS_COLORS[selected.status]?.color }}>
                      {STATUS_LABELS[selected.status]}
                    </p>
                  </div>
                </div>

                {/* Infos RDV */}
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px' }}>
                    Informations
                  </p>
                  {[
                    { label: '👤 Nom', value: selected.name },
                    { label: '📞 Téléphone', value: selected.phone },
                    { label: '📅 Date', value: formatDate(selected.date) },
                    { label: '🕐 Heure', value: selected.slot },
                    { label: '🗓 Créé le', value: new Date(selected.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(201,169,110,0.08)' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{label}</span>
                      <span style={{ fontSize: '13px', color: 'var(--dark)', fontWeight: 500 }}>{value}</span>
                    </div>
                  ))}
                </div>

                {/* Actions statut */}
                {selected.status !== 'cancelled' && (
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '10px' }}>
                      Mettre à jour le statut
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {['pending', 'confirmed'].map(s => (
                        <button
                          key={s}
                          onClick={() => !updating && s !== selected.status && handleStatus(selected.id, s)}
                          disabled={updating || s === selected.status}
                          style={{
                            padding: '11px 16px',
                            background: selected.status === s ? STATUS_COLORS[s].bg : 'transparent',
                            border: `1px solid ${selected.status === s ? STATUS_COLORS[s].color : 'rgba(201,169,110,0.2)'}`,
                            color: selected.status === s ? STATUS_COLORS[s].color : 'var(--text-muted)',
                            fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
                            cursor: s === selected.status || updating ? 'default' : 'pointer',
                            fontFamily: 'var(--font-sans)', textAlign: 'left',
                            display: 'flex', alignItems: 'center', gap: '10px',
                            transition: 'all 0.15s',
                            opacity: updating && s !== selected.status ? 0.5 : 1,
                          }}
                        >
                          <span style={{ fontSize: '14px' }}>{STATUS_ICONS[s]}</span>
                          {STATUS_LABELS[s]}
                          {selected.status === s && <span style={{ marginLeft: 'auto', fontSize: '10px' }}>← Actuel</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* WhatsApp */}
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '10px' }}>
                    Contacter le client
                  </p>
                  <button
                    onClick={() => handleWhatsApp(selected)}
                    style={{
                      width: '100%', padding: '13px 16px',
                      background: 'rgba(37,211,102,0.1)',
                      border: '1px solid rgba(37,211,102,0.3)',
                      color: '#25D366', fontSize: '10px', letterSpacing: '2px',
                      textTransform: 'uppercase', cursor: 'pointer',
                      fontFamily: 'var(--font-sans)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 500,
                    }}
                  >
                    <span style={{ fontSize: '16px' }}>📲</span>
                    Confirmer sur WhatsApp
                  </button>
                </div>

                {/* Annulation */}
                {selected.status !== 'cancelled' && (
                  <div style={{ borderTop: '1px solid rgba(198,40,40,0.15)', paddingTop: '20px' }}>
                    <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: '#C62828', marginBottom: '10px' }}>
                      Zone dangereuse
                    </p>
                    {!showConfirmAnnulation ? (
                      <button
                        onClick={() => setShowConfirmAnnulation(true)}
                        style={{
                          width: '100%', padding: '13px 16px',
                          background: 'rgba(198,40,40,0.07)',
                          border: '1px solid rgba(198,40,40,0.25)',
                          color: '#C62828', fontSize: '10px', letterSpacing: '2px',
                          textTransform: 'uppercase', cursor: 'pointer',
                          fontFamily: 'var(--font-sans)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        }}
                      >
                        ✕ Annuler ce rendez-vous
                      </button>
                    ) : (
                      <div style={{ background: 'rgba(198,40,40,0.07)', border: '1px solid rgba(198,40,40,0.25)', padding: '20px' }}>
                        <p style={{ fontSize: '13px', color: '#C62828', marginBottom: '6px', fontWeight: 500 }}>
                          Confirmer l'annulation ?
                        </p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', fontWeight: 300, lineHeight: 1.5 }}>
                          Cette action est irréversible. Le rendez-vous sera marqué comme annulé.
                        </p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button
                            onClick={() => handleStatus(selected.id, 'cancelled')}
                            disabled={updating}
                            style={{
                              flex: 1, padding: '11px', background: '#C62828',
                              color: 'white', border: 'none', fontSize: '10px',
                              letterSpacing: '2px', textTransform: 'uppercase',
                              cursor: 'pointer', fontFamily: 'var(--font-sans)',
                              fontWeight: 600, opacity: updating ? 0.6 : 1,
                            }}
                          >
                            {updating ? 'En cours...' : 'Oui, annuler'}
                          </button>
                          <button
                            onClick={() => setShowConfirmAnnulation(false)}
                            style={{
                              flex: 1, padding: '11px', background: 'none',
                              border: '1px solid rgba(201,169,110,0.3)',
                              color: 'var(--text-muted)', fontSize: '10px',
                              letterSpacing: '2px', textTransform: 'uppercase',
                              cursor: 'pointer', fontFamily: 'var(--font-sans)',
                            }}
                          >
                            Garder
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {selected.status === 'cancelled' && (
                  <div style={{ background: 'rgba(198,40,40,0.07)', border: '1px solid rgba(198,40,40,0.2)', padding: '16px', textAlign: 'center' }}>
                    <p style={{ fontSize: '13px', color: '#C62828', marginBottom: '4px', fontWeight: 500 }}>✕ Rendez-vous annulé</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300 }}>Ce rendez-vous a été annulé.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}