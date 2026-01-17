import { GlossaryTerm } from '@/lib/types';

export const glossaryTerms: GlossaryTerm[] = [
  // A
  {
    id: '1',
    term: 'Amortissement',
    slug: 'amortissement',
    definition: 'Constatation comptable de la perte de valeur d\'un bien immobilier ou mobilier due à son usure. En LMNP, l\'amortissement permet de déduire chaque année une fraction du prix d\'acquisition du bien (hors terrain) et du mobilier. Durées courantes : immeuble 25-30 ans, mobilier 5-10 ans, travaux 10-15 ans.',
    example: 'Pour un appartement de 200 000 € (hors terrain de 30 000 €), l\'amortissement annuel sur 30 ans sera de 5 667 €.',
    relatedTerms: ['Régime Réel', 'Charges Déductibles', 'Déficit BIC'],
    category: 'comptable'
  },
  {
    id: '2',
    term: 'Abattement Forfaitaire',
    slug: 'abattement-forfaitaire',
    definition: 'Réduction automatique appliquée aux recettes brutes en régime micro-BIC (50%). L\'administration fiscale applique cet abattement pour tenir compte de vos charges de manière forfaitaire. Si vos charges réelles dépassent 50%, le régime réel sera plus avantageux.',
    example: 'Pour 12 000 € de loyers perçus, seuls 6 000 € seront imposables grâce à l\'abattement de 50%.',
    relatedTerms: ['Micro-BIC', 'Recettes Brutes'],
    category: 'fiscal'
  },
  // B
  {
    id: '3',
    term: 'BIC',
    slug: 'bic',
    definition: 'Bénéfices Industriels et Commerciaux - Catégorie de revenus à laquelle appartiennent les revenus de location meublée. Cette classification (différente des revenus fonciers) permet de bénéficier de l\'amortissement. Deux régimes : Micro-BIC (abattement 50%) ou Régime réel (déduction des charges et amortissements).',
    relatedTerms: ['Micro-BIC', 'Régime Réel', 'LMNP'],
    category: 'fiscal'
  },
  // C
  {
    id: '4',
    term: 'CFE',
    slug: 'cfe',
    definition: 'Cotisation Foncière des Entreprises - Impôt local dû par les loueurs meublés. Le montant dépend de la commune et de la valeur locative du local. Exonération possible la première année d\'activité. Déclaration initiale obligatoire via formulaire 1447-C.',
    example: 'La CFE varie généralement de 200 € à 2 000 € selon les communes.',
    relatedTerms: ['LMNP', 'Charges Déductibles'],
    category: 'fiscal'
  },
  {
    id: '5',
    term: 'Charges Déductibles',
    slug: 'charges-deductibles',
    definition: 'Dépenses pouvant être soustraites des recettes en régime réel : intérêts d\'emprunt, assurances, travaux d\'entretien, frais de gestion, taxe foncière, charges de copropriété, frais comptables, etc.',
    example: 'Avec 12 000 € de loyers et 8 000 € de charges déductibles, le résultat imposable avant amortissement est de 4 000 €.',
    relatedTerms: ['Régime Réel', 'Amortissement'],
    category: 'comptable'
  },
  // D
  {
    id: '6',
    term: 'Déficit BIC',
    slug: 'deficit-bic',
    definition: 'Perte fiscale générée lorsque les charges déductibles dépassent les recettes. En LMNP, le déficit est imputable uniquement sur les revenus de location meublée des 10 années suivantes. L\'amortissement ne peut pas créer de déficit (Article 39 C du CGI).',
    example: 'Un déficit de 5 000 € généré en 2024 pourra être imputé sur les bénéfices LMNP jusqu\'en 2034.',
    relatedTerms: ['Charges Déductibles', 'Amortissement'],
    category: 'fiscal'
  },
  {
    id: '7',
    term: 'Durée de Détention',
    slug: 'duree-detention',
    definition: 'Période entre l\'acquisition et la revente d\'un bien. Détermine les abattements sur la plus-value : exonération IR après 22 ans, exonération totale (PS inclus) après 30 ans.',
    relatedTerms: ['Plus-Value', 'Abattement'],
    category: 'investissement'
  },
  // F
  {
    id: '8',
    term: 'Frais de Notaire',
    slug: 'frais-notaire',
    definition: 'Frais d\'acquisition incluant droits de mutation, émoluments du notaire et frais divers. Représentent environ 7-8% du prix dans l\'ancien. Peuvent être intégrés au prix d\'acquisition pour le calcul de la plus-value.',
    example: 'Pour un bien de 200 000 €, les frais de notaire représentent environ 14 000 à 16 000 €.',
    relatedTerms: ['Plus-Value', 'Prix d\'Acquisition'],
    category: 'investissement'
  },
  // I
  {
    id: '9',
    term: 'Intérêts d\'Emprunt',
    slug: 'interets-emprunt',
    definition: 'Part du remboursement de prêt correspondant au coût du crédit (hors capital). Déductibles intégralement des revenus en régime réel. Ne pas confondre avec la mensualité totale qui inclut le remboursement du capital.',
    example: 'Sur une mensualité de 1 000 €, si 300 € correspondent aux intérêts, seuls ces 300 € sont déductibles.',
    relatedTerms: ['Charges Déductibles', 'Régime Réel'],
    category: 'comptable'
  },
  // L
  {
    id: '10',
    term: 'LMNP',
    slug: 'lmnp',
    definition: 'Loueur en Meublé Non Professionnel - Statut fiscal permettant de louer un bien meublé tout en bénéficiant d\'avantages fiscaux. Conditions : recettes < 23 000 €/an OU recettes < autres revenus du foyer. Au-delà, statut LMP (Loueur Meublé Professionnel).',
    relatedTerms: ['LMP', 'Micro-BIC', 'Régime Réel'],
    category: 'juridique'
  },
  {
    id: '11',
    term: 'LMP',
    slug: 'lmp',
    definition: 'Loueur en Meublé Professionnel - Statut applicable quand les recettes dépassent 23 000 €/an ET représentent plus de 50% des revenus du foyer. Cotisations sociales obligatoires mais avantages fiscaux spécifiques (imputation des déficits sur le revenu global).',
    relatedTerms: ['LMNP', 'Cotisations Sociales'],
    category: 'juridique'
  },
  {
    id: '12',
    term: 'Liasse Fiscale',
    slug: 'liasse-fiscale',
    definition: 'Ensemble des formulaires à déposer annuellement en régime réel (2031, 2033-A à 2033-G). Comprend le bilan, le compte de résultat et les annexes. Dépôt obligatoire avant début mai.',
    relatedTerms: ['Régime Réel', 'Déclaration'],
    category: 'fiscal'
  },
  // M
  {
    id: '13',
    term: 'Micro-BIC',
    slug: 'micro-bic',
    definition: 'Régime fiscal simplifié avec abattement forfaitaire de 50% sur les recettes. Accessible si recettes < 77 700 €/an (188 700 € pour meublés de tourisme classés). Pas de comptabilité obligatoire mais pas d\'amortissement possible.',
    example: 'Avec 10 000 € de loyers, base imposable = 5 000 € après abattement de 50%.',
    relatedTerms: ['BIC', 'Abattement Forfaitaire', 'Régime Réel'],
    category: 'fiscal'
  },
  {
    id: '14',
    term: 'Mobilier',
    slug: 'mobilier',
    definition: 'Équipements nécessaires pour qualifier une location de meublée (liste réglementaire). Comprend literie, cuisine équipée, rangements, etc. Amortissable sur 5 à 10 ans en régime réel. Factures à conserver.',
    relatedTerms: ['Amortissement', 'Location Meublée'],
    category: 'juridique'
  },
  // P
  {
    id: '15',
    term: 'Plus-Value Immobilière',
    slug: 'plus-value',
    definition: 'Gain réalisé lors de la revente d\'un bien (prix de vente - prix d\'acquisition). Depuis 2025, les amortissements déduits sont réintégrés pour le calcul. Abattements progressifs selon la durée de détention (exonération IR après 22 ans, totale après 30 ans).',
    example: 'Bien acheté 200 000 €, vendu 280 000 € après 15 ans = Plus-value brute de 80 000 € + amortissements réintégrés.',
    relatedTerms: ['Durée de Détention', 'Abattement', 'Amortissement'],
    category: 'fiscal'
  },
  {
    id: '16',
    term: 'Prélèvements Sociaux',
    slug: 'prelevements-sociaux',
    definition: 'Cotisations sociales prélevées sur les revenus locatifs (CSG, CRDS, etc.). Taux global de 17,2% sur les BIC. S\'ajoutent à l\'impôt sur le revenu. Pour la plus-value : exonération après 30 ans de détention.',
    relatedTerms: ['BIC', 'Plus-Value'],
    category: 'fiscal'
  },
  // R
  {
    id: '17',
    term: 'Régime Réel',
    slug: 'regime-reel',
    definition: 'Régime fiscal permettant la déduction des charges réelles et l\'amortissement du bien. Obligatoire si recettes > 77 700 €/an ou sur option. Comptabilité obligatoire. Plus avantageux si charges > 50% des recettes.',
    relatedTerms: ['Micro-BIC', 'Amortissement', 'Charges Déductibles'],
    category: 'fiscal'
  },
  {
    id: '18',
    term: 'Report d\'Amortissement',
    slug: 'report-amortissement',
    definition: 'Mécanisme permettant de différer l\'utilisation d\'amortissements excédentaires. L\'amortissement ne pouvant créer de déficit, l\'excédent est reporté sur les exercices suivants sans limite de durée.',
    example: 'Si l\'amortissement théorique est de 6 000 € mais le résultat avant amortissement de 4 000 €, les 2 000 € excédentaires sont reportés.',
    relatedTerms: ['Amortissement', 'Article 39 C'],
    category: 'comptable'
  },
  // T
  {
    id: '19',
    term: 'TMI',
    slug: 'tmi',
    definition: 'Tranche Marginale d\'Imposition - Taux d\'imposition applicable à la dernière tranche de revenus. Tranches 2025 : 0%, 11%, 30%, 41%, 45%. Détermine l\'impact fiscal des revenus locatifs.',
    example: 'Avec un TMI de 30%, 1 000 € de revenus locatifs imposables génèrent 300 € d\'IR + 172 € de PS = 472 € d\'impôts.',
    relatedTerms: ['Impôt sur le Revenu', 'Prélèvements Sociaux'],
    category: 'fiscal'
  },
  {
    id: '20',
    term: 'Taxe Foncière',
    slug: 'taxe-fonciere',
    definition: 'Impôt local annuel dû par le propriétaire. Déductible en régime réel. Montant variable selon la commune et la valeur locative cadastrale. Non refacturable au locataire (sauf taxe d\'enlèvement des ordures ménagères).',
    relatedTerms: ['Charges Déductibles', 'TEOM'],
    category: 'fiscal'
  },
  // V
  {
    id: '21',
    term: 'Valeur Locative Cadastrale',
    slug: 'valeur-locative-cadastrale',
    definition: 'Valeur théorique du loyer annuel servant de base au calcul de la taxe foncière et de la CFE. Fixée par l\'administration fiscale. Peut être contestée si manifestement excessive.',
    relatedTerms: ['Taxe Foncière', 'CFE'],
    category: 'fiscal'
  },
  {
    id: '22',
    term: 'Valeur du Terrain',
    slug: 'valeur-terrain',
    definition: 'Part du prix d\'acquisition correspondant au terrain. Non amortissable car le terrain ne se déprécie pas. Généralement estimée entre 15% et 20% du prix total selon la localisation.',
    example: 'Pour un appartement de 200 000 €, on estime souvent la valeur du terrain à 30 000 € (15%), soit 170 000 € amortissables.',
    relatedTerms: ['Amortissement', 'Prix d\'Acquisition'],
    category: 'comptable'
  }
];
