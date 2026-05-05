'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'

// Base d'articles (même données que la page blog)
const articles = [
  {
    id: 1,
    slug: 'gommage-visage-exfolier-sans-irriter',
    titre: "Gommage visage : la meilleure façon d'exfolier sans irriter",
    categorie: 'Soins visage',
    date: '19 Septembre 2025',
    lecture: '5 min',
    image: '/images/blog/gommage-visage.jpg',
    bg: 'linear-gradient(135deg, #D0C0A8, #A09070)',
    contenu: [
      {
        type: 'intro',
        texte: "Le gommage est une étape clé de la routine beauté, mais mal utilisé, il peut fragiliser la barrière cutanée et aggraver les problèmes de peau. Voici comment exfolier correctement selon votre type de peau et votre phototype.",
      },
      {
        type: 'titre',
        texte: "Pourquoi exfolier sa peau ?",
      },
      {
        type: 'texte',
        texte: "Notre peau se renouvelle naturellement toutes les 28 à 40 jours. Avec l'âge, ce processus ralentit et les cellules mortes s'accumulent en surface, rendant le teint terne et les pores dilatés. L'exfoliation accélère ce renouvellement cellulaire.",
      },
      {
        type: 'titre',
        texte: "Gommage physique vs chimique",
      },
      {
        type: 'texte',
        texte: "Le gommage physique utilise des particules abrasives (sucre, sel, billes) qui frottent mécaniquement la peau. Il est déconseillé pour les peaux sensibles et les phototypes élevés car il peut provoquer des micro-irritations qui favorisent l'hyperpigmentation. Le gommage chimique utilise des acides (AHA, BHA) qui dissolvent les liens entre les cellules mortes. Il est généralement mieux toléré par les peaux sensibles et les peaux foncées.",
      },
      {
        type: 'conseil',
        texte: "💡 Pour les peaux mates et foncées (phototypes IV à VI), préférez toujours un gommage chimique doux. Le frottement d'un gommage physique peut déclencher une hyperpigmentation post-inflammatoire.",
      },
      {
        type: 'titre',
        texte: "Quelle fréquence selon votre peau ?",
      },
      {
        type: 'liste',
        items: [
          "Peau normale : 1 à 2 fois par semaine",
          "Peau sèche : 1 fois par semaine maximum",
          "Peau grasse : 2 à 3 fois par semaine",
          "Peau sensible : 1 fois toutes les 2 semaines",
          "Peau avec taches : 1 fois par semaine avec un AHA doux",
        ],
      },
    ],
  },
  {
    id: 2,
    slug: 'melasma-masque-grossesse-comprendre-traiter',
    titre: "Mélasma & masque de grossesse : comprendre et traiter",
    categorie: 'Anti-Taches',
    date: '17 Septembre 2025',
    lecture: '7 min',
    image: '/images/blog/melasma.jpg',
    bg: 'linear-gradient(135deg, #C0B8C8, #907890)',
    contenu: [
      {
        type: 'intro',
        texte: "Le mélasma, aussi appelé masque de grossesse, est une forme d'hyperpigmentation qui touche particulièrement les femmes enceintes et celles sous contraception hormonale. Il se manifeste par des taches brunes ou grisâtres sur le visage.",
      },
      {
        type: 'titre',
        texte: "Qu'est-ce que le mélasma ?",
      },
      {
        type: 'texte',
        texte: "Le mélasma est une hyperpigmentation acquise, caractérisée par des macules brun clair à brun foncé, symétriques, localisées principalement sur le front, les joues, la lèvre supérieure et le menton. Il touche surtout les femmes aux phototypes III à VI, c'est-à-dire les peaux mates et foncées.",
      },
      {
        type: 'conseil',
        texte: "💡 Le mélasma est aggravé par l'exposition solaire. Une protection SPF 50+ quotidienne est indispensable, même par temps nuageux, pour éviter son aggravation.",
      },
      {
        type: 'titre',
        texte: "Les traitements efficaces",
      },
      {
        type: 'liste',
        items: [
          "Protection solaire SPF 50+ : première ligne de défense obligatoire",
          "Niacinamide : inhibe le transfert de mélanine, bien toléré",
          "Acide kojique : dépigmentant naturel efficace",
          "Acide azélaïque : efficace et bien toléré pendant la grossesse",
          "Vitamine C : antioxydant qui inhibe la synthèse de mélanine",
        ],
      },
    ],
  },
]

export default function ArticlePage() {
  const params = useParams()
  const slug = params.slug as string
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', fontFamily: 'var(--font-sans)' }}>
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: 'var(--text-muted)' }}>
          Article introuvable
        </p>
        <Link href="/blog" style={{ background: 'var(--dark)', color: 'var(--gold)', padding: '12px 28px', textDecoration: 'none', fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase' }}>
          Retour au blog
        </Link>
      </div>
    )
  }

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero article */}
      <div style={{
        height: '420px',
        background: article.bg,
        backgroundImage: `url(${article.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(26,22,20,0.85) 0%, rgba(26,22,20,0.2) 60%, transparent 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, padding: '0 80px 48px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ background: 'var(--gold)', color: 'var(--dark)', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', padding: '4px 10px', fontWeight: 500 }}>
              {article.categorie}
            </span>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>{article.date}</span>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>• {article.lecture} de lecture</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3.5vw, 44px)', fontWeight: 300, color: 'white', lineHeight: 1.2, maxWidth: '720px' }}>
            {article.titre}
          </h1>
        </div>
      </div>

      {/* Breadcrumb */}
      <div style={{ padding: '16px 80px', background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.15)', display: 'flex', gap: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
        <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Accueil</Link>
        <span>›</span>
        <Link href="/blog" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Blog</Link>
        <span>›</span>
        <span style={{ color: 'var(--dark)' }}>{article.titre.slice(0, 40)}...</span>
      </div>

      {/* Contenu article */}
      <div style={{ maxWidth: '740px', margin: '0 auto', padding: '64px 40px' }}>
        {article.contenu.map((bloc, i) => {
          if (bloc.type === 'intro') return (
            <p key={i} style={{ fontSize: '17px', lineHeight: 1.9, color: 'var(--text)', fontWeight: 300, marginBottom: '36px', borderLeft: '3px solid var(--gold)', paddingLeft: '20px', fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>
              {bloc.texte}
            </p>
          )
          if (bloc.type === 'titre') return (
            <h2 key={i} style={{ fontFamily: 'var(--font-serif)', fontSize: '26px', fontWeight: 400, color: 'var(--dark)', marginBottom: '16px', marginTop: '40px' }}>
              {bloc.texte}
            </h2>
          )
          if (bloc.type === 'texte') return (
            <p key={i} style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--text-muted)', fontWeight: 300, marginBottom: '20px' }}>
              {bloc.texte}
            </p>
          )
          if (bloc.type === 'conseil') return (
            <div key={i} style={{ background: 'rgba(201,169,110,0.08)', border: '1px solid rgba(201,169,110,0.25)', padding: '20px 24px', marginBottom: '24px', marginTop: '8px' }}>
              <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--text)', fontWeight: 400 }}>
                {bloc.texte}
              </p>
            </div>
          )
          if (bloc.type === 'liste' && bloc.items) return (
            <ul key={i} style={{ listStyle: 'none', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {bloc.items.map((item: string, j: number) => (
                <li key={j} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '14px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}>⬥</span>
                  {item}
                </li>
              ))}
            </ul>
          )
          return null
        })}

        {/* Retour blog */}
        <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid rgba(201,169,110,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/blog" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', textDecoration: 'none' }}>
            ← Retour au blog
          </Link>
          <Link href="/boutique" style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--dark)', color: 'var(--gold)', padding: '12px 24px', textDecoration: 'none', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase' }}>
            Voir nos produits →
          </Link>
        </div>
      </div>

    </div>
  )
}