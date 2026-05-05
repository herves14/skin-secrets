'use client'

import { useState } from 'react'

const avis = [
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

// Stats globales
const totalAvis = avis.length
const moyenneNote = (avis.reduce((s, a) => s + a.note, 0) / totalAvis).toFixed(1)
const repartition = NOTES.map((n) => ({
  note: n,
  count: avis.filter((a) => a.note === n).length,
  pct: Math.round((avis.filter((a) => a.note === n).length / totalAvis) * 100),
}))

export default function AvisClientsPage() {
  const [filterNote, setFilterNote] = useState<number | null>(null)
  const [filterPhototype, setFilterPhototype] = useState('Tous')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ nom: '', ville: '', produit: '', note: 5, texte: '', phototype: 'III' })
  const [submitted, setSubmitted] = useState(false)

  const avisFiltres = avis.filter((a) => {
    if (filterNote && a.note !== filterNote) return false
    if (filterPhototype !== 'Tous' && a.phototype !== filterPhototype) return false
    return true
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setShowForm(false)
      setSubmitted(false)
      setFormData({ nom: '', ville: '', produit: '', note: 5, texte: '', phototype: 'III' })
    }, 3000)
  }

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div style={{ background: 'var(--dark)', padding: '72px 60px', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Témoignages
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300, color: 'white', marginBottom: '16px' }}>
          Avis de nos Clients
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>
          Des milliers de clients nous font confiance. Découvrez leurs témoignages authentiques.
        </p>
      </div>

      {/* Stats globales */}
      <div style={{ background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.2)', padding: '48px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr 200px', gap: '60px', alignItems: 'center', maxWidth: '900px', margin: '0 auto' }}>

          {/* Note moyenne */}
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '72px', fontWeight: 300, color: 'var(--dark)', lineHeight: 1 }}>
              {moyenneNote}
            </p>
            <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', margin: '8px 0' }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 10 10">
                  <polygon
                    points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                    fill={i < Math.round(parseFloat(moyenneNote)) ? 'var(--gold)' : 'rgba(201,169,110,0.25)'}
                  />
                </svg>
              ))}
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '1px' }}>
              {totalAvis} avis vérifiés
            </p>
          </div>

          {/* Répartition */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {repartition.map((r) => (
              <div key={r.note} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', width: '20px', textAlign: 'right', flexShrink: 0 }}>
                  {r.note}
                </span>
                <svg width="12" height="12" viewBox="0 0 10 10" style={{ flexShrink: 0 }}>
                  <polygon points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5" fill="var(--gold)" />
                </svg>
                <div style={{ flex: 1, height: '8px', background: 'rgba(201,169,110,0.15)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${r.pct}%`, background: 'var(--gold)', borderRadius: '4px', transition: 'width 0.6s ease' }} />
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', width: '36px', flexShrink: 0 }}>
                  {r.pct}%
                </span>
              </div>
            ))}
          </div>

          {/* CTA laisser un avis */}
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', fontWeight: 300, lineHeight: 1.6 }}>
              Vous avez essayé nos produits ?
            </p>
            <button
              onClick={() => setShowForm(true)}
              style={{
                padding: '14px 24px',
                background: 'var(--dark)',
                color: 'var(--gold)',
                border: 'none',
                fontSize: '10px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                width: '100%',
              }}
            >
              Laisser un avis
            </button>
          </div>

        </div>
      </div>

      {/* Filtres */}
      <div style={{ padding: '24px 60px', background: 'white', borderBottom: '1px solid rgba(201,169,110,0.15)', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>

        {/* Filtre par note */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '4px' }}>Note :</span>
          <button
            onClick={() => setFilterNote(null)}
            style={{
              padding: '6px 14px',
              border: '1px solid',
              borderColor: filterNote === null ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
              background: filterNote === null ? 'var(--dark)' : 'transparent',
              color: filterNote === null ? 'var(--gold)' : 'var(--text-muted)',
              fontSize: '10px',
              letterSpacing: '1px',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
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
                borderColor: filterNote === n ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                background: filterNote === n ? 'rgba(201,169,110,0.15)' : 'transparent',
                color: filterNote === n ? 'var(--gold-dark)' : 'var(--text-muted)',
                fontSize: '11px',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              {n} ★
            </button>
          ))}
        </div>

        {/* Filtre par phototype */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginRight: '4px' }}>Phototype :</span>
          {PHOTOTYPES.map((pt) => (
            <button
              key={pt}
              onClick={() => setFilterPhototype(pt)}
              style={{
                padding: '6px 12px',
                border: '1px solid',
                borderColor: filterPhototype === pt ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                background: filterPhototype === pt ? 'var(--dark)' : 'transparent',
                color: filterPhototype === pt ? 'var(--gold)' : 'var(--text-muted)',
                fontSize: '10px',
                letterSpacing: '1px',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
              }}
            >
              {pt}
            </button>
          ))}
        </div>

        {/* Résultat filtre */}
        <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
          {avisFiltres.length} avis
        </span>
      </div>

      {/* Grille des avis */}
      <div style={{ padding: '48px 60px' }}>
        {avisFiltres.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--text-muted)' }}>
              Aucun avis pour ce filtre
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {avisFiltres.map((a) => (
              <div
                key={a.id}
                style={{
                  background: 'white',
                  border: '1px solid rgba(201,169,110,0.15)',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  transition: 'box-shadow 0.2s',
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {/* Avatar */}
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, var(--gold), var(--brown))`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '18px',
                      color: 'white',
                      fontWeight: 500,
                      flexShrink: 0,
                    }}>
                      {a.nom.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--dark)', marginBottom: '2px' }}>
                        {a.nom}
                      </p>
                      <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300 }}>
                        {a.ville}
                      </p>
                    </div>
                  </div>

                  {/* Phototype badge */}
                  <div style={{
                    padding: '4px 10px',
                    background: 'rgba(201,169,110,0.1)',
                    border: '1px solid rgba(201,169,110,0.25)',
                    fontSize: '9px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    color: 'var(--gold-dark)',
                    flexShrink: 0,
                  }}>
                    Phototype {a.phototype}
                  </div>
                </div>

                {/* Étoiles + date */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="14" height="14" viewBox="0 0 10 10">
                        <polygon
                          points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                          fill={i < a.note ? 'var(--gold)' : 'rgba(201,169,110,0.25)'}
                        />
                      </svg>
                    ))}
                  </div>
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>
                    {a.date}
                  </span>
                </div>

                {/* Produit */}
                <div style={{
                  padding: '8px 12px',
                  background: 'var(--cream-deep)',
                  borderLeft: '2px solid var(--gold)',
                  fontSize: '11px',
                  color: 'var(--text-muted)',
                  fontStyle: 'italic',
                }}>
                  {a.produit}
                </div>

                {/* Texte avis */}
                <p style={{
                  fontSize: '13px',
                  color: 'var(--text)',
                  lineHeight: 1.75,
                  fontWeight: 300,
                  flex: 1,
                }}>
                  "{a.texte}"
                </p>

                {/* Badge vérifié */}
                {a.verifie && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingTop: '8px', borderTop: '1px solid rgba(201,169,110,0.1)' }}>
                    <span style={{ color: '#2E7D32', fontSize: '12px' }}>✓</span>
                    <span style={{ fontSize: '10px', color: '#2E7D32', letterSpacing: '1px', textTransform: 'uppercase' }}>
                      Achat vérifié
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal formulaire avis */}
      {showForm && (
        <>
          <div
            onClick={() => setShowForm(false)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(26,22,20,0.6)', zIndex: 1000, backdropFilter: 'blur(4px)' }}
          />
          <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'var(--cream)',
            zIndex: 1001,
            width: '100%',
            maxWidth: '560px',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '40px',
          }}>

            {/* Header modal */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
              <div>
                <p style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '6px' }}>
                  Votre avis
                </p>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 300, color: 'var(--dark)' }}>
                  Laisser un avis
                </h2>
              </div>
              <button
                onClick={() => setShowForm(false)}
                style={{ background: 'none', border: '1px solid rgba(201,169,110,0.3)', width: '36px', height: '36px', cursor: 'pointer', fontSize: '18px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                ×
              </button>
            </div>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <p style={{ fontSize: '40px', marginBottom: '16px' }}>⭐</p>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--dark)', marginBottom: '8px' }}>
                  Merci pour votre avis !
                </p>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300 }}>
                  Votre témoignage sera publié après vérification.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

                {/* Nom + Ville */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Prénom *
                    </label>
                    <input
                      required
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      placeholder="Votre prénom"
                      style={{ width: '100%', padding: '12px 14px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Ville *
                    </label>
                    <input
                      required
                      value={formData.ville}
                      onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
                      placeholder="Ville, Pays"
                      style={{ width: '100%', padding: '12px 14px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none' }}
                    />
                  </div>
                </div>

                {/* Produit */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Produit testé *
                  </label>
                  <input
                    required
                    value={formData.produit}
                    onChange={(e) => setFormData({ ...formData, produit: e.target.value })}
                    placeholder="Nom du produit"
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none' }}
                  />
                </div>

                {/* Note */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    Votre note *
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setFormData({ ...formData, note: n })}
                        style={{
                          width: '44px',
                          height: '44px',
                          border: '1px solid',
                          borderColor: formData.note >= n ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                          background: formData.note >= n ? 'rgba(201,169,110,0.15)' : 'transparent',
                          cursor: 'pointer',
                          fontSize: '18px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.15s',
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 10 10">
                          <polygon
                            points="5,0 6.1,3.5 9.8,3.5 6.8,5.7 7.9,9.1 5,7 2.1,9.1 3.2,5.7 0.2,3.5 3.9,3.5"
                            fill={formData.note >= n ? 'var(--gold)' : 'rgba(201,169,110,0.3)'}
                          />
                        </svg>
                      </button>
                    ))}
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', alignSelf: 'center', marginLeft: '8px' }}>
                      {['', 'Mauvais', 'Passable', 'Bien', 'Très bien', 'Excellent'][formData.note]}
                    </span>
                  </div>
                </div>

                {/* Phototype */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    Votre phototype
                  </label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {['I', 'II', 'III', 'IV', 'V', 'VI'].map((pt, idx) => {
                      const colors = ['#F5DEB3', '#E8C99A', '#D2A679', '#C08050', '#8B5E3C', '#5C3317']
                      return (
                        <button
                          key={pt}
                          type="button"
                          onClick={() => setFormData({ ...formData, phototype: pt })}
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: colors[idx],
                            border: formData.phototype === pt ? '2px solid var(--gold)' : '2px solid transparent',
                            cursor: 'pointer',
                            boxShadow: formData.phototype === pt ? '0 0 0 2px var(--cream), 0 0 0 4px var(--gold)' : 'none',
                            transition: 'all 0.15s',
                          }}
                          title={`Phototype ${pt}`}
                        />
                      )
                    })}
                  </div>
                </div>

                {/* Texte */}
                <div>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Votre avis *
                  </label>
                  <textarea
                    required
                    value={formData.texte}
                    onChange={(e) => setFormData({ ...formData, texte: e.target.value })}
                    rows={4}
                    placeholder="Partagez votre expérience avec ce produit..."
                    style={{ width: '100%', padding: '12px 14px', border: '1px solid rgba(201,169,110,0.3)', background: 'white', fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--dark)', outline: 'none', resize: 'vertical' }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  style={{
                    padding: '16px',
                    background: 'var(--dark)',
                    color: 'var(--gold)',
                    border: 'none',
                    fontSize: '11px',
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    marginTop: '8px',
                  }}
                >
                  Publier mon avis →
                </button>

                <p style={{ fontSize: '10px', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.6 }}>
                  Votre avis sera publié après vérification par notre équipe.
                </p>
              </form>
            )}
          </div>
        </>
      )}

    </div>
  )
}