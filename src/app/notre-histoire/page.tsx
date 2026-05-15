'use client'

export default function NotreHistoirePage() {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div
        className="px-6 py-20 md:py-28"
        style={{
          background: 'linear-gradient(135deg, #2E1F0E 0%, #5C3D1E 40%, #8B6914 80%, #C9A96E 100%)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,22,20,0.4)' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '10px', letterSpacing: '6px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '20px' }}>
            Qui sommes-nous
          </p>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 300, color: 'white', lineHeight: 1.1, marginBottom: '24px', marginTop: 0 }}>
            Notre Histoire
          </h1>
          <p className="text-sm md:text-base" style={{ color: 'rgba(255,255,255,0.65)', fontWeight: 300, maxWidth: '560px', margin: '0 auto', lineHeight: 1.8 }}>
            Née d'une passion pour la beauté authentique et d'une conviction profonde :
            chaque carnation mérite des soins pensés pour elle.
          </p>
        </div>
      </div>

      {/* Section 1 — L'origine */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
        <div
          className="py-16 px-6 sm:p-12 md:p-16"
          style={{
            background: 'linear-gradient(135deg, #3D2C1E, #6B4F3A)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '800px',
          }}
        >
          {/* Visuel décoratif */}
          <div style={{ position: 'relative', width: '200px', height: '200px' }}>
            {[
              { size: 60, color: '#F5EED8', top: '10%', left: '20%' },
              { size: 80, color: '#C9A96E', top: '30%', left: '50%' },
              { size: 50, color: '#D4A0C8', top: '60%', left: '10%' },
              { size: 70, color: '#A0C4A0', top: '50%', left: '60%' },
              { size: 45, color: '#B8D0E8', top: '15%', left: '65%' },
            ].map((c, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: `${c.size}px`,
                  height: `${c.size}px`,
                  borderRadius: '50%',
                  background: c.color,
                  top: c.top,
                  left: c.left,
                  boxShadow: '4px 8px 20px rgba(0,0,0,0.3)',
                  opacity: 0.9,
                }}
              />
            ))}
          </div>
        </div>
        
        <div className="py-12 px-6 sm:p-12 md:p-16 lg:p-20" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px', marginTop: 0 }}>
            L'origine
          </p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3vw, 38px)', fontWeight: 300, color: 'var(--dark)', lineHeight: 1.2, marginBottom: '24px', marginTop: 0 }}>
            Une vision née d'un constat simple
          </h2>
          <div style={{ width: '56px', height: '1px', background: 'var(--gold)', marginBottom: '28px' }} />
          <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'var(--text-muted)', fontWeight: 300, marginBottom: '16px', marginTop: 0 }}>
            BRILLANCE SKIN est née d'un constat : les soins cosmétiques disponibles sur le marché
            étaient pensés pour un seul type de peau. Les peaux noires, mates et métissées — majoritaires
            en Afrique et dans la diaspora — étaient reléguées au second plan.
          </p>
          <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'var(--text-muted)', fontWeight: 300, margin: 0 }}>
            Notre fondatrice, passionnée de cosmétologie et elle-même confrontée à cette reality,
            a décidé de créer une marque différente. Une marque qui place la diversité des carnations
            au cœur de chaque formule.
          </p>
        </div>
      </section>

      {/* Section 2 — La mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center py-16 px-6 sm:p-12 md:p-16" style={{ background: 'var(--dark)' }}>
        <div>
          <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px', marginTop: 0 }}>
            Notre mission
          </p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 3vw, 38px)', fontWeight: 300, color: 'white', lineHeight: 1.2, marginBottom: '24px', marginTop: 0 }}>
            Sublimer chaque nuance de peau
          </h2>
          <div style={{ width: '56px', height: '1px', background: 'var(--gold)', marginBottom: '28px' }} />
          <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'rgba(255,255,255,0.6)', fontWeight: 300, marginBottom: '16px', marginTop: 0 }}>
            Notre mission est simple : offrir à chaque femme et chaque homme, quel que soit son phototype,
            des soins d'exception formulés spécifiquement pour sa peau.
          </p>
          <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'rgba(255,255,255,0.6)', fontWeight: 300, margin: 0 }}>
            Des peaux très claires (phototype 1) aux peaux très foncées (phototype 6), chaque gamme
            BRILLANCE SKIN est conçue pour répondre aux besoins spécifiques de chaque carnation,
            avec des actifs sélectionnés pour leur efficacité et leur tolérance.
          </p>
        </div>

        {/* Phototypes visuels */}
        <div>
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            {[
              { color: '#F5DEB3', label: 'Phototype I' },
              { color: '#E8C99A', label: 'Phototype II' },
              { color: '#D2A679', label: 'Phototype III' },
              { color: '#C08050', label: 'Phototype IV' },
              { color: '#8B5E3C', label: 'Phototype V' },
              { color: '#5C3317', label: 'Phototype VI' },
            ].map((pt) => (
              <div key={pt.label} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    borderRadius: '50%',
                    background: pt.color,
                    boxShadow: '4px 8px 20px rgba(0,0,0,0.4)',
                    marginBottom: '8px',
                  }}
                />
                <span style={{ fontSize: '9px', letterSpacing: '1px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', display: 'block' }}>
                  {pt.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Nos valeurs */}
      <section className="py-16 px-6 sm:px-12 md:py-20" style={{ background: 'var(--cream)' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px' }}>
            Ce qui nous guide
          </p>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px, 3.5vw, 44px)', fontWeight: 300, color: 'var(--dark)', marginBottom: '12px', marginTop: 0 }}>
            Nos Valeurs
          </h2>
          <div style={{ width: '56px', height: '1px', background: 'var(--gold)', margin: '0 auto' }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {[
            {
              icon: '◈',
              titre: 'Inclusivité',
              texte: 'Chaque produit est formulé pour s\'adapter à tous les phototypes, sans exception. La diversité n\'est pas un argument marketing, c\'est notre ADN.',
            },
            {
              icon: '✦',
              titre: 'Excellence',
              texte: 'Des formules développées avec des laboratoires spécialisés, des actifs brevetés et des tests dermatologiques rigoureux sur chaque phototype.',
            },
            {
              icon: '◉',
              titre: 'Naturalité',
              texte: '95% d\'ingrédients d\'origine naturelle dans nos formules. Nous choisissons des actifs respectueux de la peau et de l\'environnement.',
            },
            {
              icon: '❖',
              titre: 'Transparence',
              texte: 'Nous affichons clairement la composition de nos produits. Pas d\'ingrédients cachés, pas de promesses non tenues.',
            },
            {
              icon: '⬥',
              titre: 'Made in France',
              texte: 'Nos produits sont fabriqués en France, dans des laboratoires certifiés, garantissant une qualité et une traçabilité optimales.',
            },
            {
              icon: '✧',
              titre: 'Accessibilité',
              texte: 'Des soins de haute qualité à des prix justes, pour que chacun puisse prendre soin de sa peau avec les meilleurs produits.',
            },
          ].map((val) => (
            <div
              key={val.titre}
              style={{
                padding: '32px 28px',
                background: 'white',
                border: '1px solid rgba(201,169,110,0.15)',
              }}
            >
              <div style={{ fontSize: '28px', color: 'var(--gold)', marginBottom: '16px' }}>{val.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 400, color: 'var(--dark)', marginBottom: '12px', marginTop: 0 }}>
                {val.titre
              }</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.8, fontWeight: 300, margin: 0 }}>
                {val.texte}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4 — Les chiffres */}
      <section className="py-8 px-4 sm:p-10 md:p-12" style={{ background: 'var(--cream-deep)', borderTop: '1px solid rgba(201,169,110,0.2)', borderBottom: '1px solid rgba(201,169,110,0.2)' }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          {[
            { chiffre: '6', label: 'Phototypes couverts' },
            { chiffre: '95%', label: 'Ingrédients naturels' },
            { chiffre: '10+', label: 'Références produits' },
            { chiffre: '100%', label: 'Testé dermatologiquement' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="px-2 md:border-r"
              style={{
                borderColor: 'rgba(201,169,110,0.2)',
                borderRightStyle: i < 3 ? 'solid' : 'none',
              }}
            >
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 300, color: 'var(--gold)', lineHeight: 1, marginBottom: '10px', marginTop: 0 }}>
                {stat.chiffre}
              </p>
              <p style={{ fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 300, margin: 0, lineHeight: 1.4 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5 — CTA */}
      <section className="py-16 px-6 sm:py-20" style={{ background: 'var(--dark)', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '20px' }}>
          Rejoignez l'aventure
        </p>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 50px)', fontWeight: 300, color: 'white', marginBottom: '20px', lineHeight: 1.2, marginTop: 0 }}>
          Découvrez nos soins<br />
          <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>pensés pour vous</em>
        </h2>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 40px', lineHeight: 1.8 }}>
          Chaque produit BRILLANCE SKIN est une promesse : sublimer votre peau,
          respecter votre carnation, révéler votre éclat naturel.
        </p>
        <a
          href="/boutique"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: 'var(--gold)',
            color: 'var(--dark)',
            padding: '16px 40px',
            textDecoration: 'none',
            fontSize: '10px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
          }}
        >
          Découvrir la boutique →
        </a>
      </section>

    </div>
  )
}