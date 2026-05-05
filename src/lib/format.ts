/**
 * Convertit un prix en euros vers FCFA et le formate
 * 1 EUR = 655.957 FCFA (taux fixe Zone CFA)
 */
const TAUX_EURO_FCFA = 655.957


export function formatPrix(prix: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(prix) + ' FCFA'
}

export function euroToFCFA(prixEnEuros: number): number {
  return Math.round(prixEnEuros * TAUX_EURO_FCFA)
}