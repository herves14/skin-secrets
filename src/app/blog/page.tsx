'use client'

import Link from 'next/link'
import { useState } from 'react'

const articles = [
  {
    id: 1,
    slug: 'gommage-visage-exfolier-sans-irriter',
    titre: 'Gommage visage : la meilleure façon d\'exfolier sans irriter',
    extrait: 'Un gommage mal choisi peut fragiliser l\'épiderme. Découvrez nos conseils experts pour une exfoliation douce et efficace selon votre phototype.',
    categorie: 'Soins visage',
    date: '19 Septembre 2025',
    lecture: '5 min',
    image: '/images/blog/gommage-visage.jpg',
    bg: 'linear-gradient(135deg, #D0C0A8, #A09070)',
    featured: true,
  },
  {
    id: 2,
    slug: 'melasma-masque-grossesse-comprendre-traiter',
    titre: 'Mélasma & masque de grossesse : comprendre et traiter',
    extrait: 'En collaboration avec une dermatologue, nous abordons cette forme particulière de taches pigmentaires et ses solutions adaptées à chaque carnation.',
    categorie: 'Anti-Taches',
    date: '17 Septembre 2025',
    lecture: '7 min',
    image: '/images/blog/melasma.jpg',
    bg: 'linear-gradient(135deg, #C0B8C8, #907890)',
    featured: true,
  },
  {
    id: 3,
    slug: 'skincare-peaux-noires-differences-dermocosmetique',
    titre: 'Skincare pour peaux noires : différences avec la dermocosmetique classique',
    extrait: 'Les soins vendus en parapharmacie sont-ils vraiment adaptés aux peaux mates et foncées ? Notre analyse complète avec des dermatologues.',
    categorie: 'Conseils',
    date: '13 Août 2025',
    lecture: '6 min',
    image: '/images/blog/skincare-peaux-noires.jpg',
    bg: 'linear-gradient(135deg, #C8C0A8, #A08860)',
    featured: true,
  },
  {
    id: 4,
    slug: 'routine-soins-matin-soir-phototype',
    titre: 'Quelle routine matin/soir selon votre phototype ?',
    extrait: 'Du phototype I au phototype VI, chaque peau a ses besoins spécifiques. Découvrez la routine idéale adaptée à votre carnation.',
    categorie: 'Routines',
    date: '5 Août 2025',
    lecture: '8 min',
    image: '/images/blog/routine-soins.jpg',
    bg: 'linear-gradient(135deg, #C9A96E, #E8D5B0)',
    featured: false,
  },
  {
    id: 5,
    slug: 'spf-protection-solaire-peaux-foncees',
    titre: 'SPF et peaux foncées : pourquoi la protection solaire est indispensable',
    extrait: 'Contrairement aux idées reçues, les peaux foncées ne sont pas naturellement protégées des UV. Explications et recommandations.',
    categorie: 'Protection Solaire',
    date: '28 Juillet 2025',
    lecture: '5 min',
    image: '/images/blog/spf-peaux-foncees.jpg',
    bg: 'linear-gradient(135deg, #D8A080, #F0C8A0)',
    featured: false,
  },
  {
    id: 6,
    slug: 'acide-hyaluronique-hydratation-peau',
    titre: 'Acide hyaluronique : tout comprendre pour bien l\'utiliser',
    extrait: 'Pas un seul acide hyaluronique, mais 4 types aux propriétés différentes. Comment choisir et comment les appliquer pour une hydratation optimale.',
    categorie: 'Ingrédients',
    date: '15 Juillet 2025',
    lecture: '6 min',
    image: '/images/blog/acide-hyaluronique.jpg',
    bg: 'linear-gradient(135deg, #A0C0D8, #C8E0F0)',
    featured: false,
  },
  {
    id: 7,
    slug: 'taches-post-inflammatoires-traitement',
    titre: 'Taches post-inflammatoires : comment les traiter efficacement',
    extrait: 'Après un bouton ou une blessure, des taches sombres peuvent apparaître. Ces hyperpigmentations post-inflammatoires touchent particulièrement les peaux mates.',
    categorie: 'Anti-Taches',
    date: '1 Juillet 2025',
    lecture: '7 min',
    image: '/images/blog/taches-post-inflammatoires.jpg',
    bg: 'linear-gradient(135deg, #A0C4A0, #C8E0C8)',
    featured: false,
  },
  {
    id: 8,
    slug: 'niacinamide-ingredient-star-peau',
    titre: 'Niacinamide : l\'ingrédient star pour toutes les peaux',
    extrait: 'Anti-taches, pores dilatés, éclat, teint unifié... La niacinamide cumule les bienfaits. Tout ce qu\'il faut savoir sur cet actif polyvalent.',
    categorie: 'Ingrédients',
    date: '20 Juin 2025',
    lecture: '5 min',
    image: '/images/blog/niacinamide.jpg',
    bg: 'linear-gradient(135deg, #D4A0C8, #EED0E8)',
    featured: false,
  },
]

const categories = ['Tous', 'Soins visage', 'Anti-Taches', 'Protection Solaire', 'Routines', 'Ingrédients', 'Conseils']

export default function BlogPage() {
  const [activeCategorie, setActiveCategorie] = useState('Tous')

  const articlesFiltres = activeCategorie === 'Tous'
    ? articles
    : articles.filter((a) => a.categorie === activeCategorie)

  const featured = articles.filter((a) => a.featured)
  const autres = articlesFiltres.filter((a) => !a.featured)
  const showFeatured = activeCategorie === 'Tous'

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div style={{ background: 'var(--dark)', padding: '72px 60px', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Conseils & Expertise
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300, color: 'white', marginBottom: '16px' }}>
          Le Journal BRILLANCE SKIN
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, maxWidth: '520px', margin: '0 auto', lineHeight: 1.8 }}>
          Conseils d'experts, routines sur-mesure, décryptages d'ingrédients et actualités beauté pour chaque carnation.
        </p>
      </div>

      {/* Filtres catégories */}
      <div style={{ background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.2)', padding: '18px 60px', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategorie(cat)}
            style={{
              padding: '7px 18px',
              border: '1px solid',
              borderColor: activeCategorie === cat ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
              background: activeCategorie === cat ? 'var(--dark)' : 'transparent',
              color: activeCategorie === cat ? 'var(--gold)' : 'var(--text-muted)',
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              transition: 'all 0.2s',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ padding: '64px 60px' }}>

        {/* Articles featured (3 en grille) */}
        {showFeatured && (
          <>
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
                À la une
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '64px' }}>
              {featured.map((article) => (
                <ArticleCard key={article.id} article={article} featured />
              ))}
            </div>

            <div style={{ width: '100%', height: '1px', background: 'rgba(201,169,110,0.2)', marginBottom: '52px' }} />
          </>
        )}

        {/* Tous les articles filtrés */}
        {articlesFiltres.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: 'var(--text-muted)' }}>
              Aucun article dans cette catégorie
            </p>
          </div>
        ) : (
          <>
            {!showFeatured && (
              <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '24px' }}>
                {articlesFiltres.length} article{articlesFiltres.length > 1 ? 's' : ''} — {activeCategorie}
              </p>
            )}
            {showFeatured && autres.length > 0 && (
              <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '24px' }}>
                Tous les articles
              </p>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '32px' }}>
              {(showFeatured ? autres : articlesFiltres).map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </>
        )}

      </div>

      {/* Newsletter */}
      <div style={{ background: 'var(--dark)', padding: '64px 60px', textAlign: 'center', borderTop: '1px solid rgba(201,169,110,0.1)' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px' }}>
          Ne rien manquer
        </p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3vw, 38px)', fontWeight: 300, color: 'white', marginBottom: '12px' }}>
          Recevez nos conseils beauté
        </h2>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '32px', fontWeight: 300 }}>
          Nouveaux articles, astuces experts et offres exclusives directement dans votre boîte mail.
        </p>
        <div style={{ display: 'flex', maxWidth: '440px', margin: '0 auto', border: '1px solid rgba(201,169,110,0.3)' }}>
          <input
            type="email"
            placeholder="Votre adresse e-mail"
            style={{
              flex: 1,
              padding: '14px 20px',
              background: 'rgba(255,255,255,0.05)',
              border: 'none',
              color: 'white',
              fontSize: '13px',
              fontFamily: 'var(--font-sans)',
              outline: 'none',
            }}
          />
          <button style={{
            padding: '14px 24px',
            background: 'var(--gold)',
            color: 'var(--dark)',
            border: 'none',
            fontSize: '10px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontWeight: 600,
            whiteSpace: 'nowrap',
          }}>
            S'abonner
          </button>
        </div>
      </div>

    </div>
  )
}

// ─── Composant carte article ───────────────────────────────
function ArticleCard({ article, featured = false }: { article: typeof articles[0]; featured?: boolean }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={`/blog/${article.slug}`}
      style={{ textDecoration: 'none' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          background: 'white',
          border: hovered ? '1px solid rgba(201,169,110,0.4)' : '1px solid rgba(201,169,110,0.15)',
          transition: 'all 0.3s',
          transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
          boxShadow: hovered ? '0 16px 40px rgba(107,79,58,0.12)' : '0 2px 8px rgba(107,79,58,0.04)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Image */}
        <div
          style={{
            height: featured ? '220px' : '180px',
            background: article.bg,
            backgroundImage: `url(${article.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          {/* Badge catégorie */}
          <div style={{
            position: 'absolute',
            top: '14px',
            left: '14px',
            background: 'var(--dark)',
            color: 'var(--gold)',
            fontSize: '8px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            padding: '4px 10px',
            fontWeight: 500,
          }}>
            {article.categorie}
          </div>
        </div>

        {/* Contenu */}
        <div style={{ padding: '22px 20px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '10px', color: 'var(--gold)', letterSpacing: '1px' }}>
              {article.date}
            </span>
            <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--text-muted)', display: 'inline-block' }} />
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '1px' }}>
              {article.lecture} de lecture
            </span>
          </div>

          <h3 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: featured ? '20px' : '18px',
            fontWeight: 400,
            color: 'var(--dark)',
            lineHeight: 1.3,
            marginBottom: '10px',
          }}>
            {article.titre}
          </h3>

          <p style={{
            fontSize: '12px',
            color: 'var(--text-muted)',
            lineHeight: 1.7,
            fontWeight: 300,
            flex: 1,
            marginBottom: '16px',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {article.extrait}
          </p>

          <span style={{
            fontSize: '10px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: hovered ? 'var(--gold)' : 'var(--dark)',
            display: 'flex',
            alignItems: 'center',
            gap: hovered ? '12px' : '8px',
            transition: 'all 0.2s',
            fontWeight: 400,
            marginTop: 'auto',
          }}>
            Lire l'article →
          </span>
        </div>
      </div>
    </Link>
  )
}