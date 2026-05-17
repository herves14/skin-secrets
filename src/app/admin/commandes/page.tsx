'use client'

import { useEffect, useState, useRef } from 'react'
import { formatPrix } from '@/lib/format'

interface CommandeItem {
  produitId: string
  nom: string
  prix: number
  quantite: number
  sousTotal: number
}

interface Commande {
  id: string
  reference: string
  items: CommandeItem[]
  total: number
  statut: string
  clientNom: string | null
  clientTel: string | null
  note: string | null
  createdAt: string
}

const STATUTS = ['EN_ATTENTE', 'CONFIRME', 'PAYE', 'EXPEDIE', 'ANNULE']

const STATUT_COLORS: Record<string, { bg: string; color: string }> = {
  EN_ATTENTE: { bg: 'rgba(201,169,110,0.15)', color: '#8B6914' },
  CONFIRME:   { bg: 'rgba(46,125,50,0.1)',    color: '#2E7D32' },
  PAYE:       { bg: 'rgba(21,101,192,0.1)',   color: '#1565C0' },
  EXPEDIE:    { bg: 'rgba(106,27,154,0.1)',   color: '#6A1B9A' },
  ANNULE:     { bg: 'rgba(198,40,40,0.1)',    color: '#C62828' },
}

const STATUT_LABELS: Record<string, string> = {
  EN_ATTENTE: 'En attente',
  CONFIRME:   'Confirmé',
  PAYE:       'Payé',
  EXPEDIE:    'Expédié',
  ANNULE:     'Annulé',
}

const STATUT_ICONS: Record<string, string> = {
  EN_ATTENTE: '⏳',
  CONFIRME:   '✓',
  PAYE:       '💰',
  EXPEDIE:    '🚚',
  ANNULE:     '✕',
}

const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']
const MONTHS_SHORT = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc']

function formatDateFr(dateStr: string) {
  const d = new Date(dateStr)
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`
}

export default function AdminCommandesPage() {
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Commande | null>(null)
  const [updating, setUpdating] = useState(false)
  const [showConfirmAnnulation, setShowConfirmAnnulation] = useState(false)
  const [filterStatut, setFilterStatut] = useState<string>('TOUS')
  const [showCalendar, setShowCalendar] = useState(false)
  const [calYear, setCalYear] = useState(new Date().getFullYear())
  const [calMonth, setCalMonth] = useState(new Date().getMonth())
  const [dateFrom, setDateFrom] = useState<string | null>(null)
  const [dateTo, setDateTo] = useState<string | null>(null)
  const [pickingEnd, setPickingEnd] = useState(false)
  const calendarRef = useRef<HTMLDivElement>(null)

  const fetchCommandes = (from?: string | null, to?: string | null) => {
    setLoading(true)
    let url = '/api/admin/commandes'
    const params = new URLSearchParams()
    if (from) params.set('dateFrom', from)
    if (to) params.set('dateTo', to)
    if (params.toString()) url += '?' + params.toString()
    fetch(url)
      .then(r => r.json())
      .then(data => { if (Array.isArray(data)) setCommandes(data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  useEffect(() => { fetchCommandes() }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setShowCalendar(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleStatut = async (id: string, statut: string) => {
    setUpdating(true)
    try {
      await fetch(`/api/admin/commandes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statut }),
      })
      fetchCommandes(dateFrom, dateTo)
      setSelected(prev => prev ? { ...prev, statut } : null)
    } finally {
      setUpdating(false)
      setShowConfirmAnnulation(false)
    }
  }

  const confirmerAnnulation = () => {
    if (!selected) return
    handleStatut(selected.id, 'ANNULE')
  }

  const handleRelanceWhatsApp = (commande: Commande) => {
    const ref = commande.reference.slice(-8).toUpperCase()
    const shopName = process.env.NEXT_PUBLIC_SHOP_NAME || 'BRILLANCE SKIN'
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
    const items = commande.items as CommandeItem[]
    const lignes = items
      .map(item => `▸ ${item.nom} × ${item.quantite} = ${new Intl.NumberFormat('fr-FR').format(item.sousTotal)} FCFA`)
      .join('\n')
    const message = encodeURIComponent(
      `Bonjour 👋\n\nNous revenons vers vous concernant votre commande *#${ref}* passée sur *${shopName}*.\n\n` +
      `📋 *Récapitulatif :*\n${lignes}\n\n` +
      `💰 *Total : ${new Intl.NumberFormat('fr-FR').format(commande.total)} FCFA*\n\n` +
      `Votre commande est en attente de paiement. Merci de procéder au dépôt dès que possible. 🙏`
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
  }

  // ─── CALENDRIER ───────────────────────────────────────────────────────────
  const selectDay = (dateStr: string) => {
    if (!dateFrom || !pickingEnd) {
      setDateFrom(dateStr)
      setDateTo(null)
      setPickingEnd(true)
    } else {
      const from = dateStr < dateFrom ? dateStr : dateFrom
      const to = dateStr < dateFrom ? dateFrom : dateStr
      setDateFrom(from)
      setDateTo(to)
      setPickingEnd(false)
      setShowCalendar(false)
      fetchCommandes(from, to)
    }
  }

  const isInRange = (dateStr: string) => {
    if (!dateFrom || !dateTo) return false
    return dateStr >= dateFrom && dateStr <= dateTo
  }

  const resetDateFilter = () => {
    setDateFrom(null)
    setDateTo(null)
    setPickingEnd(false)
    fetchCommandes()
  }

  const renderCalendar = () => {
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate()
    let startDay = new Date(calYear, calMonth, 1).getDay()
    startDay = startDay === 0 ? 6 : startDay - 1

    return (
      <div style={{
        position: 'absolute', top: '48px', left: 0, zIndex: 100,
        background: 'white', border: '1px solid rgba(201,169,110,0.3)',
        padding: '20px', width: '300px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      }}>
        <p style={{ fontSize: '10px', color: 'var(--gold)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
          {pickingEnd && dateFrom ? '2. Choisir la date de fin' : '1. Choisir la date de début'}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <button
            onClick={() => { let m = calMonth - 1, y = calYear; if (m < 0) { m = 11; y-- } setCalMonth(m); setCalYear(y) }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'var(--text-muted)' }}
          >‹</button>
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)' }}>{MONTHS[calMonth]} {calYear}</span>
          <button
            onClick={() => { let m = calMonth + 1, y = calYear; if (m > 11) { m = 0; y++ } setCalMonth(m); setCalYear(y) }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: 'var(--text-muted)' }}
          >›</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '6px' }}>
          {['L','M','M','J','V','S','D'].map((d, i) => (
            <div key={i} style={{ textAlign: 'center', fontSize: '10px', color: 'var(--text-muted)', padding: '4px 0' }}>{d}</div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
          {Array(startDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
          {Array(daysInMonth).fill(null).map((_, i) => {
            const d = i + 1
            const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
            const isFrom = dateStr === dateFrom
            const isTo = dateStr === dateTo
            const inRange = isInRange(dateStr)
            return (
              <button key={d} onClick={() => selectDay(dateStr)} style={{
                textAlign: 'center', padding: '7px 4px', fontSize: '12px',
                cursor: 'pointer', border: 'none',
                background: isFrom || isTo ? 'var(--gold)' : inRange ? 'rgba(201,169,110,0.15)' : 'transparent',
                color: isFrom || isTo ? 'white' : inRange ? 'var(--gold-dark)' : 'var(--dark)',
                fontWeight: isFrom || isTo ? 600 : 400,
                borderRadius: '4px',
              }}>{d}</button>
            )
          })}
        </div>
        {dateFrom && (
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '12px', borderTop: '1px solid rgba(201,169,110,0.1)', paddingTop: '10px' }}>
            {!dateTo ? `Du ${formatDateFr(dateFrom)} → choisir fin` : `Du ${formatDateFr(dateFrom)} au ${formatDateFr(dateTo)}`}
          </p>
        )}
      </div>
    )
  }

  // ─── EXPORT PDF ───────────────────────────────────────────────────────────
  const exportPDF = async () => {
    const { jsPDF } = await import('jspdf')
    await import('jspdf-autotable')

    const shopName = process.env.NEXT_PUBLIC_SHOP_NAME || 'BRILLANCE SKIN'
    const dateLabel = dateFrom && dateTo
      ? `Du ${formatDateFr(dateFrom)} au ${formatDateFr(dateTo)}`
      : dateFrom ? `Le ${formatDateFr(dateFrom)}` : 'Toutes les commandes'

    const commandesFiltrees = filterStatut === 'TOUS'
      ? commandes
      : commandes.filter(c => c.statut === filterStatut)

    const totalRevenu = commandesFiltrees
      .filter(c => c.statut === 'PAYE' || c.statut === 'EXPEDIE')
      .reduce((sum, c) => sum + c.total, 0)

    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })

    // Header
    doc.setFillColor(26, 22, 20)
    doc.rect(0, 0, 297, 28, 'F')
    doc.setTextColor(201, 169, 110)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text('RAPPORT DES COMMANDES', 14, 10)
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text(shopName, 14, 22)
    doc.setTextColor(201, 169, 110)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text(dateLabel, 297 - 14, 10, { align: 'right' })
    doc.setTextColor(180, 180, 180)
    doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')}`, 297 - 14, 16, { align: 'right' })
    doc.text(`Filtre : ${filterStatut === 'TOUS' ? 'Toutes' : STATUT_LABELS[filterStatut]}`, 297 - 14, 22, { align: 'right' })

    // Stats
    const stats = [
      { label: 'TOTAL COMMANDES', value: String(commandesFiltrees.length) },
      { label: 'REVENU (PAYÉ + EXPÉDIÉ)', value: `${new Intl.NumberFormat('fr-FR').format(totalRevenu)} FCFA` },
      { label: 'EN ATTENTE', value: String(commandesFiltrees.filter(c => c.statut === 'EN_ATTENTE').length) },
      { label: 'ANNULÉES', value: String(commandesFiltrees.filter(c => c.statut === 'ANNULE').length) },
    ]
    const boxW = (297 - 28 - 3 * 6) / 4
    stats.forEach((s, i) => {
      const x = 14 + i * (boxW + 6)
      const y = 34
      doc.setFillColor(250, 247, 242)
      doc.rect(x, y, boxW, 18, 'F')
      doc.setDrawColor(201, 169, 110)
      doc.setLineWidth(0.3)
      doc.rect(x, y, boxW, 18, 'S')
      doc.setTextColor(138, 112, 99)
      doc.setFontSize(7)
      doc.setFont('helvetica', 'normal')
      doc.text(s.label, x + 4, y + 6)
      doc.setTextColor(26, 22, 20)
      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')
      doc.text(s.value, x + 4, y + 14)
    })

    // Tableau
    const rows = commandesFiltrees.map(c => {
      const items = c.items as CommandeItem[]
      return [
        `#${c.reference.slice(-8).toUpperCase()}`,
        items.map(it => `${it.nom} ×${it.quantite}`).join('\n'),
        `${new Intl.NumberFormat('fr-FR').format(c.total)} FCFA`,
        STATUT_LABELS[c.statut] || c.statut,
        new Date(c.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
      ]
    });

    (doc as any).autoTable({
      startY: 58,
      head: [['Référence', 'Articles', 'Total', 'Statut', 'Date']],
      body: rows,
      margin: { left: 14, right: 14 },
      styles: {
        font: 'helvetica', fontSize: 10, cellPadding: 4,
        textColor: [61, 44, 30], lineColor: [240, 232, 216], lineWidth: 0.3,
      },
      headStyles: {
        fillColor: [26, 22, 20], textColor: [201, 169, 110],
        fontSize: 8, fontStyle: 'bold',
      },
      alternateRowStyles: { fillColor: [253, 250, 246] },
      columnStyles: {
        0: { cellWidth: 30, fontStyle: 'bold', textColor: [139, 105, 20] },
        1: { cellWidth: 'auto' },
        2: { cellWidth: 40, fontStyle: 'bold' },
        3: { cellWidth: 30 },
        4: { cellWidth: 35 },
      },
      didParseCell: (data: any) => {
        if (data.section === 'body' && data.column.index === 3) {
          const statut = commandesFiltrees[data.row.index]?.statut
          const colors: Record<string, [number, number, number]> = {
            EN_ATTENTE: [139, 105, 20],
            CONFIRME:   [46, 125, 50],
            PAYE:       [21, 101, 192],
            EXPEDIE:    [106, 27, 154],
            ANNULE:     [198, 40, 40],
          }
          if (statut && colors[statut]) {
            data.cell.styles.textColor = colors[statut]
            data.cell.styles.fontStyle = 'bold'
          }
        }
      },
    })

    // Footer
    const pageCount = (doc as any).internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setFontSize(8)
      doc.setTextColor(138, 112, 99)
      doc.text(
        `${shopName} • Page ${i} / ${pageCount} • ${new Date().toLocaleDateString('fr-FR')}`,
        297 / 2, 205, { align: 'center' }
      )
    }

    const fileName = `commandes_${dateFrom || 'tout'}_${new Date().toLocaleDateString('fr-FR').replace(/\//g, '-')}.pdf`
    doc.save(fileName)
  }

  // ─── FILTRAGE ─────────────────────────────────────────────────────────────
  const commandesFiltrees = filterStatut === 'TOUS'
    ? commandes
    : commandes.filter(c => c.statut === filterStatut)

  const statsCount = (statut: string) => commandes.filter(c => c.statut === statut).length

  const totalRevenu = commandes
    .filter(c => c.statut === 'PAYE' || c.statut === 'EXPEDIE')
    .reduce((sum, c) => sum + c.total, 0)

  return (
    <div style={{ padding: '48px', fontFamily: 'var(--font-sans)' }}>

      {/* Header */}
      <div style={{ marginBottom: '36px' }}>
        <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
          Suivi des commandes
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'var(--dark)' }}>
            Commandes ({commandes.length})
          </h1>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Revenu total (payé + expédié)
            </p>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 300, color: '#2E7D32' }}>
              {formatPrix(totalRevenu)}
            </p>
          </div>
        </div>
      </div>

      {/* Barre d'outils */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative' }} ref={calendarRef}>
          <button
            onClick={() => { setShowCalendar(!showCalendar); setPickingEnd(false) }}
            style={{
              padding: '10px 18px',
              background: dateFrom ? 'rgba(201,169,110,0.1)' : 'white',
              border: `1px solid ${dateFrom ? 'var(--gold)' : 'rgba(201,169,110,0.3)'}`,
              color: dateFrom ? 'var(--gold-dark)' : 'var(--text-muted)',
              fontSize: '11px', letterSpacing: '1px', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            📅 {dateFrom && dateTo ? `${formatDateFr(dateFrom)} → ${formatDateFr(dateTo)}` : dateFrom ? formatDateFr(dateFrom) : 'Filtrer par date'}
          </button>
          {showCalendar && renderCalendar()}
        </div>

        {dateFrom && (
          <button
            onClick={resetDateFilter}
            style={{
              padding: '10px 14px', background: 'none',
              border: '1px solid rgba(198,40,40,0.25)', color: '#C62828',
              fontSize: '11px', cursor: 'pointer', fontFamily: 'var(--font-sans)',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}
          >
            ✕ Effacer le filtre
          </button>
        )}

        <button
          onClick={exportPDF}
          style={{
            padding: '10px 18px', background: 'var(--dark)',
            border: '1px solid var(--dark)', color: 'var(--gold)',
            fontSize: '11px', letterSpacing: '1px', cursor: 'pointer',
            fontFamily: 'var(--font-sans)', display: 'flex', alignItems: 'center', gap: '8px',
            marginLeft: 'auto',
          }}
        >
          ⬇ Exporter PDF
        </button>
      </div>

      {/* Stats par statut */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '28px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setFilterStatut('TOUS')}
          style={{
            padding: '10px 18px',
            background: filterStatut === 'TOUS' ? 'var(--dark)' : 'white',
            border: '1px solid rgba(201,169,110,0.2)',
            color: filterStatut === 'TOUS' ? 'var(--gold)' : 'var(--text-muted)',
            fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase',
            cursor: 'pointer', fontFamily: 'var(--font-sans)',
            display: 'flex', alignItems: 'center', gap: '8px',
          }}
        >
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 300 }}>{commandes.length}</span>
          Toutes
        </button>
        {STATUTS.map(s => (
          <button
            key={s}
            onClick={() => setFilterStatut(s)}
            style={{
              padding: '10px 18px',
              background: filterStatut === s ? STATUT_COLORS[s].bg : 'white',
              border: `1px solid ${filterStatut === s ? STATUT_COLORS[s].color : 'rgba(201,169,110,0.15)'}`,
              color: STATUT_COLORS[s].color,
              fontSize: '9px', letterSpacing: '1.5px', textTransform: 'uppercase',
              cursor: 'pointer', fontFamily: 'var(--font-sans)',
              display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.15s',
            }}
          >
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 300 }}>{statsCount(s)}</span>
            {STATUT_LABELS[s]}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Chargement...</p>
      ) : commandesFiltrees.length === 0 ? (
        <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)', padding: '80px', textAlign: 'center' }}>
          <p style={{ fontSize: '48px', marginBottom: '16px' }}>📭</p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Aucune commande {filterStatut !== 'TOUS' ? `"${STATUT_LABELS[filterStatut]}"` : ''}
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300 }}>
            Les commandes passées via WhatsApp apparaîtront ici automatiquement.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 400px' : '1fr', gap: '24px', alignItems: 'start' }}>

          {/* Liste */}
          <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)', overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 150px 110px 140px', padding: '14px 20px', background: 'var(--dark)', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
              <span>Référence</span><span>Articles</span><span>Total</span><span>Statut</span><span>Date</span>
            </div>

            {commandesFiltrees.map((commande, i) => {
              const items = Array.isArray(commande.items) ? commande.items as CommandeItem[] : []
              const isSelected = selected?.id === commande.id
              const isAnnule = commande.statut === 'ANNULE'
              return (
                <div
                  key={commande.id}
                  onClick={() => setSelected(isSelected ? null : commande)}
                  style={{
                    display: 'grid', gridTemplateColumns: '150px 1fr 150px 110px 140px',
                    padding: '16px 20px', borderBottom: '1px solid rgba(201,169,110,0.08)',
                    alignItems: 'center',
                    background: isSelected ? 'rgba(201,169,110,0.06)' : isAnnule ? 'rgba(198,40,40,0.03)' : i % 2 === 0 ? 'white' : '#FDFAF6',
                    cursor: 'pointer',
                    borderLeft: isSelected ? '3px solid var(--gold)' : isAnnule ? '3px solid rgba(198,40,40,0.3)' : '3px solid transparent',
                    transition: 'all 0.15s', opacity: isAnnule ? 0.65 : 1,
                  }}
                >
                  <div>
                    <span style={{ fontSize: '12px', fontFamily: 'monospace', color: 'var(--gold-dark)', letterSpacing: '0.5px', fontWeight: 600 }}>
                      #{commande.reference.slice(-8).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p style={{ fontSize: '13px', color: 'var(--dark)', marginBottom: '2px' }}>
                      {items.length} article{items.length > 1 ? 's' : ''}
                    </p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {items.slice(0, 2).map(it => it.nom).join(', ')}{items.length > 2 && ` +${items.length - 2}`}
                    </p>
                  </div>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 500, color: isAnnule ? 'var(--text-muted)' : 'var(--dark)', textDecoration: isAnnule ? 'line-through' : 'none' }}>
                    {formatPrix(commande.total)}
                  </span>
                  <span style={{
                    padding: '4px 10px',
                    background: STATUT_COLORS[commande.statut]?.bg || 'transparent',
                    color: STATUT_COLORS[commande.statut]?.color || 'var(--text-muted)',
                    fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase',
                    display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap',
                  }}>
                    {STATUT_ICONS[commande.statut]} {STATUT_LABELS[commande.statut] || commande.statut}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {new Date(commande.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    <br />
                    <span style={{ fontSize: '10px', opacity: 0.7 }}>
                      {new Date(commande.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </span>
                </div>
              )
            })}
          </div>

          {/* Panel détail */}
          {selected && (
            <div style={{ background: 'white', border: '1px solid rgba(201,169,110,0.2)', position: 'sticky', top: '24px', overflow: 'hidden' }}>
              <div style={{ background: 'var(--dark)', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>Détail commande</p>
                  <p style={{ fontFamily: 'monospace', fontSize: '15px', color: 'white', letterSpacing: '1px', fontWeight: 600 }}>
                    #{selected.reference.slice(-8).toUpperCase()}
                  </p>
                </div>
                <button onClick={() => { setSelected(null); setShowConfirmAnnulation(false) }}
                  style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '22px', cursor: 'pointer' }}>×</button>
              </div>

              <div style={{ padding: '24px', maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', background: STATUT_COLORS[selected.statut]?.bg, border: `1px solid ${STATUT_COLORS[selected.statut]?.color}30`, marginBottom: '20px' }}>
                  <span style={{ fontSize: '18px' }}>{STATUT_ICONS[selected.statut]}</span>
                  <div>
                    <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: STATUT_COLORS[selected.statut]?.color, marginBottom: '2px' }}>Statut actuel</p>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: STATUT_COLORS[selected.statut]?.color }}>{STATUT_LABELS[selected.statut]}</p>
                  </div>
                </div>

                <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                  📅 {new Date(selected.createdAt).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>

                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px' }}>Articles commandés</p>
                  {(selected.items as CommandeItem[]).map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(201,169,110,0.08)', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1, marginRight: '12px' }}>
                        <p style={{ fontSize: '13px', color: 'var(--dark)', marginBottom: '3px' }}>{item.nom}</p>
                        <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.quantite} × {formatPrix(item.prix)}</p>
                      </div>
                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '14px', fontWeight: 500, color: 'var(--dark)', flexShrink: 0 }}>{formatPrix(item.sousTotal)}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0 0', alignItems: 'center', borderTop: '2px solid rgba(201,169,110,0.2)', marginTop: '4px' }}>
                    <span style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 500 }}>Total commande</span>
                    <span style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 500, color: 'var(--dark)' }}>{formatPrix(selected.total)}</span>
                  </div>
                </div>

                {selected.statut !== 'ANNULE' && (
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '10px' }}>Mettre à jour le statut</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {STATUTS.filter(s => s !== 'ANNULE').map(s => (
                        <button key={s}
                          onClick={() => !updating && s !== selected.statut && handleStatut(selected.id, s)}
                          disabled={updating || s === selected.statut}
                          style={{
                            padding: '11px 16px',
                            background: selected.statut === s ? STATUT_COLORS[s].bg : 'transparent',
                            border: `1px solid ${selected.statut === s ? STATUT_COLORS[s].color : 'rgba(201,169,110,0.2)'}`,
                            color: selected.statut === s ? STATUT_COLORS[s].color : 'var(--text-muted)',
                            fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
                            cursor: s === selected.statut || updating ? 'default' : 'pointer',
                            fontFamily: 'var(--font-sans)', textAlign: 'left',
                            display: 'flex', alignItems: 'center', gap: '10px', transition: 'all 0.15s',
                            opacity: updating && s !== selected.statut ? 0.5 : 1,
                          }}
                        >
                          <span style={{ fontSize: '14px' }}>{STATUT_ICONS[s]}</span>
                          {STATUT_LABELS[s]}
                          {selected.statut === s && <span style={{ marginLeft: 'auto', fontSize: '10px' }}>← Actuel</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(selected.statut === 'EN_ATTENTE' || selected.statut === 'CONFIRME') && (
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '10px' }}>Relancer le client</p>
                    <button onClick={() => handleRelanceWhatsApp(selected)}
                      style={{
                        width: '100%', padding: '13px 16px',
                        background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.3)',
                        color: '#25D366', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
                        cursor: 'pointer', fontFamily: 'var(--font-sans)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontWeight: 500,
                      }}
                    >
                      <span style={{ fontSize: '16px' }}>📲</span> Relancer sur WhatsApp
                    </button>
                  </div>
                )}

                {selected.statut !== 'ANNULE' && selected.statut !== 'EXPEDIE' && (
                  <div style={{ borderTop: '1px solid rgba(198,40,40,0.15)', paddingTop: '20px' }}>
                    <p style={{ fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: '#C62828', marginBottom: '10px' }}>Zone dangereuse</p>
                    {!showConfirmAnnulation ? (
                      <button onClick={() => setShowConfirmAnnulation(true)}
                        style={{
                          width: '100%', padding: '13px 16px',
                          background: 'rgba(198,40,40,0.07)', border: '1px solid rgba(198,40,40,0.25)',
                          color: '#C62828', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
                          cursor: 'pointer', fontFamily: 'var(--font-sans)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        }}
                      >✕ Annuler cette commande</button>
                    ) : (
                      <div style={{ background: 'rgba(198,40,40,0.07)', border: '1px solid rgba(198,40,40,0.25)', padding: '20px' }}>
                        <p style={{ fontSize: '13px', color: '#C62828', marginBottom: '6px', fontWeight: 500 }}>Confirmer l'annulation ?</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', fontWeight: 300, lineHeight: 1.5 }}>
                          Cette action est irréversible. La commande sera marquée comme annulée.
                        </p>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button onClick={confirmerAnnulation} disabled={updating}
                            style={{ flex: 1, padding: '11px', background: '#C62828', color: 'white', border: 'none', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 600, opacity: updating ? 0.6 : 1 }}>
                            {updating ? 'En cours...' : 'Oui, annuler'}
                          </button>
                          <button onClick={() => setShowConfirmAnnulation(false)}
                            style={{ flex: 1, padding: '11px', background: 'none', border: '1px solid rgba(201,169,110,0.3)', color: 'var(--text-muted)', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>
                            Garder
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {selected.statut === 'ANNULE' && (
                  <div style={{ background: 'rgba(198,40,40,0.07)', border: '1px solid rgba(198,40,40,0.2)', padding: '16px', textAlign: 'center' }}>
                    <p style={{ fontSize: '13px', color: '#C62828', marginBottom: '4px', fontWeight: 500 }}>✕ Commande annulée</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300 }}>Cette commande a été annulée pour non-paiement.</p>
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