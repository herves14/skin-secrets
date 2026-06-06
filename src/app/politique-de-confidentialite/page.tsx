export default function PolitiqueConfidentialitePage() {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div
        style={{
          background: 'var(--dark)',
          padding: '60px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: '10px',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '14px',
          }}
        >
          Vos données
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 300,
            color: 'white',
            marginBottom: '12px',
          }}
        >
          Politique de Confidentialité
        </h1>
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>
          Dernière mise à jour : Mai 2025
        </p>
      </div>

      {/* Contenu */}
      <div
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          padding: '72px 40px',
        }}
      >

        {/* Intro */}
        <div
          style={{
            background: 'rgba(201,169,110,0.07)',
            border: '1px solid rgba(201,169,110,0.2)',
            padding: '28px 32px',
            marginBottom: '52px',
          }}
        >
          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.9,
              color: 'var(--text-muted)',
              fontWeight: 300,
            }}
          >
            Chez <strong style={{ color: 'var(--dark)', fontWeight: 500 }}>Skin Secrets</strong>,
            la protection de vos données personnelles est une priorité. Cette politique
            de confidentialité vous explique quelles données nous collectons, pourquoi
            nous les collectons et comment nous les utilisons, conformément au
            Règlement Général sur la Protection des Données (RGPD).
          </p>
        </div>

        {/* Sections */}
        {[
          {
            num: '01',
            titre: 'Responsable du traitement',
            contenu: (
              <>
                <p>Le responsable du traitement de vos données personnelles est :</p>
                <div
                  style={{
                    background: 'var(--cream-deep)',
                    border: '1px solid rgba(201,169,110,0.2)',
                    padding: '20px 24px',
                    marginTop: '16px',
                    lineHeight: 2,
                    fontSize: '13px',
                    color: 'var(--text)',
                  }}
                >
                  <strong>Skin Secrets</strong><br />
                  Adresse : Cotonou, Bénin<br />
                  Email : contact@bismidSkin Secrets.com<br />
                  WhatsApp : disponible sur le site
                </div>
              </>
            ),
          },
          {
            num: '02',
            titre: 'Données collectées',
            contenu: (
              <>
                <p>Nous collectons les données suivantes lorsque vous utilisez notre site :</p>
                <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column' as const, gap: '10px' }}>
                  {[
                    { cat: 'Données de commande', detail: 'Nom, numéro WhatsApp, détails des produits commandés, montant total' },
                    { cat: 'Données de navigation', detail: 'Adresse IP, type de navigateur, pages visitées, durée de visite' },
                    { cat: 'Données de newsletter', detail: 'Adresse e-mail si vous vous inscrivez volontairement' },
                    { cat: 'Données de panier', detail: 'Produits ajoutés au panier, stockés localement sur votre appareil' },
                  ].map((item) => (
                    <div
                      key={item.cat}
                      style={{
                        display: 'flex',
                        gap: '16px',
                        padding: '14px 16px',
                        background: 'var(--cream-deep)',
                        borderLeft: '3px solid var(--gold)',
                      }}
                    >
                      <div>
                        <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--dark)', marginBottom: '4px' }}>
                          {item.cat}
                        </p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300 }}>
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ),
          },
          {
            num: '03',
            titre: 'Finalités du traitement',
            contenu: (
              <>
                <p>Vos données sont collectées pour les finalités suivantes :</p>
                <ul style={{ marginTop: '16px', display: 'flex', flexDirection: 'column' as const, gap: '10px', listStyle: 'none' }}>
                  {[
                    'Traitement et suivi de vos commandes via WhatsApp',
                    'Communication avec vous concernant votre commande',
                    'Amélioration de notre site et de nos services',
                    "Envoi de notre newsletter (uniquement avec votre consentement)",
                    'Respect de nos obligations légales et comptables',
                  ].map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '12px',
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        fontWeight: 300,
                        lineHeight: 1.6,
                      }}
                    >
                      <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}>⬥</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ),
          },
          {
            num: '04',
            titre: 'Base légale du traitement',
            contenu: (
              <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '12px', marginTop: '4px' }}>
                {[
                  { base: 'Exécution du contrat', detail: 'Pour le traitement de vos commandes et la gestion de votre relation client.' },
                  { base: 'Consentement', detail: "Pour l'envoi de notre newsletter. Vous pouvez retirer votre consentement à tout moment." },
                  { base: 'Intérêt légitime', detail: "Pour l'amélioration de notre site et la prévention des fraudes." },
                  { base: 'Obligation légale', detail: 'Pour la conservation des données comptables et fiscales.' },
                ].map((item) => (
                  <div
                    key={item.base}
                    style={{
                      padding: '16px 20px',
                      border: '1px solid rgba(201,169,110,0.2)',
                      background: 'white',
                    }}
                  >
                    <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>
                      {item.base}
                    </p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.6 }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            ),
          },
          {
            num: '05',
            titre: 'Durée de conservation',
            contenu: (
              <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '10px', marginTop: '4px' }}>
                {[
                  { type: 'Données de commande', duree: '5 ans (obligation légale comptable)' },
                  { type: 'Données de newsletter', duree: "Jusqu'au désabonnement" },
                  { type: 'Données de navigation', duree: '13 mois maximum' },
                  { type: 'Données de panier', duree: 'Stockées localement sur votre appareil' },
                ].map((item) => (
                  <div
                    key={item.type}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '14px 20px',
                      background: 'var(--cream-deep)',
                      borderBottom: '1px solid rgba(201,169,110,0.1)',
                      gap: '20px',
                    }}
                  >
                    <span style={{ fontSize: '13px', color: 'var(--dark)', fontWeight: 400 }}>{item.type}</span>
                    <span style={{ fontSize: '12px', color: 'var(--gold)', fontWeight: 300, textAlign: 'right' as const }}>{item.duree}</span>
                  </div>
                ))}
              </div>
            ),
          },
          {
            num: '06',
            titre: 'Partage des données',
            contenu: (
              <>
                <p>
                  Vos données personnelles ne sont jamais vendues à des tiers.
                  Elles peuvent être partagées uniquement avec :
                </p>
                <ul style={{ marginTop: '16px', display: 'flex', flexDirection: 'column' as const, gap: '8px', listStyle: 'none' }}>
                  {[
                    'Notre prestataire d\'hébergement (Neon / Vercel) pour le fonctionnement du site',
                    'WhatsApp (Meta) pour le traitement des commandes, selon leurs propres conditions d\'utilisation',
                    'Les autorités compétentes si la loi l\'exige',
                  ].map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        fontWeight: 300,
                        lineHeight: 1.6,
                      }}
                    >
                      <span style={{ color: 'var(--gold)', flexShrink: 0 }}>›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ),
          },
          {
            num: '07',
            titre: 'Vos droits',
            contenu: (
              <>
                <p>Conformément au RGPD, vous disposez des droits suivants :</p>
                <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {[
                    { droit: 'Droit d\'accès', desc: 'Obtenir une copie de vos données' },
                    { droit: 'Droit de rectification', desc: 'Corriger vos données inexactes' },
                    { droit: 'Droit à l\'effacement', desc: 'Demander la suppression de vos données' },
                    { droit: 'Droit d\'opposition', desc: 'Vous opposer au traitement de vos données' },
                    { droit: 'Droit à la portabilité', desc: 'Recevoir vos données dans un format lisible' },
                    { droit: 'Droit de limitation', desc: 'Limiter le traitement de vos données' },
                  ].map((item) => (
                    <div
                      key={item.droit}
                      style={{
                        padding: '16px',
                        background: 'white',
                        border: '1px solid rgba(201,169,110,0.15)',
                      }}
                    >
                      <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>
                        {item.droit}
                      </p>
                      <p style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.5 }}>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: '20px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.7 }}>
                  Pour exercer vos droits, contactez-nous à{' '}
                  <strong style={{ color: 'var(--dark)' }}>contact@bismidSkin Secrets.com</strong>.
                  Nous nous engageons à répondre dans un délai de 30 jours.
                </p>
              </>
            ),
          },
          {
            num: '08',
            titre: 'Cookies',
            contenu: (
              <>
                <p>Notre site utilise des cookies pour :</p>
                <ul style={{ marginTop: '12px', display: 'flex', flexDirection: 'column' as const, gap: '8px', listStyle: 'none' }}>
                  {[
                    'Mémoriser votre panier (cookie fonctionnel, nécessaire)',
                    'Analyser le trafic de notre site (cookie analytique)',
                    'Améliorer votre expérience de navigation',
                  ].map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        fontWeight: 300,
                        lineHeight: 1.6,
                      }}
                    >
                      <span style={{ color: 'var(--gold)', flexShrink: 0 }}>⬥</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: '16px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.7 }}>
                  Vous pouvez configurer votre navigateur pour refuser les cookies.
                  Notez que certaines fonctionnalités du site pourraient ne plus
                  fonctionner correctement.
                </p>
              </>
            ),
          },
          {
            num: '09',
            titre: 'Sécurité des données',
            contenu: (
              <p style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Nous mettons en œuvre des mesures techniques et organisationnelles
                appropriées pour protéger vos données contre tout accès non autorisé,
                modification, divulgation ou destruction. Notre site utilise le
                protocole HTTPS pour sécuriser les échanges de données. Votre panier
                est stocké localement sur votre appareil via localStorage et n'est
                pas transmis à nos serveurs sans votre action explicite.
              </p>
            ),
          },
          {
            num: '10',
            titre: 'Modifications de la politique',
            contenu: (
              <p style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Nous nous réservons le droit de modifier cette politique de
                confidentialité à tout moment. Toute modification sera publiée
                sur cette page avec la date de mise à jour. Nous vous encourageons
                à consulter régulièrement cette page. L'utilisation continue de
                notre site après modification vaut acceptation de la nouvelle
                politique.
              </p>
            ),
          },
        ].map((section) => (
          <div
            key={section.num}
            style={{
              marginBottom: '52px',
              paddingBottom: '52px',
              borderBottom: '1px solid rgba(201,169,110,0.12)',
            }}
          >
            {/* Numéro + titre */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                marginBottom: '24px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '36px',
                  fontWeight: 300,
                  color: 'rgba(201,169,110,0.3)',
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                {section.num}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '22px',
                  fontWeight: 400,
                  color: 'var(--dark)',
                  lineHeight: 1.2,
                }}
              >
                {section.titre}
              </h2>
            </div>

            {/* Contenu */}
            <div
              style={{
                fontSize: '13px',
                color: 'var(--text-muted)',
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              {section.contenu}
            </div>
          </div>
        ))}

        {/* Contact bloc final */}
        <div
          style={{
            background: 'var(--dark)',
            padding: '40px',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '22px',
              fontWeight: 300,
              color: 'white',
              marginBottom: '12px',
            }}
          >
            Une question sur vos données ?
          </p>
          <p
            style={{
              fontSize: '13px',
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '24px',
              fontWeight: 300,
            }}
          >
            Notre équipe est disponible pour répondre à toutes vos questions.
          </p>
          <a
            href="mailto:contact@bismidSkin Secrets.com"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--gold)',
              color: 'var(--dark)',
              padding: '14px 32px',
              textDecoration: 'none',
              fontSize: '10px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
            }}
          >
            Nous contacter →
          </a>
        </div>

      </div>
    </div>
  )
}