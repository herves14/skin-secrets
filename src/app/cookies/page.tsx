export default function CookiesPage() {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div style={{ background: 'var(--dark)', padding: '60px', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Transparence
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 300, color: 'white', marginBottom: '12px' }}>
          Politique de Cookies
        </h1>
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>
          Dernière mise à jour : Mai 2025
        </p>
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '72px 40px' }}>

        {/* Intro */}
        <div style={{ background: 'rgba(201,169,110,0.07)', border: '1px solid rgba(201,169,110,0.2)', padding: '28px 32px', marginBottom: '52px' }}>
          <p style={{ fontSize: '14px', lineHeight: 1.9, color: 'var(--text-muted)', fontWeight: 300 }}>
            Un cookie est un petit fichier texte déposé sur votre appareil lors de la visite d'un site.
            Cette page vous explique quels cookies nous utilisons sur{' '}
            <strong style={{ color: 'var(--dark)' }}>BRILLANCE SKIN</strong> et comment vous pouvez
            les gérer.
          </p>
        </div>

        {/* Types de cookies */}
        <div style={{ marginBottom: '52px', paddingBottom: '52px', borderBottom: '1px solid rgba(201,169,110,0.12)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '28px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'rgba(201,169,110,0.3)', lineHeight: 1 }}>01</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 400, color: 'var(--dark)' }}>
              Cookies que nous utilisons
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '16px' }}>
            {[
              {
                type: 'Cookies strictement nécessaires',
                requis: true,
                couleur: '#2E7D32',
                items: [
                  { nom: 'lumiance-cart', desc: 'Sauvegarde le contenu de votre panier entre les sessions', duree: 'Session' },
                ],
              },
              {
                type: 'Cookies analytiques',
                requis: false,
                couleur: '#C9A96E',
                items: [
                  { nom: '_ga', desc: 'Google Analytics — mesure l\'audience et le trafic du site', duree: '2 ans' },
                  { nom: '_gid', desc: 'Google Analytics — distingue les utilisateurs', duree: '24h' },
                ],
              },
              {
                type: 'Cookies de fonctionnalité',
                requis: false,
                couleur: '#5080B8',
                items: [
                  { nom: 'preferences', desc: 'Mémorise vos préférences d\'affichage', duree: '1 an' },
                ],
              },
            ].map((cat) => (
              <div key={cat.type} style={{ border: '1px solid rgba(201,169,110,0.2)', overflow: 'hidden' }}>
                <div style={{ background: 'var(--cream-deep)', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(201,169,110,0.15)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: cat.couleur, flexShrink: 0 }} />
                    <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)' }}>{cat.type}</span>
                  </div>
                  <span style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: cat.requis ? '#2E7D32' : 'var(--text-muted)', background: cat.requis ? 'rgba(46,125,50,0.1)' : 'transparent', padding: '3px 8px' }}>
                    {cat.requis ? 'Obligatoire' : 'Optionnel'}
                  </span>
                </div>
                {cat.items.map((item) => (
                  <div key={item.nom} style={{ padding: '14px 20px', display: 'grid', gridTemplateColumns: '140px 1fr 80px', gap: '16px', alignItems: 'center', borderBottom: '1px solid rgba(201,169,110,0.08)' }}>
                    <code style={{ fontSize: '11px', background: 'rgba(201,169,110,0.1)', padding: '3px 8px', color: 'var(--gold-dark)', fontFamily: 'monospace' }}>{item.nom}</code>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300 }}>{item.desc}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'right' as const }}>{item.duree}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Gérer les cookies */}
        <div style={{ marginBottom: '52px', paddingBottom: '52px', borderBottom: '1px solid rgba(201,169,110,0.12)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'rgba(201,169,110,0.3)', lineHeight: 1 }}>02</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 400, color: 'var(--dark)' }}>
              Comment gérer les cookies
            </h2>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.9, fontWeight: 300, marginBottom: '20px' }}>
            Vous pouvez configurer votre navigateur pour accepter ou refuser les cookies.
            Voici comment accéder aux paramètres de cookies sur les navigateurs les plus courants :
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {[
              { nav: 'Google Chrome', lien: 'chrome://settings/cookies' },
              { nav: 'Mozilla Firefox', lien: 'about:preferences#privacy' },
              { nav: 'Safari', lien: 'Préférences → Confidentialité' },
              { nav: 'Microsoft Edge', lien: 'edge://settings/privacy' },
            ].map((item) => (
              <div key={item.nav} style={{ padding: '14px 16px', background: 'var(--cream-deep)', border: '1px solid rgba(201,169,110,0.15)' }}>
                <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)', marginBottom: '4px' }}>{item.nav}</p>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300 }}>{item.lien}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.9, fontWeight: 300, marginTop: '16px' }}>
            ⚠️ La désactivation de certains cookies peut affecter votre expérience sur le site,
            notamment la sauvegarde de votre panier.
          </p>
        </div>

        {/* Contact */}
        <div style={{ background: 'var(--dark)', padding: '40px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 300, color: 'white', marginBottom: '12px' }}>
            Des questions sur nos cookies ?
          </p>
          <a href="mailto:contact@bismidbrillance.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--gold)', color: 'var(--dark)', padding: '14px 32px', textDecoration: 'none', fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-sans)', fontWeight: 500 }}>
            Nous contacter →
          </a>
        </div>

      </div>
    </div>
  )
}