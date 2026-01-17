export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    avatar: string;
  };
  image: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  featured?: boolean;
  tags: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  {
    slug: 'fiscalite-lmnp',
    name: 'Fiscalité LMNP',
    description: 'Tout comprendre sur la fiscalité du Loueur Meublé Non Professionnel',
    icon: '📊',
    count: 12,
  },
  {
    slug: 'amortissements',
    name: 'Amortissements',
    description: 'Guide complet sur le calcul et la gestion des amortissements LMNP',
    icon: '📉',
    count: 8,
  },
  {
    slug: 'statut-lmnp',
    name: 'Statut LMNP',
    description: 'Conditions, avantages et démarches pour obtenir le statut LMNP',
    icon: '📋',
    count: 10,
  },
  {
    slug: 'plus-value',
    name: 'Plus-Value',
    description: 'Comprendre et optimiser la fiscalité de la plus-value immobilière',
    icon: '💰',
    count: 6,
  },
  {
    slug: 'actualites',
    name: 'Actualités',
    description: 'Les dernières nouvelles et réformes concernant le LMNP',
    icon: '📰',
    count: 15,
  },
  {
    slug: 'guides-pratiques',
    name: 'Guides',
    description: 'Guides étape par étape pour les investisseurs LMNP',
    icon: '📚',
    count: 9,
  },
];

export const articles: Article[] = [
  {
    slug: 'guide-complet-fiscalite-lmnp-2026',
    title: 'LMNP 2026 : Le Guide Complet de la Fiscalité',
    excerpt: 'Découvrez tout ce que vous devez savoir sur la fiscalité LMNP en 2026 : régimes d\'imposition, abattements, charges déductibles et stratégies d\'optimisation.',
    content: `
## Introduction

Le statut de Loueur Meublé Non Professionnel (LMNP) reste l'un des dispositifs fiscaux les plus avantageux pour investir dans l'immobilier locatif en 2026. Ce guide complet vous présente tous les aspects de la fiscalité LMNP.

## Les deux régimes fiscaux du LMNP

### Le régime Micro-BIC

Le régime Micro-BIC s'applique automatiquement si vos revenus locatifs sont inférieurs à 77 700 € par an. Vous bénéficiez d'un abattement forfaitaire de 50% sur vos recettes.

**Avantages :**
- Simplicité administrative
- Pas de comptabilité complexe
- Abattement automatique

**Inconvénients :**
- Pas de déduction des charges réelles
- Pas d'amortissement du bien

### Le régime Réel Simplifié

Le régime Réel vous permet de déduire l'ensemble de vos charges et d'amortir votre bien immobilier.

**Charges déductibles :**
- Intérêts d'emprunt
- Taxe foncière
- Charges de copropriété
- Travaux d'entretien
- Frais de gestion

## L'amortissement : l'atout majeur du régime réel

L'amortissement permet de déduire chaque année une partie de la valeur du bien :
- Immobilier : 30 ans (3,33% par an)
- Mobilier : 7 ans (14,28% par an)

## Réforme 2025 : Ce qui change

La réforme de 2025 introduit la réintégration des amortissements dans le calcul de la plus-value. Cette mesure impacte la stratégie de sortie des investisseurs LMNP.

## Conclusion

Le LMNP reste un dispositif attractif en 2026, mais nécessite une analyse approfondie pour choisir le régime le plus adapté à votre situation.
    `,
    category: 'fiscalite-lmnp',
    author: {
      name: 'Expert Locaeo',
      avatar: '/avatars/expert.jpg',
    },
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=60',
    publishedAt: '2026-01-15',
    updatedAt: '2026-01-15',
    readingTime: 12,
    featured: true,
    tags: ['fiscalité', 'LMNP', 'guide', '2026'],
  },
  {
    slug: 'micro-bic-vs-regime-reel-comment-choisir',
    title: 'Micro-BIC vs Régime Réel : Comment Choisir ?',
    excerpt: 'Comparatif détaillé des deux régimes fiscaux LMNP. Découvrez les critères de choix et simulez l\'option la plus avantageuse pour votre situation.',
    content: `
## Introduction

Le choix entre Micro-BIC et Régime Réel est une décision cruciale pour tout investisseur LMNP. Ce guide vous aide à faire le bon choix.

## Le régime Micro-BIC en détail

### Conditions d'éligibilité
- Revenus locatifs < 77 700 €/an
- Application automatique sauf option contraire

### Fonctionnement
Abattement forfaitaire de 50% sur les recettes. Vous êtes imposé sur 50% de vos loyers.

## Le régime Réel en détail

### Quand l'opter ?
Dès lors que vos charges réelles dépassent 50% de vos recettes.

### Les charges déductibles
- Intérêts d'emprunt
- Assurances
- Travaux
- Amortissements

## Tableau comparatif

| Critère | Micro-BIC | Réel |
|---------|-----------|------|
| Simplicité | ⭐⭐⭐ | ⭐ |
| Optimisation fiscale | ⭐ | ⭐⭐⭐ |
| Charges déductibles | Non | Oui |
| Amortissement | Non | Oui |

## Conclusion

Utilisez notre simulateur pour déterminer le régime optimal selon votre situation.
    `,
    category: 'fiscalite-lmnp',
    author: {
      name: 'Expert Locaeo',
      avatar: '/avatars/expert.jpg',
    },
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
    publishedAt: '2026-01-10',
    updatedAt: '2026-01-10',
    readingTime: 8,
    featured: false,
    tags: ['micro-bic', 'régime réel', 'comparatif'],
  },
  {
    slug: 'declaration-lmnp-5-erreurs-eviter',
    title: 'Déclaration LMNP : Les 5 Erreurs à Éviter',
    excerpt: 'Découvrez les erreurs les plus fréquentes lors de la déclaration LMNP et comment les éviter pour optimiser votre fiscalité.',
    content: `
## Introduction

La déclaration LMNP peut sembler complexe. Voici les 5 erreurs les plus courantes et comment les éviter.

## Erreur n°1 : Mauvais choix du régime fiscal

Beaucoup d'investisseurs restent au Micro-BIC par défaut alors que le Réel serait plus avantageux.

**Solution :** Simulez les deux régimes chaque année.

## Erreur n°2 : Oublier de déduire certaines charges

Charges souvent oubliées :
- Frais de déplacement
- Frais de comptabilité
- Cotisations CFE

## Erreur n°3 : Mal calculer les amortissements

L'amortissement doit être calculé selon des durées précises :
- Gros œuvre : 50 ans
- Installations techniques : 20 ans
- Agencements : 15 ans

## Erreur n°4 : Ne pas conserver les justificatifs

Gardez tous vos documents pendant 6 ans minimum.

## Erreur n°5 : Déclarer au mauvais moment

Attention aux dates limites de déclaration et d'option pour le régime réel.

## Conclusion

Évitez ces erreurs pour optimiser votre déclaration LMNP.
    `,
    category: 'guides-pratiques',
    author: {
      name: 'Expert Locaeo',
      avatar: '/avatars/expert.jpg',
    },
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop&q=60',
    publishedAt: '2026-01-08',
    updatedAt: '2026-01-08',
    readingTime: 6,
    featured: false,
    tags: ['déclaration', 'erreurs', 'conseils'],
  },
  {
    slug: 'calculer-amortissement-bien-lmnp',
    title: 'Comment Calculer l\'Amortissement de Votre Bien LMNP',
    excerpt: 'Guide pratique pour comprendre et calculer l\'amortissement de votre investissement LMNP : immobilier, mobilier, travaux.',
    content: `
## Introduction

L'amortissement est l'un des principaux avantages du régime réel LMNP. Apprenez à le calculer correctement.

## Qu'est-ce que l'amortissement ?

L'amortissement comptable permet de déduire chaque année une partie de la valeur d'un bien.

## Les différents types d'amortissement

### Amortissement de l'immobilier

Durée standard : 25-30 ans
- Gros œuvre : 50 ans (2%)
- Façade, étanchéité : 20 ans (5%)
- Installations générales : 15 ans (6,67%)

### Amortissement du mobilier

Durée : 5-10 ans selon le type
- Électroménager : 5 ans (20%)
- Mobilier : 7-10 ans (10-14%)

## Exemple de calcul

Pour un bien à 200 000 € :
- Valeur du terrain (non amortissable) : 30 000 €
- Valeur immobilier : 170 000 €
- Amortissement annuel : 170 000 / 30 = 5 667 €

## Règles importantes

1. Le terrain n'est jamais amortissable
2. L'amortissement ne peut pas créer de déficit
3. Les amortissements non déduits sont reportables

## Conclusion

Maîtriser le calcul des amortissements est essentiel pour optimiser votre LMNP.
    `,
    category: 'amortissements',
    author: {
      name: 'Expert Locaeo',
      avatar: '/avatars/expert.jpg',
    },
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&auto=format&fit=crop&q=60',
    publishedAt: '2026-01-05',
    updatedAt: '2026-01-05',
    readingTime: 10,
    featured: false,
    tags: ['amortissement', 'calcul', 'guide'],
  },
  {
    slug: 'reforme-2025-reintegration-amortissements',
    title: 'Réforme 2025 : Réintégration des Amortissements Expliquée',
    excerpt: 'Tout comprendre sur la réforme 2025 et l\'impact de la réintégration des amortissements sur la plus-value LMNP.',
    content: `
## Introduction

La réforme fiscale 2025 modifie en profondeur le traitement des amortissements lors de la revente d'un bien LMNP.

## Ce qui change

Avant 2025, les amortissements déduits n'impactaient pas le calcul de la plus-value. Désormais, ils sont réintégrés.

## Impact sur la plus-value

### Exemple concret

Achat : 200 000 €
Amortissements déduits : 50 000 €
Prix de vente : 250 000 €

**Avant réforme :**
Plus-value : 250 000 - 200 000 = 50 000 €

**Après réforme :**
Plus-value : 250 000 - (200 000 - 50 000) = 100 000 €

## Les cas d'exonération

Certains cas permettent d'éviter la réintégration :
- Détention > 22 ans (IR)
- Détention > 30 ans (PS)

## Stratégies d'adaptation

1. Réévaluer la durée de détention optimale
2. Comparer régime réel vs micro-BIC
3. Anticiper la sortie

## Conclusion

Cette réforme nécessite une révision des stratégies d'investissement LMNP.
    `,
    category: 'actualites',
    author: {
      name: 'Expert Locaeo',
      avatar: '/avatars/expert.jpg',
    },
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=60',
    publishedAt: '2026-01-03',
    updatedAt: '2026-01-03',
    readingTime: 7,
    featured: false,
    tags: ['réforme', '2025', 'amortissements', 'plus-value'],
  },
  {
    slug: 'lmp-vs-lmnp-differences-2026',
    title: 'LMP vs LMNP : Quelles Différences en 2026 ?',
    excerpt: 'Comparaison détaillée entre le statut de Loueur Meublé Professionnel (LMP) et Non Professionnel (LMNP) : conditions, avantages et inconvénients.',
    content: `
## Introduction

Comprendre la différence entre LMP et LMNP est essentiel pour choisir le statut adapté à votre situation.

## Conditions du statut LMP

Pour être LMP, vous devez remplir DEUX conditions :
1. Recettes locatives > 23 000 €/an
2. Recettes locatives > revenus d'activité du foyer

## Comparaison des régimes

### Avantages du LMNP
- Plus-values des particuliers
- Pas de cotisations sociales sur revenus locatifs
- Simplicité administrative

### Avantages du LMP
- Déficits imputables sur le revenu global
- Exonération plus-value professionnelle possible
- Charges sociales = droits retraite

## Tableau comparatif

| Critère | LMNP | LMP |
|---------|------|-----|
| Cotisations sociales | Non | Oui |
| Déficit imputable | BIC uniquement | Revenu global |
| Plus-value | Particuliers | Professionnelle |

## Conclusion

Le choix dépend de votre situation personnelle et de vos objectifs patrimoniaux.
    `,
    category: 'statut-lmnp',
    author: {
      name: 'Expert Locaeo',
      avatar: '/avatars/expert.jpg',
    },
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=60',
    publishedAt: '2025-12-28',
    updatedAt: '2025-12-28',
    readingTime: 9,
    featured: false,
    tags: ['LMP', 'LMNP', 'comparatif', 'statut'],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles.filter((article) => article.category === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((article) => article.featured);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return articles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, limit);
}
