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
      { label: 'Grasse — Skin Secretss', valeur: 'grasse', icon: '💧' },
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

  // ÉCRAN D'ACCUEIL
  if (etapeActuelle === 0 && !termine) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 md:p-10" style={{ fontFamily: 'var(--font-sans)', background: 'var(--dark)' }}>
        <div className="text-center max-w-[600px] w-full">
          <p style={{ color: 'var(--gold)', letterSpacing: '4px', textTransform: 'uppercase', fontSize: '10px', marginBottom: '16px' }}>
            Analyse Cutanée
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-8 text-white" style={{ fontFamily: 'var(--font-serif)', lineHeight: 1.2 }}>
            Votre routine sur-mesure
          </h1>
          <button 
            onClick={() => setEtapeActuelle(1)}
            className="w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-semibold tracking-widest transition-all hover:opacity-90"
            style={{ background: 'var(--gold)', color: 'var(--dark)', border: 'none', cursor: 'pointer' }}
          >
            COMMENCER LE DIAGNOSTIC
          </button>
        </div>
      </div>
    )
  }

  // ÉCRAN DE RÉSULTATS
  if (termine) {
    const pt = reponses.phototype as string
    const recs = getRecommandations(reponses)
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6" style={{ background: 'var(--cream)', fontFamily: 'var(--font-sans)' }}>
        <div className="max-w-[800px] mx-auto">
          <header className="text-center mb-10 md:mb-14">
            <h1 className="text-2xl sm:text-3xl font-light" style={{ fontFamily: 'var(--font-serif)' }}>Résultats de votre analyse</h1>
            <div style={{ width: '50px', height: '2px', background: 'var(--gold)', margin: '16px auto' }} />
          </header>
          
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm mb-8 flex flex-col sm:flex-row gap-6 items-center text-center sm:text-left">
             <img 
               src={`/diagnostic/phototype${pt}.jpg`} 
               className="w-24 height-24 sm:w-28 sm:h-28 rounded-full object-cover flex-shrink-0" 
               style={{ border: '3px solid var(--gold)' }} 
               alt="Phototype" 
             />
             <div>
               <h2 className="text-xl sm:text-2xl font-normal" style={{ fontFamily: 'var(--font-serif)' }}>{getPhototypeName(pt)}</h2>
               <p className="text-sm mt-2 text-gray-600 leading-relaxed">{getConseilPhototype(pt)}</p>
             </div>
          </div>

          <h3 className="text-lg font-medium mb-4" style={{ fontFamily: 'var(--font-serif)' }}>Routine suggérée</h3>
          <div className="grid gap-3">
            {recs.map((r) => (
              <Link key={r.nom} href={r.href} className="no-underline color-inherit group">
                <div className="bg-white p-5 sm:p-6 border border-gray-100 flex justify-between items-center transition-all hover:border-gray-300">
                  <div>
                    <strong className="block text-base sm:text-lg font-medium">Gamme {r.nom}</strong>
                    <span className="text-xs sm:text-sm text-gray-400 mt-0.5 block">{r.desc}</span>
                  </div>
                  <span className="text-xl transition-transform group-hover:translate-x-1" style={{ color: 'var(--gold)' }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ÉCRAN DE QUESTIONS
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'var(--font-sans)' }}>
      {/* Barre de progression */}
      <div className="h-1.5 w-full bg-gray-100">
        <div className="h-full bg-gold transition-all duration-500" style={{ width: `${progression}%`, background: 'var(--gold)' }} />
      </div>

      <div className="max-w-[700px] mx-auto px-4 py-12 sm:py-20">
        <span className="font-semibold text-xs tracking-wider" style={{ color: 'var(--gold)' }}>
          0{etapeActuelle} / 0{questions.length}
        </span>
        <h2 className="text-2xl sm:text-3xl font-light mt-3 mb-2" style={{ fontFamily: 'var(--font-serif)', lineHeight: 1.3 }}>
          {questionActuelle.titre}
        </h2>
        <p className="text-sm text-gray-400 mb-8 sm:mb-12">{questionActuelle.sous_titre}</p>

        {/* Grille adaptative : 2 colonnes sur mobile, 3 uniquement pour le phototype sur tablette/desktop */}
        <div className={`grid gap-3 sm:gap-4 mb-10 sm:mb-14 ${
          questionActuelle.id === 'phototype' ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'
        }`}>
          {questionActuelle.reponses.map((rep) => {
            const active = isSelected(questionActuelle.id, rep.valeur)
            const isPhoto = questionActuelle.id === 'phototype'

            return (
              <button
                key={rep.valeur}
                onClick={() => handleReponse(questionActuelle.id, rep.valeur, questionActuelle.type)}
                className="p-4 sm:p-6 flex flex-col items-center gap-3 transition-all duration-200 border-2 select-none"
                style={{
                  background: active ? 'rgba(201,169,110,0.05)' : 'white',
                  borderColor: active ? 'var(--gold)' : '#f3f4f6',
                  cursor: 'pointer',
                }}
              >
                {isPhoto ? (
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-gray-100 flex-shrink-0">
                    <img src={rep.icon} className="w-full h-full object-cover" alt={rep.label} />
                  </div>
                ) : (
                  <span className="text-2xl sm:text-3xl">{rep.icon}</span>
                )}
                <span className="text-xs sm:text-sm text-center leading-tight" style={{ fontWeight: active ? 600 : 400 }}>
                  {rep.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Actions de navigation */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-50">
          <button 
            onClick={handlePrev} 
            className="bg-transparent border-none cursor-pointer text-sm text-gray-400 hover:text-gray-600 transition-colors py-2"
          >
            ← Retour
          </button>
          
          <button 
            onClick={handleNext} 
            disabled={!canNext()}
            className="px-8 py-3.5 sm:px-12 text-xs sm:text-sm font-semibold tracking-wider transition-all"
            style={{ 
              background: canNext() ? 'var(--dark)' : '#f3f4f6', 
              color: canNext() ? 'var(--gold)' : '#9ca3af', 
              border: 'none', 
              cursor: canNext() ? 'pointer' : 'default',
            }}
          >
            {etapeActuelle === questions.length ? 'RÉSULTATS' : 'SUIVANT'}
          </button>
        </div>
      </div>
    </div>
  )
}