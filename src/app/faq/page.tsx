'use client'

import { useState } from 'react'
import Link from 'next/link'

const categories = [
  {
    id: 'commandes',
    icon: '🛍️',
    titre: 'Commandes & Paiement',
    questions: [
      {
        q: 'Comment passer une commande ?',
        r: 'C\'est très simple ! Ajoutez vos produits au panier depuis notre site, puis cliquez sur "Commander via WhatsApp". Vous serez automatiquement redirigé vers WhatsApp avec le récapitulatif de votre commande. Notre équipe vous répondra rapidement pour confirmer et vous communiquer le numéro de dépôt pour le paiement.',
      },
      {
        q: 'Quels sont les modes de paiement acceptés ?',
        r: 'Nous acceptons le virement bancaire, Wave, Orange Money, MTN Mobile Money, Moov Money et le dépôt en agence bancaire. Le paiement est demandé après confirmation de votre commande par notre équipe via WhatsApp.',
      },
      {
        q: 'Puis-je modifier ou annuler ma commande ?',
        r: 'Oui, vous pouvez modifier ou annuler votre commande tant qu\'elle n\'a pas encore été expédiée. Contactez-nous rapidement via WhatsApp en indiquant votre numéro de commande. Passé le stade de l\'expédition, nous ne pouvons plus modifier la commande.',
      },
      {
        q: 'Ma commande est-elle confirmée immédiatement ?',
        r: 'Votre commande est enregistrée dès que vous cliquez sur "Commander via WhatsApp". Elle est confirmée par notre équipe une fois le paiement reçu et vérifié, généralement dans les 2 à 4 heures.',
      },
      {
        q: 'Puis-je commander sans passer par WhatsApp ?',
        r: 'Pour le moment, toutes nos commandes sont traitées via WhatsApp afin de garantir un service personnalisé. Vous pouvez aussi nous contacter directement sur WhatsApp pour passer votre commande sans utiliser le site.',
      },
    ],
  },
  {
    id: 'livraison',
    icon: '🚚',
    titre: 'Livraison',
    questions: [
      {
        q: 'Quels sont les délais de livraison ?',
        r: 'Les délais varient selon votre localisation : 24 à 48h pour Cotonou et ses environs, 2 à 4 jours pour les autres villes du Bénin, 3 à 8 jours pour l\'Afrique de l\'Ouest, et 7 à 21 jours pour l\'international. Ces délais sont donnés à titre indicatif.',
      },
      {
        q: 'La livraison est-elle gratuite ?',
        r: 'Oui ! La livraison est offerte pour toute commande à partir de 49 000 FCFA. En dessous de ce montant, des frais de livraison s\'appliquent selon votre zone géographique. Consultez notre page Livraisons & Retours pour le détail des tarifs.',
      },
      {
        q: 'Livrez-vous en dehors du Bénin ?',
        r: 'Absolument ! Nous livrons dans toute l\'Afrique de l\'Ouest, en Europe et dans le monde entier. Les frais et délais varient selon la destination. Contactez-nous via WhatsApp pour obtenir un devis personnalisé.',
      },
      {
        q: 'Comment suivre ma commande ?',
        r: 'Une fois votre colis expédié, vous recevez un message WhatsApp avec un numéro de suivi. Vous pouvez suivre l\'avancement de votre livraison en temps réel via le site du transporteur.',
      },
    ],
  },
  {
    id: 'produits',
    icon: '✨',
    titre: 'Produits & Utilisation',
    questions: [
      {
        q: 'Comment choisir le produit adapté à ma peau ?',
        r: 'Chaque produit BRILLANCE SKIN est conçu pour des phototypes spécifiques (de I à VI). Consultez les descriptions produits qui indiquent clairement les phototypes recommandés. Vous pouvez aussi faire notre diagnostic en ligne ou nous contacter via WhatsApp pour des conseils personnalisés.',
      },
      {
        q: 'Les produits sont-ils adaptés aux peaux sensibles ?',
        r: 'Oui, tous nos produits ont été testés dermatologiquement et sont formulés pour être bien tolérés. Cependant, chaque peau est unique. En cas de doute, nous recommandons un test sur une petite zone de peau 24h avant la première utilisation.',
      },
      {
        q: 'Les produits sont-ils vegan ?',
        r: 'Oui, tous nos actifs sont d\'origine végétale ou synthétique. Nos formules contiennent 95% d\'ingrédients naturels et sont 100% vegan. Nous n\'utilisons aucun ingrédient d\'origine animale.',
      },
      {
        q: 'Où sont fabriqués les produits ?',
        r: 'Tous nos produits sont fabriqués en France, dans des laboratoires certifiés respectant les normes européennes les plus strictes. La formulation, la fabrication et le contrôle qualité sont réalisés en France.',
      },
      {
        q: 'Quelle est la durée de conservation des produits ?',
        r: 'La durée de conservation est indiquée sur chaque produit (PAO - Period After Opening). En général, nos produits se conservent 12 à 24 mois après ouverture. Conservez-les à l\'abri de la chaleur et de la lumière directe.',
      },
      {
        q: 'Puis-je utiliser plusieurs produits en même temps ?',
        r: 'Oui ! Nos produits sont formulés pour être compatibles entre eux. Pour un résultat optimal, appliquez les produits du plus léger au plus épais : sérum, crème, puis huile. Évitez de mélanger deux actifs puissants (ex: AHA + rétinol) le même soir.',
      },
    ],
  },
  {
    id: 'retours',
    icon: '🔄',
    titre: 'Retours & Remboursements',
    questions: [
      {
        q: 'Puis-je retourner un produit ?',
        r: 'Vous disposez de 14 jours après réception pour retourner un produit non ouvert et non utilisé, dans son emballage d\'origine. Les produits ouverts ou utilisés ne peuvent pas être retournés pour des raisons d\'hygiène.',
      },
      {
        q: 'Comment initier un retour ?',
        r: 'Contactez notre équipe via WhatsApp en indiquant votre numéro de commande et la raison du retour. Nous vous communiquerons l\'adresse de retour et la procédure à suivre sous 24h.',
      },
      {
        q: 'Combien de temps pour être remboursé ?',
        r: 'Une fois votre retour reçu et vérifié, le remboursement est effectué sous 14 jours ouvrés par le même moyen de paiement utilisé lors de la commande.',
      },
      {
        q: 'Que faire si je reçois un produit défectueux ?',
        r: 'Contactez-nous immédiatement via WhatsApp avec des photos du produit et du colis. En cas de produit défectueux ou d\'erreur de notre part, nous prenons en charge les frais de retour et vous envoyons un remplacement ou procédons au remboursement complet.',
      },
    ],
  },
  {
    id: 'compte',
    icon: '👤',
    titre: 'Compte & Fidélité',
    questions: [
      {
        q: 'Dois-je créer un compte pour commander ?',
        r: 'Non, vous n\'avez pas besoin de compte pour passer une commande. Le processus se fait directement via WhatsApp. Cependant, créer un compte vous permettra de suivre vos commandes et d\'accéder à notre programme de fidélité.',
      },
      {
        q: 'Comment fonctionne le programme de fidélité ?',
        r: 'Pour chaque commande passée, vous cumulez des points de fidélité. Ces points peuvent être échangés contre des réductions sur vos prochaines commandes. Contactez-nous pour connaître votre solde de points.',
      },
      {
        q: 'Proposez-vous des codes promo ?',
        r: 'Oui ! Inscrivez-vous à notre newsletter pour recevoir des offres exclusives. Nous proposons régulièrement des codes promo, surtout lors des lancements de nouveaux produits et des fêtes.',
      },
    ],
  },
]

export default function FAQPage() {
  const [activeCategorie, setActiveCategorie] = useState('commandes')
  const [openQuestion, setOpenQuestion] = useState<string | null>(null)

  const categorieActive = categories.find((c) => c.id === activeCategorie)

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div className="px-6 py-12 md:py-20" style={{ background: 'var(--dark)', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Aide & Support
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 300, color: 'white', marginBottom: '16px', marginTop: 0 }}>
          Questions Fréquentes
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, maxWidth: '500px', margin: '0 auto', lineHeight: 1.8 }}>
          Trouvez rapidement les réponses à vos questions. Si vous ne trouvez pas ce que vous cherchez, notre équipe est disponible sur WhatsApp.
        </p>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 py-8 md:py-16">
        <div className="flex flex-col md:grid md:grid-cols-[240px_1fr] gap-8 lg:gap-12 items-start">

          {/* Sidebar / Navigation Catégories */}
          <div className="w-full md:sticky md:top-6">
            <p style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }} className="hidden md:block">
              Catégories
            </p>
            
            {/* Ruban horizontal défilant sur mobile, liste verticale sur desktop */}
            <div 
              className="flex overflow-x-auto pb-3 md:pb-0 md:flex-col gap-2 scrollbar-none snap-x w-full"
              style={{ overscrollBehaviorX: 'contain' }}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={(e) => { 
                    e.preventDefault();
                    setActiveCategorie(cat.id); 
                    setOpenQuestion(null);
                  }}
                  className="snap-start whitespace-nowrap md:whitespace-normal flex-shrink-0"
                  style={{
                    padding: '10px 16px',
                    background: activeCategorie === cat.id ? 'var(--dark)' : 'white',
                    border: '1px solid',
                    borderColor: activeCategorie === cat.id ? 'var(--dark)' : 'rgba(201,169,110,0.2)',
                    color: activeCategorie === cat.id ? 'var(--gold)' : 'var(--text-muted)',
                    fontSize: '12px',
                    letterSpacing: '0.5px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.titre}</span>
                  <span style={{ marginLeft: 'auto', fontSize: '10px', opacity: 0.5 }} className="hidden md:inline">
                    {cat.questions.length}
                  </span>
                </button>
              ))}
            </div>

            {/* Contact rapide - Masqué sur mobile */}
            <div className="hidden md:block" style={{ marginTop: '28px', padding: '20px', background: 'rgba(201,169,110,0.07)', border: '1px solid rgba(201,169,110,0.2)' }}>
              <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--dark)', marginBottom: '8px', marginTop: 0 }}>
                Pas de réponse ?
              </p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '14px', fontWeight: 300, lineHeight: 1.6, marginTop: 0 }}>
                Notre équipe répond en moins de 2h sur WhatsApp.
              </p>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent("Bonjour, j'ai une question...")}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  background: '#25D366',
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '10px',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                }}
              >
                <span>📲</span> WhatsApp
              </a>
            </div>
          </div>

          {/* Liste des Questions */}
          <div className="w-full">
            <div className="mb-6 md:mb-8">
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 300, color: 'var(--dark)', marginBottom: '4px', marginTop: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span>{categorieActive?.icon}</span>
                {categorieActive?.titre}
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
                {categorieActive?.questions.length} questions disponibles
              </p>
            </div>

            {/* Utilisation de la classe CSS globale pour forcer la stabilité sur mobile */}
            <div className="faq-questions-container md:flex md:flex-col md:gap-[10px]">
              {categorieActive?.questions.map((item, i) => {
                const key = `${activeCategorie}-${i}`
                const isOpen = openQuestion === key
                return (
                  <div
                    key={key}
                    style={{
                      border: '1px solid',
                      borderColor: isOpen ? 'rgba(201,169,110,0.4)' : 'rgba(201,169,110,0.2)',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setOpenQuestion(isOpen ? null : key);
                      }}
                      className="px-4 py-4 sm:px-6"
                      style={{
                        width: '100%',
                        background: isOpen ? 'rgba(201,169,110,0.06)' : 'white',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '16px',
                        fontFamily: 'var(--font-sans)',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontSize: '14px', fontWeight: isOpen ? 500 : 400, color: isOpen ? 'var(--dark)' : 'var(--text)', lineHeight: 1.4 }}>
                        {item.q}
                      </span>
                      <span style={{
                        width: '28px',
                        height: '28px',
                        border: '1px solid',
                        borderColor: isOpen ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                        color: isOpen ? 'var(--gold)' : 'var(--text-muted)',
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                        transition: 'transform 0.2s',
                        lineHeight: 1,
                      }}>
                        +
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-6" style={{ background: 'rgba(201,169,110,0.03)', borderTop: '1px solid rgba(201,169,110,0.1)' }}>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 300, lineHeight: 1.85, paddingTop: '14px', margin: 0 }}>
                          {item.r}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* CTA Contact Bas de Page */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-6 py-8 sm:p-10" style={{ background: 'var(--dark)' }}>
          <div>
            <p style={{ fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '12px', marginTop: 0 }}>
              Besoin d'aide ?
            </p>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(22px, 3.5vw, 28px)', fontWeight: 300, color: 'white', marginBottom: '12px', lineHeight: 1.2, marginTop: 0 }}>
              Vous n'avez pas trouvé votre réponse ?
            </h3>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, lineHeight: 1.7, margin: 0 }}>
              Notre équipe est disponible du lundi au samedi de 8h à 20h pour répondre à toutes vos questions.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '16px 24px', background: '#25D366', color: 'white', textDecoration: 'none', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 500 }}
            >
              <span style={{ fontSize: '20px' }}>📲</span>
              Contacter sur WhatsApp
            </a>
            <Link
              href="/nous-contacter"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 24px', background: 'transparent', color: 'var(--gold)', textDecoration: 'none', fontSize: '11px', letterSpacing: '2px', textTransform: 'uppercase', border: '1px solid rgba(201,169,110,0.3)', justifyContent: 'center' }}
            >
              Formulaire de contact →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}