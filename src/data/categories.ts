import { Category } from '@/lib/types';

export const categories: Category[] = [
  {
    id: 'reforme-fiscale',
    name: 'Réforme Fiscale',
    slug: 'reforme-fiscale',
    description: 'Actualités sur les réformes fiscales LMNP',
    color: '#EF4444',
    icon: '⚖️'
  },
  {
    id: 'regimes-fiscaux',
    name: 'Régimes Fiscaux',
    slug: 'regimes-fiscaux',
    description: 'Comparatif micro-BIC vs régime réel',
    color: '#3B82F6',
    icon: '📊'
  },
  {
    id: 'amortissements',
    name: 'Amortissements',
    slug: 'amortissements',
    description: 'Guide des amortissements LMNP',
    color: '#10B981',
    icon: '📋'
  },
  {
    id: 'investissement',
    name: 'Investissement',
    slug: 'investissement',
    description: 'Stratégies d\'investissement locatif',
    color: '#F59E0B',
    icon: '🏠'
  },
  {
    id: 'declaration-fiscale',
    name: 'Déclaration Fiscale',
    slug: 'declaration-fiscale',
    description: 'Guides de déclaration LMNP',
    color: '#8B5CF6',
    icon: '📝'
  }
];
