'use client'

import { useState } from 'react'

export default function LivraisonsRetoursPage() {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div style={{ background: 'var(--dark)', padding: '72px 60px', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Service client
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300, color: 'white', marginBottom: '16px' }}>
          Livraisons & Retours
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>
          Tout ce que vous devez savoir sur la livraison de vos commandes et notre politique de retour.
        </p>
      </div>

      {/* Résumé rapide */}
      <div style={{ background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.2)', padding: '40px 60px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0', maxWidth: '1000px', margin: '0 auto' }}>
          {[
            { icon: '🚚', titre: 'Livraison offerte', desc: 'Dès 49 000 FCFA d\'achat' },
            { icon: '⚡', titre: 'Expédition rapide', desc: 'Sous 24 à 48h ouvrées' },
            { icon: '🔄', titre: 'Retour facile', desc: '14 jours pour changer d\'avis' },
            { icon: '💰', titre: 'Remboursement', desc: 'Sous 14 jours après retour' },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                padding: '28px 24px',
                textAlign: 'center',
                borderRight: i < 3 ? '1px solid rgba(201,169,110,0.2)' : 'none',
              }}
            >
              <p style={{ fontSize: '32px', marginBottom: '10px' }}>{item.icon}</p>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>
                {item.titre}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contenu */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '72px 40px' }}>

        {/* ── SECTION LIVRAISON ── */}
        <div style={{ marginBottom: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '36px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'rgba(201,169,110,0.3)', lineHeight: 1 }}>01</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 400, color: 'var(--dark)' }}>
              Livraison
            </h2>
          </div>

          {/* Délais et tarifs */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
              Délais et tarifs par zone
            </p>

            <div style={{ border: '1px solid rgba(201,169,110,0.2)', overflow: 'hidden' }}>
              {/* En-tête tableau */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: 'var(--dark)', padding: '14px 20px', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
                <span>Zone de livraison</span>
                <span>Délai estimé</span>
                <span>Frais de livraison</span>
              </div>

              {[
                { zone: 'Cotonou & Grand Nokoué', delai: '24 à 48h', frais: 'Offert dès 49 000 FCFA\n1 500 FCFA sinon', highlight: true },
                { zone: 'Autres villes du Bénin', delai: '2 à 4 jours ouvrés', frais: 'Offert dès 49 000 FCFA\n2 500 FCFA sinon', highlight: false },
                { zone: 'Togo, Niger, Burkina Faso', delai: '3 à 6 jours ouvrés', frais: 'Offert dès 49 000 FCFA\n4 000 FCFA sinon', highlight: true },
                { zone: 'Côte d\'Ivoire, Sénégal, Mali', delai: '5 à 8 jours ouvrés', frais: 'Offert dès 49 000 FCFA\n5 000 FCFA sinon', highlight: false },
                { zone: 'Reste de l\'Afrique', delai: '7 à 14 jours ouvrés', frais: 'Calculé selon destination', highlight: true },
                { zone: 'Europe (France, Belgique...)', delai: '7 à 14 jours ouvrés', frais: 'Calculé selon destination', highlight: false },
                { zone: 'Reste du monde', delai: '10 à 21 jours ouvrés', frais: 'Calculé selon destination', highlight: true },
              ].map((row, i) => (
                <div
                  key={i}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    padding: '16px 20px',
                    borderBottom: '1px solid rgba(201,169,110,0.08)',
                    background: row.highlight ? 'var(--cream)' : 'white',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <span style={{ fontSize: '13px', color: 'var(--dark)', fontWeight: 400 }}>{row.zone}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300 }}>{row.delai}</span>
                  <span style={{ fontSize: '12px', color: 'var(--gold-dark)', fontWeight: 400, whiteSpace: 'pre-line' }}>{row.frais}</span>
                </div>
              ))}
            </div>

            <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '12px', fontStyle: 'italic', lineHeight: 1.6 }}>
              * Les délais sont donnés à titre indicatif et peuvent varier selon les conditions locales et la disponibilité des transporteurs.
            </p>
          </div>

          {/* Processus de livraison */}
          <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
              Comment se déroule votre livraison ?
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {[
                { num: '1', titre: 'Validation de commande', desc: 'Vous passez votre commande via WhatsApp et effectuez le paiement par dépôt.' },
                { num: '2', titre: 'Confirmation de paiement', desc: 'Dès réception et vérification de votre paiement, votre commande est validée et préparée.' },
                { num: '3', titre: 'Expédition', desc: 'Votre colis est expédié sous 24 à 48h ouvrées. Vous recevez un message de confirmation avec le suivi.' },
                { num: '4', titre: 'Livraison', desc: 'Votre commande est livrée à l\'adresse indiquée. Vous êtes contacté avant la livraison.' },
              ].map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: '20px',
                    padding: '20px 0',
                    borderBottom: i < 3 ? '1px solid rgba(201,169,110,0.1)' : 'none',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{ width: '36px', height: '36px', background: 'var(--dark)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 500, flexShrink: 0 }}>
                    {step.num}
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--dark)', marginBottom: '6px' }}>{step.titre}</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.6 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Infos importantes */}
          <div style={{ background: 'rgba(201,169,110,0.07)', border: '1px solid rgba(201,169,110,0.2)', padding: '20px 24px' }}>
            <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--dark)', marginBottom: '10px' }}>📦 Informations importantes</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                'Les commandes passées après 15h seront traitées le lendemain ouvré.',
                'Les délais de livraison ne comprennent pas les weekends et jours fériés.',
                'En cas d\'absence lors de la livraison, un avis de passage vous sera laissé.',
                'Vérifiez l\'état du colis à la réception. Tout colis endommagé doit être signalé immédiatement.',
              ].map((info, i) => (
                <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '12px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0 }}>⬥</span>
                  {info}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── SECTION RETOURS ── */}
        <div style={{ marginBottom: '64px', paddingTop: '64px', borderTop: '1px solid rgba(201,169,110,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '36px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'rgba(201,169,110,0.3)', lineHeight: 1 }}>02</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 400, color: 'var(--dark)' }}>
              Retours & Remboursements
            </h2>
          </div>

          {/* Droit de rétractation */}
          <div style={{ marginBottom: '28px', padding: '24px', background: 'white', border: '1px solid rgba(201,169,110,0.15)' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', fontWeight: 400, color: 'var(--dark)', marginBottom: '12px' }}>
              Droit de rétractation — 14 jours
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.8 }}>
              Conformément à la réglementation, vous disposez de <strong style={{ color: 'var(--dark)', fontWeight: 500 }}>14 jours</strong> à compter
              de la réception de votre commande pour exercer votre droit de rétractation, sans avoir à justifier de motifs
              ni à payer de pénalités. Il vous suffit de nous contacter via WhatsApp pour initier le retour.
            </p>
          </div>

          {/* Conditions */}
          <div style={{ marginBottom: '28px' }}>
            <p style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
              Conditions de retour
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { ok: true, texte: 'Produit non ouvert et non utilisé' },
                { ok: true, texte: 'Emballage d\'origine intact' },
                { ok: true, texte: 'Retour dans les 14 jours suivant la réception' },
                { ok: true, texte: 'Produit en parfait état de revente' },
                { ok: false, texte: 'Produits ouverts ou utilisés (hygiène)' },
                { ok: false, texte: 'Produits sans emballage d\'origine' },
                { ok: false, texte: 'Retour après 14 jours (sauf défaut)' },
                { ok: false, texte: 'Produits personnalisés ou sur-mesure' },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 14px',
                    background: item.ok ? 'rgba(46,125,50,0.05)' : 'rgba(198,40,40,0.05)',
                    border: `1px solid ${item.ok ? 'rgba(46,125,50,0.15)' : 'rgba(198,40,40,0.15)'}`,
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    fontWeight: 300,
                  }}
                >
                  <span style={{ color: item.ok ? '#2E7D32' : '#C62828', fontSize: '14px', flexShrink: 0 }}>
                    {item.ok ? '✓' : '✕'}
                  </span>
                  {item.texte}
                </div>
              ))}
            </div>
          </div>

          {/* Procédure */}
          <div style={{ marginBottom: '28px' }}>
            <p style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>
              Comment effectuer un retour ?
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {[
                { num: '1', titre: 'Contactez-nous via WhatsApp', desc: 'Envoyez-nous un message avec votre numéro de commande et la raison du retour. Nous vous répondrons sous 24h.' },
                { num: '2', titre: 'Validation du retour', desc: 'Notre équipe valide votre demande et vous communique l\'adresse de retour ainsi que les instructions d\'emballage.' },
                { num: '3', titre: 'Envoi du colis', desc: 'Renvoyez le produit dans son emballage d\'origine. Les frais de retour sont à votre charge sauf en cas de produit défectueux.' },
                { num: '4', titre: 'Remboursement', desc: 'À réception et vérification du produit, vous êtes remboursé sous 14 jours par le même moyen de paiement utilisé.' },
              ].map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    gap: '20px',
                    padding: '18px 0',
                    borderBottom: i < 3 ? '1px solid rgba(201,169,110,0.1)' : 'none',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{ width: '34px', height: '34px', background: 'rgba(201,169,110,0.15)', border: '1px solid var(--gold)', color: 'var(--gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 500, flexShrink: 0 }}>
                    {step.num}
                  </div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 500, color: 'var(--dark)', marginBottom: '5px' }}>{step.titre}</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.6 }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Produit défectueux */}
          <div style={{ background: 'rgba(46,125,50,0.06)', border: '1px solid rgba(46,125,50,0.2)', padding: '24px' }}>
            <p style={{ fontSize: '14px', fontWeight: 500, color: '#2E7D32', marginBottom: '10px' }}>
              ✓ Produit défectueux ou erreur de commande
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.7 }}>
              Si vous avez reçu un produit défectueux, endommagé ou différent de votre commande,
              nous prenons en charge les frais de retour et vous proposons un remplacement ou un remboursement complet.
              Contactez-nous dans les <strong style={{ color: 'var(--dark)' }}>48h suivant la réception</strong> avec des photos du problème constaté.
            </p>
          </div>
        </div>

        {/* ── SECTION FAQ ── */}
        <div style={{ paddingTop: '64px', borderTop: '1px solid rgba(201,169,110,0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '36px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'rgba(201,169,110,0.3)', lineHeight: 1 }}>03</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', fontWeight: 400, color: 'var(--dark)' }}>
              Questions fréquentes
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              {
                q: 'Puis-je modifier ou annuler ma commande ?',
                r: 'Vous pouvez modifier ou annuler votre commande tant qu\'elle n\'a pas été expédiée. Contactez-nous rapidement via WhatsApp dès la validation de votre commande.',
              },
              {
                q: 'Comment suivre ma commande ?',
                r: 'Une fois votre colis expédié, vous recevrez un message WhatsApp avec le numéro de suivi. Vous pouvez suivre votre livraison en temps réel via le site du transporteur.',
              },
              {
                q: 'Que faire si je suis absent lors de la livraison ?',
                r: 'Le livreur vous contactera avant le passage. En cas d\'absence, il laissera un avis de passage et vous recontactera pour convenir d\'un nouveau créneau de livraison.',
              },
              {
                q: 'Les prix incluent-ils les frais de douane pour l\'international ?',
                r: 'Pour les livraisons internationales, des frais de douane peuvent s\'appliquer selon les réglementations du pays destinataire. Ces frais sont à la charge du destinataire.',
              },
              {
                q: 'Puis-je être remboursé sur un autre moyen de paiement ?',
                r: 'Le remboursement s\'effectue par défaut sur le même moyen de paiement utilisé lors de la commande. Si ce n\'est pas possible, nous trouvons ensemble une solution alternative.',
              },
            ].map((item, i) => (
              <FAQItem key={i} question={item.q} reponse={item.r} />
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div style={{ marginTop: '64px', background: 'var(--dark)', padding: '40px', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 300, color: 'white', marginBottom: '12px' }}>
            Une question sur votre livraison ?
          </p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '24px', fontWeight: 300 }}>
            Notre équipe est disponible du lundi au samedi, de 8h à 20h.
          </p>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, j\'ai une question concernant ma livraison.')}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: '#25D366',
              color: 'white',
              padding: '14px 32px',
              textDecoration: 'none',
              fontSize: '10px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
            }}
          >
            <span style={{ fontSize: '18px' }}>📲</span>
            Nous contacter sur WhatsApp
          </a>
        </div>

      </div>
    </div>
  )
}

// Composant FAQ accordéon
function FAQItem({ question, reponse }: { question: string; reponse: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ border: '1px solid rgba(201,169,110,0.2)', overflow: 'hidden' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          padding: '18px 24px',
          background: open ? 'rgba(201,169,110,0.07)' : 'white',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          fontFamily: 'var(--font-sans)',
          transition: 'background 0.2s',
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: 400, color: 'var(--dark)', textAlign: 'left' as const }}>
          {question}
        </span>
        <span style={{ fontSize: '20px', color: 'var(--gold)', flexShrink: 0, transform: open ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s' }}>
          +
        </span>
      </button>
      {open && (
        <div style={{ padding: '16px 24px 20px', background: 'rgba(201,169,110,0.04)', borderTop: '1px solid rgba(201,169,110,0.15)' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.8 }}>
            {reponse}
          </p>
        </div>
      )}
    </div>
  )
}