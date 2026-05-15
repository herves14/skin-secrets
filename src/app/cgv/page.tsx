'use client'

import React from 'react'

export default function CGVPage() {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div className="px-6 py-12 md:py-16" style={{ background: 'var(--dark)', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Conditions générales
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(24px, 4vw, 48px)', fontWeight: 300, color: 'white', marginBottom: '12px', marginTop: 0 }}>
          Conditions Générales de Vente
        </h1>
        <p className="m-0" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '1px' }}>
          Dernière mise à jour : Mai 2025
        </p>
      </div>

      {/* Contenu principal */}
      <div className="max-w-[860px] mx-auto px-4 py-10 md:py-16">

        {/* Intro */}
        <div className="p-6 sm:p-8 mb-10 md:mb-14" style={{ background: 'rgba(201,169,110,0.07)', border: '1px solid rgba(201,169,110,0.2)' }}>
          <p className="m-0" style={{ fontSize: '14px', lineHeight: 1.9, color: 'var(--text-muted)', fontWeight: 300 }}>
            Les présentes Conditions Générales de Vente régissent les relations contractuelles entre{' '}
            <strong style={{ color: 'var(--dark)', fontWeight: 500 }}>BRILLANCE SKIN</strong> et tout client
            passant commande via notre site ou via WhatsApp. Toute commande implique l'acceptation pleine
            et entière des présentes CGV.
          </p>
        </div>

        {[
          {
            num: '01',
            titre: 'Identification du vendeur',
            contenu: (
              <div className="p-5 sm:p-6" style={{ background: 'var(--cream-deep)', border: '1px solid rgba(201,169,110,0.2)', lineHeight: 2, fontSize: '13px', color: 'var(--text)' }}>
                <strong>BRILLANCE SKIN</strong><br />
                Siège social : Cotonou, Bénin<br />
                Email : contact@bismidbrillance.com<br />
                WhatsApp : disponible sur le site<br />
                Activité : Vente de produits cosmétiques
              </div>
            ),
          },
          {
            num: '02',
            titre: 'Produits',
            contenu: (
              <p className="m-0" style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Les produits proposés à la vente sont ceux présentés sur notre site au moment de la consultation.
                Chaque produit est décrit avec ses caractéristiques essentielles. Les photographies et visuels
                sont donnés à titre indicatif. BRILLANCE SKIN se réserve le droit de modifier la composition
                de ses produits à tout moment, sous réserve que leurs propriétés essentielles restent identiques
                et que leur qualité ne soit pas dégradée.
              </p>
            ),
          },
          {
            num: '03',
            titre: 'Prix',
            contenu: (
              <>
                <p style={{ lineHeight: 1.9, fontWeight: 300, marginBottom: '16px', marginTop: 0 }}>
                  Les prix sont indiqués en Francs CFA (FCFA), toutes taxes comprises. BRILLANCE SKIN
                  se réserve le droit de modifier ses prix à tout moment. Les produits seront facturés
                  sur la base des tarifs en vigueur au moment de la validation de la commande.
                </p>
                <div className="p-5" style={{ background: 'var(--cream-deep)', border: '1px solid rgba(201,169,110,0.2)' }}>
                  <p className="m-0" style={{ fontSize: '13px', color: 'var(--text)', lineHeight: 1.8 }}>
                    🚚 <strong>Livraison offerte</strong> à partir de 49 000 FCFA d'achat<br />
                    📦 Frais de livraison variables selon la destination pour les commandes inférieures à ce seuil
                  </p>
                </div>
              </>
            ),
          },
          {
            num: '04',
            titre: "Commande et processus d'achat",
            contenu: (
              <>
                <p style={{ lineHeight: 1.9, fontWeight: 300, marginBottom: '16px', marginTop: 0 }}>
                  Le processus de commande se déroule comme suit :
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { step: '1', text: 'Sélection des produits et ajout au panier sur notre site' },
                    { step: '2', text: 'Validation du panier et redirection vers WhatsApp avec le récapitulatif de commande' },
                    { step: '3', text: 'Confirmation de la commande avec notre équipe via WhatsApp' },
                    { step: '4', text: 'Communication du numéro de dépôt pour le paiement' },
                    { step: '5', text: 'Validation du paiement et expédition de la commande' },
                  ].map((item) => (
                    <div key={item.step} className="p-4 flex gap-4 items-start" style={{ background: 'white', border: '1px solid rgba(201,169,110,0.15)' }}>
                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--gold)', fontWeight: 300, lineHeight: 1, flexShrink: 0 }}>{item.step}</span>
                      <p className="m-0" style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.6, marginTop: '2px' }}>{item.text}</p>
                    </div>
                  ))}
                </div>
              </>
            ),
          },
          {
            num: '05',
            titre: 'Paiement',
            contenu: (
              <>
                <p style={{ lineHeight: 1.9, fontWeight: 300, marginBottom: '16px', marginTop: 0 }}>
                  Le paiement s'effectue par dépôt bancaire ou mobile money selon les instructions
                  communiquées par notre équipe via WhatsApp. Les modes de paiement acceptés sont :
                </p>
                {/* Passage à 1 colonne sur mobile, 2 colonnes dès l'affichage tablette (sm) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {['Virement bancaire', 'Wave', 'Orange Money', 'MTN Mobile Money', 'Moov Money', 'Dépôt en agence'].map((p) => (
                    <div key={p} className="p-3" style={{ background: 'var(--cream-deep)', border: '1px solid rgba(201,169,110,0.15)', fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--gold)' }}>⬥</span> {p}
                    </div>
                  ))}
                </div>
                <p style={{ marginTop: '16px', marginBottom: 0, fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.7 }}>
                  La commande est confirmée et traitée uniquement après réception et validation du paiement complet.
                </p>
              </>
            ),
          },
          {
            num: '06',
            titre: 'Livraison',
            contenu: (
              <>
                <p style={{ lineHeight: 1.9, fontWeight: 300, marginBottom: '16px', marginTop: 0 }}>
                  Les délais de livraison sont donnés à titre indicatif. BRILLANCE SKIN s'engage à
                  expédier les commandes dans les 24 à 48 heures suivant la confirmation du paiement.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { zone: 'Cotonou & environs', delai: '24 à 48h' },
                    { zone: 'Autres villes du Bénin', delai: '2 à 5 jours ouvrés' },
                    { zone: "Afrique de l'Ouest (CEDEAO)", delai: '5 à 10 jours ouvrés' },
                    { zone: 'International', delai: '10 à 21 jours ouvrés' },
                  ].map((item) => (
                    <div key={item.zone} className="p-3 flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center" style={{ background: 'var(--cream-deep)', borderBottom: '1px solid rgba(201,169,110,0.1)' }}>
                      <span style={{ fontSize: '13px', color: 'var(--dark)' }}>{item.zone}</span>
                      <span style={{ fontSize: '12px', color: 'var(--gold)', fontWeight: 400 }}>{item.delai}</span>
                    </div>
                  ))}
                </div>
              </>
            ),
          },
          {
            num: '07',
            titre: 'Droit de rétractation et retours',
            contenu: (
              <p className="m-0" style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Conformément à la réglementation en vigueur, vous disposez d'un délai de 14 jours
                à compter de la réception de votre commande pour exercer votre droit de rétractation,
                sans avoir à justifier de motifs ni à payer de pénalités. Les produits retournés doivent
                être dans leur état d'origine, non ouverts et non utilisés. Les frais de retour sont à
                la charge du client. Le remboursement sera effectué dans un délai de 14 jours suivant
                la réception des produits retournés. Les produits cosmétiques ouverts ou utilisés ne
                peuvent pas être retournés pour des raisons d'hygiène.
              </p>
            ),
          },
          {
            num: '08',
            titre: 'Garanties et responsabilité',
            contenu: (
              <p className="m-0" style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Tous nos produits sont conformes à la réglementation cosmétique en vigueur et ont fait
                l'objet de tests dermatologiques. En cas de réaction allergique ou d'effet indésirable,
                cessez immédiatement l'utilisation et consultez un professionnel de santé. BISMID
                BRILLANCE ne saurait être tenu responsable des dommages résultant d'une mauvaise
                utilisation des produits ou d'une allergie à l'un des composants dûment listés sur
                l'emballage.
              </p>
            ),
          },
          {
            num: '09',
            titre: 'Propriété intellectuelle',
            contenu: (
              <p className="m-0" style={{ lineHeight: 1.9, fontWeight: 300 }}>
                L'ensemble du contenu du site BRILLANCE SKIN (textes, images, visuels, logos, marques)
                est protégé par le droit de la propriété intellectuelle. Toute reproduction, même partielle,
                est strictement interdite sans autorisation écrite préalable de BRILLANCE SKIN.
              </p>
            ),
          },
          {
            num: '10',
            titre: 'Loi applicable et juridiction',
            contenu: (
              <p className="m-0" style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Les présentes CGV sont soumises au droit béninois. En cas de litige, les parties
                s'engagent à rechercher une solution amiable avant tout recours judiciaire. À défaut
                d'accord amiable, tout litige relatif à l'interprétation ou à l'exécution des présentes
                CGV sera soumis aux tribunaux compétents de Cotonou, Bénin.
              </p>
            ),
          },
        ].map((section) => (
          <div key={section.num} className="mb-10 pb-10 md:mb-14 md:pb-14" style={{ borderBottom: '1px solid rgba(201,169,110,0.12)' }}>
            <div className="flex gap-4 sm:gap-5 items-center mb-6">
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'rgba(201,169,110,0.3)', lineHeight: 1, flexShrink: 0 }}>
                {section.num}
              </span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 400, color: 'var(--dark)', lineHeight: 1.2, margin: 0 }}>
                {section.titre}
              </h2>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.8, fontWeight: 300 }}>
              {section.contenu}
            </div>
          </div>
        ))}

        {/* Contact / WhatsApp Callout */}
        <div className="p-6 sm:p-10" style={{ background: 'var(--dark)', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 300, color: 'white', marginBottom: '12px', marginTop: 0 }}>
            Une question sur votre commande ?
          </p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '24px', fontWeight: 300, marginTop: 0 }}>
            Notre équipe est disponible via WhatsApp pour vous accompagner.
          </p>
          <a
            href="mailto:contact@bismidbrillance.com"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--gold)', color: 'var(--dark)', padding: '14px 32px', textDecoration: 'none', fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-sans)', fontWeight: 500 }}
          >
            Nous contacter →
          </a>
        </div>

      </div>
    </div>
  )
}