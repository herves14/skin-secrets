export default function MentionsLegalesPage() {
  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--cream)' }}>

      {/* Hero */}
      <div style={{ background: 'var(--dark)', padding: '60px', textAlign: 'center' }}>
        <p style={{ fontSize: '10px', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '14px' }}>
          Informations légales
        </p>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 300, color: 'white' }}>
          Mentions Légales
        </h1>
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '72px 40px' }}>

        {[
          {
            num: '01',
            titre: 'Éditeur du site',
            contenu: (
              <div style={{ background: 'var(--cream-deep)', border: '1px solid rgba(201,169,110,0.2)', padding: '24px', lineHeight: 2.2, fontSize: '13px', color: 'var(--text)' }}>
                <strong style={{ fontSize: '15px', fontFamily: 'var(--font-serif)' }}>BRILLANCE SKIN</strong><br />
                Forme juridique : Entreprise individuelle<br />
                Siège social : Cotonou, République du Bénin<br />
                Email : contact@bismidbrillance.com<br />
                Directeur de publication : Gérant de BRILLANCE SKIN
              </div>
            ),
          },
          {
            num: '02',
            titre: 'Hébergement',
            contenu: (
              <div style={{ background: 'var(--cream-deep)', border: '1px solid rgba(201,169,110,0.2)', padding: '24px', lineHeight: 2.2, fontSize: '13px', color: 'var(--text)' }}>
                <strong>Vercel Inc.</strong><br />
                340 Pine Street, Suite 701<br />
                San Francisco, CA 94104, États-Unis<br />
                Site : vercel.com<br />
                <br />
                <strong>Neon (base de données)</strong><br />
                Neon Inc. — neon.tech
              </div>
            ),
          },
          {
            num: '03',
            titre: 'Propriété intellectuelle',
            contenu: (
              <p style={{ lineHeight: 1.9, fontWeight: 300 }}>
                L'ensemble des éléments constituant le site BRILLANCE SKIN (structure, textes, logos,
                images, visuels produits, charte graphique) est la propriété exclusive de BRILLANCE SKIN
                et est protégé par les lois relatives à la propriété intellectuelle. Toute reproduction,
                représentation, modification, publication, adaptation ou exploitation de tout ou partie
                des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans
                l'autorisation écrite préalable de BRILLANCE SKIN.
              </p>
            ),
          },
          {
            num: '04',
            titre: 'Limitation de responsabilité',
            contenu: (
              <p style={{ lineHeight: 1.9, fontWeight: 300 }}>
                BRILLANCE SKIN s'efforce d'assurer l'exactitude et la mise à jour des informations
                diffusées sur ce site. Cependant, BRILLANCE SKIN ne peut garantir l'exactitude,
                la précision ou l'exhaustivité des informations mises à disposition sur ce site.
                En conséquence, BRILLANCE SKIN décline toute responsabilité pour toute imprécision,
                inexactitude ou omission portant sur des informations disponibles sur ce site, ainsi que
                pour tous dommages résultant d'une intrusion frauduleuse d'un tiers ou d'une indisponibilité
                temporaire du site.
              </p>
            ),
          },
          {
            num: '05',
            titre: 'Liens hypertextes',
            contenu: (
              <p style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Le site peut contenir des liens vers d'autres sites internet. BRILLANCE SKIN n'est
                pas responsable du contenu de ces sites tiers et ne peut être tenu responsable de
                tout dommage ou préjudice résultant de l'utilisation de ces sites. La présence de
                liens vers des sites tiers ne constitue pas une validation de ces sites ou de leur
                contenu par BRILLANCE SKIN.
              </p>
            ),
          },
          {
            num: '06',
            titre: 'Droit applicable',
            contenu: (
              <p style={{ lineHeight: 1.9, fontWeight: 300 }}>
                Le présent site et les présentes mentions légales sont soumis au droit béninois.
                Tout litige relatif à l'utilisation du site sera soumis à la juridiction exclusive
                des tribunaux compétents de Cotonou, Bénin.
              </p>
            ),
          },
        ].map((section) => (
          <div key={section.num} style={{ marginBottom: '52px', paddingBottom: '52px', borderBottom: '1px solid rgba(201,169,110,0.12)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 300, color: 'rgba(201,169,110,0.3)', lineHeight: 1, flexShrink: 0 }}>
                {section.num}
              </span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 400, color: 'var(--dark)' }}>
                {section.titre}
              </h2>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.8, fontWeight: 300 }}>
              {section.contenu}
            </div>
          </div>
        ))}

      </div>
    </div>
  )
}