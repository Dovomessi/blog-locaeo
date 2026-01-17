export interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
  example?: string;
  relatedTerms?: string[];
  category: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  // A
  {
    slug: 'amortissement',
    term: 'Amortissement',
    definition: 'Mécanisme comptable permettant de déduire chaque année une partie de la valeur d\'un bien (immobilier ou mobilier) de ses revenus imposables. En LMNP au régime réel, l\'amortissement est un avantage fiscal majeur.',
    example: 'Un appartement de 200 000 € (hors terrain) amorti sur 30 ans permet de déduire environ 6 667 € par an de vos revenus locatifs.',
    relatedTerms: ['regime-reel', 'duree-amortissement', 'base-amortissable'],
    category: 'Fiscalité',
  },
  {
    slug: 'abattement-forfaitaire',
    term: 'Abattement forfaitaire',
    definition: 'Réduction automatique appliquée sur les revenus bruts avant calcul de l\'impôt. En Micro-BIC, l\'abattement est de 50% ; en Micro-Foncier, il est de 30%.',
    example: 'Avec 10 000 € de loyers en Micro-BIC, vous êtes imposé sur 5 000 € (après abattement de 50%).',
    relatedTerms: ['micro-bic', 'micro-foncier'],
    category: 'Fiscalité',
  },
  // B
  {
    slug: 'bic',
    term: 'BIC (Bénéfices Industriels et Commerciaux)',
    definition: 'Catégorie fiscale dans laquelle sont imposés les revenus de la location meublée. Les BIC permettent de bénéficier du régime Micro-BIC ou du régime Réel Simplifié.',
    example: 'Vos loyers LMNP sont déclarés dans la catégorie BIC, contrairement à la location nue qui relève des revenus fonciers.',
    relatedTerms: ['micro-bic', 'regime-reel', 'lmnp'],
    category: 'Fiscalité',
  },
  {
    slug: 'base-amortissable',
    term: 'Base amortissable',
    definition: 'Valeur du bien sur laquelle est calculé l\'amortissement. Elle exclut la valeur du terrain (non amortissable) et inclut le prix d\'acquisition, les frais de notaire et les travaux.',
    example: 'Pour un bien à 200 000 € dont 40 000 € de terrain, la base amortissable est de 160 000 €.',
    relatedTerms: ['amortissement', 'terrain', 'frais-notaire'],
    category: 'Comptabilité',
  },
  // C
  {
    slug: 'charges-deductibles',
    term: 'Charges déductibles',
    definition: 'Dépenses que vous pouvez soustraire de vos revenus locatifs pour réduire votre base imposable. En régime réel, cela inclut les intérêts d\'emprunt, la taxe foncière, les charges de copropriété, les travaux, etc.',
    example: 'Taxe foncière (1 000 €) + charges de copropriété (2 000 €) + intérêts d\'emprunt (3 000 €) = 6 000 € de charges déductibles.',
    relatedTerms: ['regime-reel', 'interets-emprunt', 'taxe-fonciere'],
    category: 'Fiscalité',
  },
  {
    slug: 'cfe',
    term: 'CFE (Cotisation Foncière des Entreprises)',
    definition: 'Taxe due par les loueurs en meublé, même non professionnels. Elle est calculée sur la valeur locative du bien et varie selon les communes.',
    example: 'La CFE peut varier de 200 € à plus de 1 500 € selon la commune et la valeur du bien loué.',
    relatedTerms: ['lmnp', 'charges-deductibles'],
    category: 'Fiscalité',
  },
  // D
  {
    slug: 'deficit-bic',
    term: 'Déficit BIC',
    definition: 'Situation où vos charges déductibles dépassent vos revenus locatifs. En LMNP, ce déficit est imputable uniquement sur les revenus de même nature (BIC non professionnels) pendant 10 ans.',
    example: 'Avec 10 000 € de loyers et 12 000 € de charges, vous avez un déficit BIC de 2 000 € reportable.',
    relatedTerms: ['bic', 'charges-deductibles', 'report-deficit'],
    category: 'Fiscalité',
  },
  {
    slug: 'duree-amortissement',
    term: 'Durée d\'amortissement',
    definition: 'Période sur laquelle est étalée la déduction comptable d\'un bien. En LMNP : 25-30 ans pour l\'immobilier, 5-10 ans pour le mobilier.',
    example: 'Un canapé de 1 000 € amorti sur 7 ans = 143 €/an de déduction.',
    relatedTerms: ['amortissement', 'mobilier', 'composants'],
    category: 'Comptabilité',
  },
  // F
  {
    slug: 'frais-notaire',
    term: 'Frais de notaire',
    definition: 'Frais d\'acquisition comprenant les droits de mutation, émoluments du notaire et frais divers. Ils sont généralement de 7-8% dans l\'ancien et 2-3% dans le neuf.',
    example: 'Pour un bien à 200 000 € dans l\'ancien, comptez environ 16 000 € de frais de notaire.',
    relatedTerms: ['base-amortissable', 'prix-acquisition'],
    category: 'Acquisition',
  },
  // I
  {
    slug: 'interets-emprunt',
    term: 'Intérêts d\'emprunt',
    definition: 'Partie de vos mensualités de crédit correspondant à la rémunération de la banque. En régime réel, ils sont intégralement déductibles de vos revenus locatifs.',
    example: 'Sur une mensualité de 800 €, si 300 € correspondent aux intérêts, vous pouvez déduire 3 600 €/an.',
    relatedTerms: ['charges-deductibles', 'regime-reel'],
    category: 'Financement',
  },
  // L
  {
    slug: 'lmnp',
    term: 'LMNP (Loueur Meublé Non Professionnel)',
    definition: 'Statut fiscal permettant de louer un logement meublé tout en bénéficiant d\'avantages fiscaux. Pour être LMNP, vos recettes locatives doivent être inférieures à 23 000 €/an ET aux autres revenus du foyer.',
    example: 'Si vous percevez 15 000 €/an de loyers meublés et 50 000 € de salaire, vous êtes LMNP.',
    relatedTerms: ['lmp', 'bic', 'location-meublee'],
    category: 'Statut',
  },
  {
    slug: 'lmp',
    term: 'LMP (Loueur Meublé Professionnel)',
    definition: 'Statut fiscal s\'appliquant lorsque les recettes locatives dépassent 23 000 €/an ET les autres revenus du foyer. Le LMP implique des cotisations sociales mais offre d\'autres avantages.',
    example: 'Avec 30 000 €/an de loyers meublés et 25 000 € de salaire, vous basculez automatiquement en LMP.',
    relatedTerms: ['lmnp', 'cotisations-sociales'],
    category: 'Statut',
  },
  {
    slug: 'location-meublee',
    term: 'Location meublée',
    definition: 'Location d\'un logement équipé de mobilier permettant au locataire de vivre immédiatement. Une liste minimale de meubles est définie par décret (lit, table, chaises, plaques de cuisson, etc.).',
    example: 'Le logement doit contenir au minimum : literie avec couette/couverture, rideaux, plaques de cuisson, four/micro-ondes, réfrigérateur, vaisselle, ustensiles de cuisine, table, chaises, luminaires, rangements.',
    relatedTerms: ['lmnp', 'bic'],
    category: 'Définition',
  },
  // M
  {
    slug: 'micro-bic',
    term: 'Micro-BIC',
    definition: 'Régime fiscal simplifié pour les loueurs meublés dont les recettes sont inférieures à 77 700 €/an. Il offre un abattement forfaitaire de 50% sur les revenus.',
    example: 'Avec 12 000 € de loyers, vous déclarez 6 000 € (après abattement) imposés à votre TMI.',
    relatedTerms: ['bic', 'abattement-forfaitaire', 'regime-reel'],
    category: 'Régime fiscal',
  },
  {
    slug: 'micro-foncier',
    term: 'Micro-Foncier',
    definition: 'Régime fiscal simplifié pour la location nue dont les revenus bruts sont inférieurs à 15 000 €/an. Il offre un abattement forfaitaire de 30%.',
    example: 'Avec 10 000 € de loyers nus, vous déclarez 7 000 € (après abattement de 30%).',
    relatedTerms: ['revenus-fonciers', 'abattement-forfaitaire'],
    category: 'Régime fiscal',
  },
  {
    slug: 'mobilier',
    term: 'Mobilier',
    definition: 'Ensemble des meubles et équipements présents dans un logement meublé. En LMNP au régime réel, le mobilier est amorti sur 5 à 10 ans selon sa nature.',
    example: 'Un équipement complet de 15 000 € amorti sur 7 ans = 2 143 €/an de déduction.',
    relatedTerms: ['amortissement', 'duree-amortissement', 'location-meublee'],
    category: 'Acquisition',
  },
  // P
  {
    slug: 'plus-value',
    term: 'Plus-value immobilière',
    definition: 'Gain réalisé lors de la revente d\'un bien immobilier (prix de vente - prix d\'achat). En LMNP, la plus-value est soumise au régime des particuliers avec abattements pour durée de détention.',
    example: 'Bien acheté 200 000 € et revendu 250 000 € = plus-value brute de 50 000 €.',
    relatedTerms: ['abattement-plus-value', 'reintegration-amortissements'],
    category: 'Fiscalité',
  },
  {
    slug: 'prelevements-sociaux',
    term: 'Prélèvements sociaux',
    definition: 'Cotisations sociales prélevées sur les revenus du patrimoine au taux global de 17,2%. Ils s\'ajoutent à l\'impôt sur le revenu.',
    example: 'Sur une base imposable de 5 000 €, les prélèvements sociaux sont de 860 € (5 000 × 17,2%).',
    relatedTerms: ['tmi', 'base-imposable'],
    category: 'Fiscalité',
  },
  // R
  {
    slug: 'regime-reel',
    term: 'Régime Réel Simplifié',
    definition: 'Régime fiscal permettant de déduire toutes les charges réelles et d\'amortir le bien immobilier et le mobilier. Plus complexe mais souvent plus avantageux que le Micro-BIC.',
    example: 'Avec 10 000 € de loyers, 4 000 € de charges et 5 000 € d\'amortissement, votre base imposable est de 1 000 €.',
    relatedTerms: ['charges-deductibles', 'amortissement', 'micro-bic'],
    category: 'Régime fiscal',
  },
  {
    slug: 'reintegration-amortissements',
    term: 'Réintégration des amortissements',
    definition: 'Depuis 2025, les amortissements déduits doivent être réintégrés dans le calcul de la plus-value lors de la revente, augmentant potentiellement l\'impôt sur la plus-value.',
    example: 'Après 10 ans d\'amortissements (50 000 €), ces derniers s\'ajoutent à la plus-value imposable lors de la revente.',
    relatedTerms: ['amortissement', 'plus-value'],
    category: 'Fiscalité',
  },
  {
    slug: 'revenus-fonciers',
    term: 'Revenus fonciers',
    definition: 'Catégorie fiscale dans laquelle sont imposés les revenus de la location nue (non meublée). Ils relèvent soit du Micro-Foncier, soit du régime réel foncier.',
    example: 'Vos loyers de location nue sont déclarés en revenus fonciers, avec un abattement de 30% en Micro-Foncier.',
    relatedTerms: ['micro-foncier', 'location-nue'],
    category: 'Fiscalité',
  },
  {
    slug: 'report-deficit',
    term: 'Report de déficit',
    definition: 'Possibilité de reporter un déficit BIC non utilisé sur les revenus de même nature des années suivantes. La durée de report est de 10 ans en LMNP.',
    example: 'Un déficit de 3 000 € en année N peut réduire vos revenus BIC imposables jusqu\'en année N+10.',
    relatedTerms: ['deficit-bic', 'bic'],
    category: 'Fiscalité',
  },
  // T
  {
    slug: 'taxe-fonciere',
    term: 'Taxe foncière',
    definition: 'Impôt local annuel dû par les propriétaires de biens immobiliers. En régime réel LMNP, elle est intégralement déductible des revenus locatifs.',
    example: 'Une taxe foncière de 1 200 € est déductible à 100% de vos loyers en régime réel.',
    relatedTerms: ['charges-deductibles', 'regime-reel'],
    category: 'Fiscalité',
  },
  {
    slug: 'terrain',
    term: 'Terrain (valeur)',
    definition: 'Part du prix d\'acquisition correspondant au sol sur lequel est construit le bien. Le terrain n\'est jamais amortissable car il ne se déprécie pas dans le temps.',
    example: 'Pour un appartement à 200 000 €, on estime généralement la valeur du terrain entre 15% et 20% (30 000 à 40 000 €).',
    relatedTerms: ['base-amortissable', 'amortissement'],
    category: 'Comptabilité',
  },
  {
    slug: 'tmi',
    term: 'TMI (Tranche Marginale d\'Imposition)',
    definition: 'Taux d\'imposition appliqué à la dernière tranche de vos revenus. En France, les TMI sont : 0%, 11%, 30%, 41% et 45%.',
    example: 'Si vous êtes dans la tranche à 30%, chaque euro supplémentaire de revenu imposable vous coûte 30 centimes d\'impôt.',
    relatedTerms: ['prelevements-sociaux', 'base-imposable'],
    category: 'Fiscalité',
  },
  {
    slug: 'tri',
    term: 'TRI (Taux de Rendement Interne)',
    definition: 'Indicateur financier mesurant la rentabilité d\'un investissement en tenant compte de tous les flux (achat, loyers, charges, impôts, revente). Plus le TRI est élevé, plus l\'investissement est rentable.',
    example: 'Un TRI de 6% signifie que votre investissement vous rapporte l\'équivalent d\'un placement à 6%/an.',
    relatedTerms: ['rendement', 'cash-flow'],
    category: 'Finance',
  },
];

export function getTermBySlug(slug: string): GlossaryTerm | undefined {
  return glossaryTerms.find((term) => term.slug === slug);
}

export function getTermsByLetter(letter: string): GlossaryTerm[] {
  return glossaryTerms.filter((term) => 
    term.term.toLowerCase().startsWith(letter.toLowerCase())
  );
}

export function getTermsByCategory(category: string): GlossaryTerm[] {
  return glossaryTerms.filter((term) => term.category === category);
}

export function getAllLetters(): string[] {
  const letters = new Set(glossaryTerms.map((term) => term.term[0].toUpperCase()));
  return Array.from(letters).sort();
}

export function getAllCategories(): string[] {
  const categories = new Set(glossaryTerms.map((term) => term.category));
  return Array.from(categories).sort();
}
