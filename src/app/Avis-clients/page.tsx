'use client'

import { useState } from 'react'

interface Avis {
  id: number
  nom: string
  ville: string
  note: number
  produit: string
  date: string
  texte: string
  verifie: boolean
  phototype: string
}

const avisInitial: Avis[] = [
  {
    id: 1,
    nom: 'Aminata K.',
    ville: 'Cotonou, Bénin',
    note: 5,
    produit: 'Sérum Anti-Taches Puissance 4',
    date: '12 Avril 2025',
    texte: "Ce sérum a transformé ma peau en moins de 4 semaines ! Mes taches post-acné ont clairement diminué. Je l'utilise matin et soir et le résultat est impressionnant. Ma peau est plus lumineuse et uniforme. Je recommande vraiment !",
    verifie: true,
    phototype: 'V',
  },
  {
    id: 2,
    nom: 'Fatoumata D.',
    ville: 'Abidjan, Côte d\'Ivoire',
    note: 5,
    produit: 'Crème Éclaircissante Taches',
    date: '5 Avril 2025',
    texte: "Enfin une crème formulée pour les peaux comme la mienne ! Le résultat est visible dès 2 semaines. Ma peau est douce, lumineuse et mes taches ont vraiment diminué. Le packaging est luxueux et l'odeur est très agréable.",
    verifie: true,
    phototype: 'VI',
  },
  {
    id: 3,
    nom: 'Marie-Claire B.',
    ville: 'Paris, France',
    note: 5,
    produit: 'Sérum Hydratation 24H',
    date: '28 Mars 2025',
    texte: "Ma peau était vraiment déshydratée après l'hiver. Ce sérum a tout changé ! Après une semaine d'utilisation, ma peau est repulpée et les petites ridules de déshydratation ont disparu. J'adore la texture légère qui pénètre immédiatement.",
    verifie: true,
    phototype: 'III',
  },
  {
    id: 4,
    nom: 'Aïssatou M.',
    ville: 'Dakar, Sénégal',
    note: 4,
    produit: 'Huile Soin Métamorphose',
    date: '20 Mars 2025',
    texte: "Cette huile est vraiment polyvalente ! Je l'utilise sur le corps et dans mes cheveux. Ma peau est hydratée toute la journée et mes cheveux sont brillants. Je retire une étoile car le flacon est un peu difficile à doser au début.",
    verifie: true,
    phototype: 'V',
  },
  {
    id: 5,
    nom: 'Sandrine O.',
    ville: 'Lyon, France',
    note: 5,
    produit: 'Baume Émollient Apaisant',
    date: '15 Mars 2025',
    texte: "J'ai une peau atopique depuis des années et j'ai essayé des dizaines de produits. Ce baume est le seul qui apaise vraiment les démangeaisons dès la première application. Ma peau est réparée et confortable. Une vraie révélation !",
    verifie: true,
    phototype: 'II',
  },
  {
    id: 6,
    nom: 'Rokiatou T.',
    ville: 'Bamako, Mali',
    note: 5,
    produit: 'Crème Solaire Anti-Taches SPF50+',
    date: '10 Mars 2025',
    texte: "La meilleure crème solaire que j'ai jamais utilisée pour ma peau foncée ! Pas de film blanc, s'applique parfaitement et protège vraiment. Mes taches n'empirent plus en saison chaude. Je l'utilise tous les matins.",
    verifie: true,
    phototype: 'VI',
  },
  {
    id: 7,
    nom: 'Céleste N.',
    ville: 'Douala, Cameroun',
    note: 5,
    produit: 'Soin Repulpant Unifiant',
    date: '2 Mars 2025',
    texte: "À 45 ans je cherchais un soin vraiment efficace contre les rides. Ce soin repulpant est incroyable ! Dès la 3ème semaine ma peau est visiblement plus ferme et les rides sont atténuées. Le teint est unifié et lumineux.",
    verifie: true,
    phototype: 'IV',
  },
  {
    id: 8,
    nom: 'Nadia F.',
    ville: 'Casablanca, Maroc',
    note: 4,
    produit: 'Huile de Douche Émolliente',
    date: '22 Février 2025',
    texte: "Une huile de douche qui tient toutes ses promesses pour les peaux sèches. Ma peau est douce et hydratée après chaque douche sans besoin de crème supplémentaire. Le parfum est subtil et agréable. Très bonne qualité.",
    verifie: true,
    phototype: 'III',
  },
  {
    id: 9,
    nom: 'Mariam C.',
    ville: 'Lomé, Togo',
    note: 5,
    produit: 'Sérum Anti-Taches Puissance 4',
    date: '14 Février 2025',
    texte: "Mes taches de grossesse qui résistaient à tout depuis 2 ans ont enfin commencé à s'atténuer ! Je suis époustouflée par les résultats. La texture est légère et non grasse. Livraison rapide et packaging soigné.",
    verifie: true,
    phototype: 'V',
  },
  {
    id: 10,
    nom: 'Inès B.',
    ville: 'Marseille, France',
    note: 5,
    produit: 'Gommage Corps Éclat',
    date: '5 Février 2025',
    texte: "Ce gommage est une merveille ! Ma peau est lisse comme de la soie après chaque utilisation. Les billes de roche volcanique exfolient en douceur sans agresser la peau. L'odeur est divine. Je rachète régulièrement.",
    verifie: true,
    phototype: 'III',
  },
  {
    id: 11,
    nom: 'Khadija A.',
    ville: 'Ouagadougou, Burkina Faso',
    note: 5,
    produit: 'Lait Corps Éclaircissant Taches',
    date: '28 Janvier 2025',
    texte: "Ce lait corps est devenu mon indispensable ! Il hydrate en profondeur et unifie le teint de mon corps progressivement. Pas de résultat magique du jour au lendemain mais après 3 semaines la différence est vraiment visible.",
    verifie: true,
    phototype: 'V',
  },
  {
    id: 12,
    nom: 'Sophie M.',
    ville: 'Bruxelles, Belgique',
    note: 4,
    produit: 'Sérum Hydratation 24H',
    date: '18 Janvier 2025',
    texte: "Excellent sérum hydratant, ma peau tiraille beaucoup moins depuis que je l'utilise. Texture agréable et absorption rapide. Je retire une étoile car j'aurais aimé un conditionnement plus grand pour le prix.",
    verifie: true,
    phototype: 'II',
  },
]

const NOTES = [5, 4, 3, 2, 1]
const PHOTOTYPES = ['Tous', 'I', 'II', 'III', 'IV', 'V', 'VI']
const PHOTOTYPE_COLORS = ['#F5DEB3', '#E8C99A', '#D2A679', '#C08050', '#8B5E3C', '#5C3317']

export default function AvisClientsPage() {
  const [listeAvis, setListeAvis] = useState<Avis[]>(avisInitial)
  const [filterNote, setFilterNote] = useState<number | null>(null)
  const [filterPhototype, setFilterPhototype] = useState('Tous')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ nom: '', ville: '', produit: '', note: 5, texte: '', phototype: 'III' })
  const [submitted, setSubmitted] = useState(false)

  // Recalcul dynamique des stats basé sur l'état local complet
  const totalAvis = listeAvis.length
  const moyenneNote = totalAvis > 0 ? (listeAvis.reduce((s, a) => s + a.note, 0) / totalAvis).toFixed(1) : '0.0'
  const repartition = NOTES.map((n) => {
    const count = listeAvis.filter((a) => a.note === n).length
    return {
      note: n,
      count,
      pct: totalAvis > 0 ? Math.round((count / totalAvis) * 100) : 0,
    }
  })

  const avisFiltres = listeAvis.filter((a) => {
    if (filterNote && a.note !== filterNote) return false
    if (filterPhototype !== 'Tous' && a.phototype !== filterPhototype) return false
    return true
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    
    // Simulation d'injection locale immédiate de l'avis en mode anonymisé / non vérifié au départ
    const nouvelAvis: Avis = {
      id: listeAvis.length + 1,
      nom: formData.nom,
      ville: formData.ville,
      note: formData.note,
      produit: formData.produit,
      date: "Aujourd'hui",
      texte: formData.texte,
      verifie: false,
      phototype: formData.phototype
    }

    setTimeout(() => {
      setListeAvis([nouvelAvis, ...listeAvis])
      setShowForm(false)
      setSubmitted(false)
      setFormData({ nom: '', ville: '', produit: '', note: 5, texte: '', phototype: 'III' })
    }, 2000)
  }

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)', minHeight: '100vh', color: 'var(--dark)' }}>

      {/* Hero */}
      <div style={{ background: 'var(--dark)', padding: '60px 24px', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Témoignages
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 300, color: 'white', marginBottom: '16px', letterSpacing: '-0.5px' }}>
          Avis de nos Clients
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', fontWeight: 300, maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
          Découvrez les retours d'expérience et analyses de nos utilisateurs sur l'efficacité de nos formules.
        </p>
      </div>

      {/* Stats globales - Grid Responsiveness optimisé */}
      <div style={{ background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.2)', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', alignItems: 'center', maxWidth: '1100px', margin: '0 auto' }}>

          {/* Note moyenne */}
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '64px', fontWeight: 300, color: 'var(--dark)', lineHeight: 1, margin: 0 }}>
              {moyenneNote}
            </p>
            <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', margin: '12px 0' }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 10 10">
                  <polygon
                    points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                    fill={i < Math.round(parseFloat(moyenneNote)) ? 'var(--gold)' : 'rgba(201,169,110,0.25)'}
                  />
                </svg>
              ))}
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '0.5px', margin: 0 }}>
              {totalAvis} avis au total
            </p>
          </div>

          {/* Répartition Graphique */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {repartition.map((r) => (
              <div key={r.note} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', width: '14px', textAlign: 'right' }}>
                  {r.note}
                </span>
                <div style={{ flex: 1, height: '6px', background: 'rgba(201,169,110,0.15)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${r.pct}%`, background: 'var(--dark)', transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', width: '32px', textAlign: 'right' }}>
                  {r.pct}%
                </span>
              </div>
            ))}
          </div>

          {/* CTA Brutaliste */}
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', fontWeight: 300 }}>
              Partagez votre propre protocole.
            </p>
            <button
              onClick={() => setShowForm(true)}
              style={{
                padding: '14px 28px',
                background: 'var(--dark)',
                color: 'white',
                border: '1px solid var(--dark)',
                fontSize: '11px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                width: '100%',
                transition: 'all 0.2s'
              }}
            >
              Laisser un avis
            </button>
          </div>

        </div>
      </div>

      {/* Filtres Combinés Multi-axes */}
      <div style={{ padding: '24px', background: 'white', borderBottom: '1px solid rgba(201,169,110,0.15)', display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Ligne 1 : Filtres Notes */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', width: '90px' }}>Notes :</span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setFilterNote(null)}
              style={{
                padding: '6px 14px',
                border: '1px solid',
                borderColor: filterNote === null ? 'var(--dark)' : 'rgba(0,0,0,0.1)',
                background: filterNote === null ? 'var(--dark)' : 'transparent',
                color: filterNote === null ? 'white' : 'var(--text-muted)',
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              Toutes
            </button>
            {NOTES.map((n) => (
              <button
                key={n}
                onClick={() => setFilterNote(filterNote === n ? null : n)}
                style={{
                  padding: '6px 12px',
                  border: '1px solid',
                  borderColor: filterNote === n ? 'var(--gold)' : 'rgba(0,0,0,0.1)',
                  background: filterNote === n ? 'rgba(201,169,110,0.1)' : 'transparent',
                  color: 'var(--dark)',
                  fontSize: '11px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {n} ★
              </button>
            ))}
          </div>
        </div>

        {/* Ligne 2 : Filtres Phototypes */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', width: '90px' }}>Phototypes :</span>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {PHOTOTYPES.map((pt) => (
              <button
                key={pt}
                onClick={() => setFilterPhototype(pt)}
                style={{
                  padding: '6px 14px',
                  border: '1px solid',
                  borderColor: filterPhototype === pt ? 'var(--dark)' : 'rgba(0,0,0,0.1)',
                  background: filterPhototype === pt ? 'var(--dark)' : 'transparent',
                  color: filterPhototype === pt ? 'white' : 'var(--text-muted)',
                  fontSize: '11px',
                  cursor: 'pointer',
                }}
              >
                {pt === 'Tous' ? 'Tous les types' : `Type ${pt}`}
              </button>
            ))}
          </div>
          
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            {avisFiltres.length} résultat(s)
          </span>
        </div>
      </div>

      {/* Grille Principale Brutaliste CSS Grid Adaptive */}
      <div style={{ padding: '40px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        {avisFiltres.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', border: '1px dashed rgba(0,0,0,0.15)' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--text-muted)', fontWeight: 300 }}>
              Aucun retour ne correspond à cette sélection.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {avisFiltres.map((a) => (
              <div
                key={a.id}
                style={{
                  background: 'white',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.01)'
                }}
              >
                {/* Entête Carte */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '16px',
                      color: 'white',
                      flexShrink: 0,
                    }}>
                      {a.nom.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--dark)', margin: 0 }}>
                        {a.nom}
                      </p>
                      <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0, fontWeight: 300 }}>
                        {a.ville}
                      </p>
                    </div>
                  </div>

                  <span style={{
                    padding: '3px 8px',
                    background: 'rgba(0,0,0,0.04)',
                    fontSize: '9px',
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                    color: 'var(--dark)',
                    fontWeight: 500
                  }}>
                    Phototype {a.phototype}
                  </span>
                </div>

                {/* Étoiles & Date */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="12" height="12" viewBox="0 0 10 10">
                        <polygon
                          points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                          fill={i < a.note ? 'var(--gold)' : 'rgba(201,169,110,0.2)'}
                        />
                      </svg>
                    ))}
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {a.date}
                  </span>
                </div>

                {/* Ligne contextuelle Produit */}
                <div style={{
                  padding: '10px 14px',
                  background: 'var(--cream-deep)',
                  borderLeft: '2px solid var(--dark)',
                  fontSize: '12px',
                  color: 'var(--dark)',
                  fontWeight: 400
                }}>
                  {a.produit}
                </div>

                {/* Texte Témoignage */}
                <p style={{
                  fontSize: '13.5px',
                  color: 'rgba(0,0,0,0.8)',
                  lineHeight: 1.7,
                  fontWeight: 300,
                  margin: 0,
                  flex: 1,
                }}>
                  "{a.texte}"
                </p>

                {/* Statut Vérification */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingTop: '12px', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                  <span style={{ color: a.verifie ? '#2E7D32' : 'var(--text-muted)', fontSize: '12px' }}>
                    {a.verifie ? '✓' : '•'}
                  </span>
                  <span style={{ fontSize: '10px', color: a.verifie ? '#2E7D32' : 'var(--text-muted)', letterSpacing: '0.5px', textTransform: 'uppercase', fontWeight: 500 }}>
                    {a.verifie ? 'Achat vérifié' : 'Dépôt communautaire'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Overlay + Conteneur Formulaire */}
      {showForm && (
        <>
          <div
            onClick={() => setShowForm(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, backdropFilter: 'blur(4px)' }}
          />
          <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'var(--cream)',
            zIndex: 1001,
            width: '90%',
            maxWidth: '540px',
            maxHeight: '85vh',
            overflowY: 'auto',
            padding: '32px',
            border: '1px solid var(--dark)'
          }}>

            {/* Header Modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
              <div>
                <p style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px', margin: 0 }}>
                  Formulaire
                </p>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 300, color: 'var(--dark)', margin: 0 }}>
                  Laisser un avis
                </h2>
              </div>
              <button
                onClick={() => setShowForm(false)}
                style={{ background: 'none', border: 'none', fontSize: '24px', color: 'var(--dark)', cursor: 'pointer', padding: 0 }}
              >
                ×
              </button>
            </div>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '30px 0' }}>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--dark)', marginBottom: '8px' }}>
                  Avis enregistré avec succès
                </p>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, margin: 0 }}>
                  Mise à jour de l'index des avis en cours...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                {/* Ligne Nom / Ville */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                      Prénom *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      style={{ width: '100%', padding: '12px', border: '1px solid rgba(0,0,0,0.15)', background: 'white', fontSize: '13px', outline: 'none' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                      Ville, Pays *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.ville}
                      onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                      placeholder="Ex: Cotonou, Bénin"
                      style={{ width: '100%', padding: '12px', border: '1px solid rgba(0,0,0,0.15)', background: 'white', fontSize: '13px', outline: 'none' }}
                    />
                  </div>
                </div>

                {/* Sélection Produit */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Produit concerné *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.produit}
                    onChange={(e) => setFormData({ ...formData, produit: e.target.value })}
                    style={{ width: '100%', padding: '12px', border: '1px solid rgba(0,0,0,0.15)', background: 'white', fontSize: '13px', outline: 'none' }}
                  />
                </div>

                {/* Évaluation Note Étoiles */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Note globale *
                  </label>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setFormData({ ...formData, note: n })}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px',
                        }}
                      >
                        <svg width="20" height="20" viewBox="0 0 10 10">
                          <polygon
                            points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                            fill={formData.note >= n ? 'var(--gold)' : 'rgba(0,0,0,0.15)'}
                          />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grille de sélection interactive de Phototypes */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Sélection de votre phototype (Échelle de Fitzpatrick)
                  </label>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {['I', 'II', 'III', 'IV', 'V', 'VI'].map((pt, idx) => (
                      <button
                        key={pt}
                        type="button"
                        onClick={() => setFormData({ ...formData, phototype: pt })}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: PHOTOTYPE_COLORS[idx],
                          border: formData.phototype === pt ? '2px solid var(--dark)' : '1px solid rgba(0,0,0,0.2)',
                          cursor: 'pointer',
                          transform: formData.phototype === pt ? 'scale(1.15)' : 'scale(1)',
                          transition: 'transform 0.1s ease'
                        }}
                        title={`Phototype ${pt}`}
                      />
                    ))}
                    <span style={{ fontSize: '12px', color: 'var(--dark)', alignSelf: 'center', marginLeft: '6px', fontWeight: 500 }}>
                      Type {formData.phototype}
                    </span>
                  </div>
                </div>

                {/* Bloc de texte */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Observations & analyse *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.texte}
                    onChange={(e) => setFormData({ ...formData, texte: e.target.value })}
                    placeholder="Décrivez les effets constatés, la texture et votre rythme d'application..."
                    style={{ width: '100%', padding: '12px', border: '1px solid rgba(0,0,0,0.15)', background: 'white', fontSize: '13px', outline: 'none', resize: 'vertical', fontFamily: 'var(--font-sans)' }}
                  />
                </div>

                {/* Validation */}
                <button
                  type="submit"
                  style={{
                    padding: '14px',
                    background: 'var(--dark)',
                    color: 'white',
                    border: 'none',
                    fontSize: '11px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontWeight: 600,
                    marginTop: '8px',
                  }}
                >
                  Soumettre le rapport →
                </button>
              </form>
            )}
          </div>
        </>
      )}

    </div>
  )
}