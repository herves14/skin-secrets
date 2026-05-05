'use client'

import { useState } from 'react'
import Link from 'next/link'

// ─── TYPES ───────────────────────────────────────────────
type Reponse = { label: string; valeur: string; icon: string }
type Question = {
  id: string
  etape: number
  titre: string
  sous_titre: string
  type: 'single' | 'multi'
  reponses: Reponse[]
}

// ─── QUESTIONS DU DIAGNOSTIC ─────────────────────────────
const questions: Question[] = [
  {
    id: 'phototype',
    etape: 1,
    titre: 'Quelle est votre couleur de peau naturelle ?',
    sous_titre: "Sans bronzage ni maquillage, à l'abri du soleil.",
    type: 'single',
    reponses: [
      { label: 'Très claire, ivoire', valeur: 'I', icon: '/diagnostic/phototypeI.jpg' },
      { label: 'Claire, beige', valeur: 'II', icon: '/diagnostic/phototypeII.jpg' },
      { label: 'Beige, mate', valeur: 'III', icon: '/diagnostic/phototypeIII.jpg' },
      { label: 'Mate, bronzée', valeur: 'IV', icon: '/diagnostic/phototypeIV.jpg' },
      { label: 'Brune, métissée', valeur: 'V', icon: '/diagnostic/phototypeV.jpg' },
      { label: 'Noire, foncée', valeur: 'VI', icon: '/diagnostic/phototypeVI.jpg' },
    ],
  },
  {
    id: 'soleil',
    etape: 2,
    titre: 'Comment réagit votre peau au soleil ?',
    sous_titre: "Lors d'une première exposition prolongée sans protection.",
    type: 'single',
    reponses: [
      { label: 'Je brûle toujours, jamais de bronzage', valeur: 'brule_toujours', icon: '🔴' },
      { label: 'Je brûle souvent, bronzage léger', valeur: 'brule_souvent', icon: '🟠' },
      { label: 'Je brûle parfois, bronzage progressif', valeur: 'brule_parfois', icon: '🟡' },
      { label: 'Je brûle rarement, bronzage rapide', valeur: 'brule_rarement', icon: '🟢' },
      { label: 'Je ne brûle jamais, bronzage très rapide', valeur: 'brule_jamais', icon: '🟤' },
      { label: 'Aucun coup de soleil ni bronzage visible', valeur: 'brule_aucun', icon: '⚫' },
    ],
  },
  {
    id: 'type_peau',
    etape: 3,
    titre: 'Quel est votre type de peau ?',
    sous_titre: 'En milieu de journée, comment se sent votre peau ?',
    type: 'single',
    reponses: [
      { label: 'Sèche — tiraillements', valeur: 'seche', icon: '🏜️' },
      { label: 'Très sèche — rugosités', valeur: 'tres_seche', icon: '🌵' },
      { label: 'Normale — équilibrée', valeur: 'normale', icon: '✨' },
      { label: 'Mixte — zone T grasse', valeur: 'mixte', icon: '⚖️' },
      { label: 'Grasse — brillances', valeur: 'grasse', icon: '💧' },
      { label: 'Sensible — rougeurs', valeur: 'sensible', icon: '🌸' },
    ],
  },
  {
    id: 'problemes',
    etape: 4,
    titre: 'Quels sont vos problèmes principaux ?',
    sous_titre: 'Sélectionnez tout ce qui correspond à votre peau.',
    type: 'multi',
    reponses: [
      { label: 'Taches pigmentaires', valeur: 'taches', icon: '◑' },
      { label: 'Imperfections & boutons', valeur: 'imperfections', icon: '🔴' },
      { label: 'Teint terne', valeur: 'terne', icon: '🌑' },
      { label: 'Rides & ridules', valeur: 'rides', icon: '〰️' },
      { label: 'Manque de fermeté', valeur: 'fermete', icon: '📉' },
      { label: 'Déshydratation', valeur: 'deshydratation', icon: '💧' },
      { label: 'Peau atopique', valeur: 'secheresse', icon: '🛡️' },
      { label: 'Rougeurs', valeur: 'rougeurs', icon: '🌡️' },
    ],
  },
  {
    id: 'age',
    etape: 5,
    titre: "Dans quelle tranche d'âge vous situez-vous ?",
    sous_titre: 'Cela nous aide à affiner votre routine.',
    type: 'single',
    reponses: [
      { label: 'Moins de 25 ans', valeur: 'moins_25', icon: '🌱' },
      { label: '25 — 35 ans', valeur: '25_35', icon: '🌿' },
      { label: '35 — 45 ans', valeur: '35_45', icon: '🍃' },
      { label: '45 — 55 ans', valeur: '45_55', icon: '🌳' },
      { label: 'Plus de 55 ans', valeur: 'plus_55', icon: '🌲' },
    ],
  },
  {
    id: 'routine',
    etape: 6,
    titre: 'Quelle est votre routine actuelle ?',
    sous_titre: 'Nous adaptons nos conseils en conséquence.',
    type: 'single',
    reponses: [
      { label: 'Aucune routine', valeur: 'aucune', icon: '🆕' },
      { label: 'Basique (Nettoyage)', valeur: 'basique', icon: '🪴' },
      { label: 'Complète (Sérum)', valeur: 'complete', icon: '💼' },
      { label: 'Avancée (Actifs)', valeur: 'avancee', icon: '🔬' },
    ],
  },
]

// ─── UTILS ────────────────────────────────────────────
function getPhototypeColor(pt: string) {
  const colors: Record<string, string> = {
    I: '#F5DEB3', II: '#E8C99A', III: '#D2A679',
    IV: '#C08050', V: '#8B5E3C', VI: '#5C3317',
  }
  return colors[pt] || '#C9A96E'
}

function getPhototypeName(pt: string) {
  const noms: Record<string, string> = {
    I: 'Phototype I — Peau très claire',
    II: 'Phototype II — Peau claire',
    III: 'Phototype III — Peau beige',
    IV: 'Phototype IV — Peau mate',
    V: 'Phototype V — Peau brune',
    VI: 'Phototype VI — Peau noire',
  }
  return noms[pt] || 'Phototype non déterminé'
}

function getConseilPhototype(pt: string) {
  const conseils: Record<string, string> = {
    I: 'Protection solaire maximale (SPF50+) indispensable.',
    II: 'Peau fragile, évitez les gommages à grains trop forts.',
    III: 'Attention à l\'hyperpigmentation post-inflammatoire.',
    IV: 'Votre mélanine vous protège, mais attention aux taches.',
    V: 'Privilégiez l\'éclat pour éviter le teint gris.',
    VI: 'Hydratation intense requise pour éviter l\'aspect terne.',
  }
  return conseils[pt] || ''
}

function getRecommandations(reponses: Record<string, string | string[]>) {
  const problemes = (reponses.problemes as string[]) || []
  const phototype = reponses.phototype as string
  const typePeau = reponses.type_peau as string
  const gammes: { nom: string; desc: string; href: string; priorite: number }[] = []

  if (problemes.includes('taches')) gammes.push({ nom: 'Anti-Taches', desc: 'Corrige l\'hyperpigmentation.', href: '/boutique?gamme=Anti-Taches', priorite: 10 })
  if (problemes.includes('imperfections')) gammes.push({ nom: 'Anti-Imperfections', desc: 'Purifie et lisse le grain.', href: '/boutique?gamme=Anti-Imperfections', priorite: 9 })
  if (problemes.includes('terne')) gammes.push({ nom: 'Éclat', desc: 'Révèle la lumière naturelle.', href: '/boutique?gamme=Eclat', priorite: 8 })
  
  if (gammes.length === 0) gammes.push({ nom: 'Essentiels', desc: 'La base pour une peau saine.', href: '/boutique', priorite: 1 })
  
  return gammes.sort((a, b) => b.priorite - a.priorite).slice(0, 3)
}

// ─── COMPOSANT PRINCIPAL ──────────────────────────────────
export default function DiagnosticPage() {
  const [etapeActuelle, setEtapeActuelle] = useState(0)
  const [reponses, setReponses] = useState<Record<string, string | string[]>>({})
  const [termine, setTermine] = useState(false)

  const questionActuelle = questions[etapeActuelle - 1]
  const progression = etapeActuelle > 0 ? Math.round((etapeActuelle / questions.length) * 100) : 0

  const handleReponse = (questionId: string, valeur: string, type: 'single' | 'multi') => {
    if (type === 'single') {
      setReponses((prev) => ({ ...prev, [questionId]: valeur }))
      // Auto-next pour le phototype pour fluidifier
      if (questionId === 'phototype') setTimeout(handleNext, 400)
    } else {
      setReponses((prev) => {
        const current = (prev[questionId] as string[]) || []
        const exists = current.includes(valeur)
        return {
          ...prev,
          [questionId]: exists ? current.filter((v) => v !== valeur) : [...current, valeur],
        }
      })
    }
  }

  const isSelected = (questionId: string, valeur: string) => {
    const rep = reponses[questionId]
    return Array.isArray(rep) ? rep.includes(valeur) : rep === valeur
  }

  const canNext = () => {
    if (!questionActuelle) return false
    const rep = reponses[questionActuelle.id]
    return questionActuelle.type === 'single' ? !!rep : (Array.isArray(rep) && rep.length > 0)
  }

  const handleNext = () => {
    if (etapeActuelle < questions.length) setEtapeActuelle(etapeActuelle + 1)
    else setTermine(true)
  }

  const handlePrev = () => {
    if (etapeActuelle > 1) setEtapeActuelle(etapeActuelle - 1)
    else setEtapeActuelle(0)
  }

  if (etapeActuelle === 0 && !termine) {
    return (
      <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--dark)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px' }}>
          <p style={{ color: 'var(--gold)', letterSpacing: '4px', textTransform: 'uppercase', fontSize: '10px', marginBottom: '20px' }}>Analyse Cutanée</p>
          <h1 style={{ fontFamily: 'var(--font-serif)', color: 'white', fontSize: '48px', fontWeight: 300, marginBottom: '30px' }}>Votre routine sur-mesure</h1>
          <button 
            onClick={() => setEtapeActuelle(1)}
            style={{ padding: '18px 40px', background: 'var(--gold)', color: 'var(--dark)', border: 'none', cursor: 'pointer', fontWeight: 600, letterSpacing: '2px' }}
          >
            COMMENCER LE DIAGNOSTIC
          </button>
        </div>
      </div>
    )
  }

  if (termine) {
    const pt = reponses.phototype as string
    const recs = getRecommandations(reponses)
    return (
      <div style={{ padding: '80px 20px', background: 'var(--cream)', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <header style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px' }}>Résultats de votre analyse</h1>
            <div style={{ width: '50px', height: '2px', background: 'var(--gold)', margin: '20px auto' }} />
          </header>
          
          <div style={{ background: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', marginBottom: '40px', display: 'flex', gap: '30px', alignItems: 'center' }}>
             <img src={`/diagnostic/phototype${pt}.jpg`} style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--gold)' }} alt="Phototype" />
             <div>
               <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px' }}>{getPhototypeName(pt)}</h2>
               <p style={{ color: '#666', marginTop: '10px' }}>{getConseilPhototype(pt)}</p>
             </div>
          </div>

          <h3 style={{ marginBottom: '20px', fontFamily: 'var(--font-serif)' }}>Routine suggérée</h3>
          <div style={{ display: 'grid', gap: '15px' }}>
            {recs.map((r) => (
              <Link key={r.nom} href={r.href} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ background: 'white', padding: '25px', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ display: 'block', fontSize: '18px' }}>Gamme {r.nom}</strong>
                    <span style={{ color: '#888', fontSize: '14px' }}>{r.desc}</span>
                  </div>
                  <span style={{ color: 'var(--gold)' }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'white', minHeight: '100vh' }}>
      <div style={{ height: '5px', background: '#f0f0f0' }}>
        <div style={{ height: '100%', width: `${progression}%`, background: 'var(--gold)', transition: 'width 0.5s' }} />
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '80px 20px' }}>
        <span style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '12px' }}>0{etapeActuelle} / 0{questions.length}</span>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', marginTop: '10px', marginBottom: '10px' }}>{questionActuelle.titre}</h2>
        <p style={{ color: '#888', marginBottom: '50px' }}>{questionActuelle.sous_titre}</p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: questionActuelle.id === 'phototype' ? 'repeat(3, 1fr)' : 'repeat(2, 1fr)', 
          gap: '15px', 
          marginBottom: '50px' 
        }}>
          {questionActuelle.reponses.map((rep) => {
            const active = isSelected(questionActuelle.id, rep.valeur)
            const isPhoto = questionActuelle.id === 'phototype'

            return (
              <button
                key={rep.valeur}
                onClick={() => handleReponse(questionActuelle.id, rep.valeur, questionActuelle.type)}
                style={{
                  padding: '20px',
                  background: active ? 'rgba(201,169,110,0.05)' : 'white',
                  border: `2px solid ${active ? 'var(--gold)' : '#f0f0f0'}`,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '15px',
                  transition: 'all 0.2s ease'
                }}
              >
                {isPhoto ? (
                  <div style={{ width: '70px', height: '70px', borderRadius: '50%', overflow: 'hidden', border: '1px solid #eee' }}>
                    <img src={rep.icon} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={rep.label} />
                  </div>
                ) : (
                  <span style={{ fontSize: '30px' }}>{rep.icon}</span>
                )}
                <span style={{ fontSize: '13px', textAlign: 'center', fontWeight: active ? 600 : 400 }}>{rep.label}</span>
              </button>
            )
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={handlePrev} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aaa' }}>← Retour</button>
          <button 
            onClick={handleNext} 
            disabled={!canNext()}
            style={{ 
              padding: '16px 50px', 
              background: canNext() ? 'var(--dark)' : '#eee', 
              color: canNext() ? 'var(--gold)' : '#aaa', 
              border: 'none', 
              cursor: canNext() ? 'pointer' : 'default',
              fontWeight: 600
            }}
          >
            {etapeActuelle === questions.length ? 'RÉSULTATS' : 'SUIVANT'}
          </button>
        </div>
      </div>
    </div>
  )
}