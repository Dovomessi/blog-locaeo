# Blog Locaeo - Fiscalité LMNP

Blog dédié à la fiscalité LMNP avec simulateur fiscal et glossaire complet. Préparation au lancement du logiciel de déclaration LMNP Locaeo.

## 🌐 URLs

- **Production (à venir)**: https://blog-locaeo.fr
- **Développement**: https://3000-id8tahpfu0y4e0buczqxk-dfc00ec5.sandbox.novita.ai/

## ✅ Fonctionnalités implémentées

### Design & UI
- [x] Design premium inspiré de wearecasus.co (gradients, animations, effets)
- [x] Système de composants réutilisables (Button, Card, Badge, Input)
- [x] Animations Framer Motion (fade-in, slide, scale, stagger)
- [x] Responsive design mobile-first
- [x] Palette de couleurs : Midnight (#1a2744) et Gold (#c9a962)

### Blog (structure Qlower)
- [x] Page d'accueil avec hero, articles populaires, CTA simulateur
- [x] Liste d'articles avec filtres et recherche
- [x] Page article avec sommaire latéral sticky
- [x] Pages catégories
- [x] Barre de progression de lecture
- [x] Partage social (LinkedIn, Twitter, copie de lien)
- [x] Articles liés

### Simulateur LMNP
- [x] Formulaire interactif avec validation
- [x] Comparaison 4 régimes fiscaux (Micro-BIC, Réel, Micro-Foncier, Réel Foncier)
- [x] Calcul automatique des amortissements
- [x] Affichage du régime optimal avec économies
- [x] Détails par régime (avantages/inconvénients)
- [x] Modal capture email pour PDF (formulaire prêt)
- [x] FAQ intégrée

### Glossaire LMNP
- [x] Index A-Z navigable
- [x] 25+ termes fiscaux définis
- [x] Filtres par lettre et catégorie
- [x] Recherche full-text
- [x] Termes liés avec liens croisés
- [x] Exemples concrets pour chaque terme

### Page Locaeo Coming Soon
- [x] Landing page de pré-lancement
- [x] Présentation des fonctionnalités
- [x] Formulaire d'inscription early-bird
- [x] Section tarification preview
- [x] Témoignages et FAQ

### SEO & Meta
- [x] Balises meta optimisées
- [x] Open Graph (Facebook, LinkedIn)
- [x] Twitter Cards
- [x] Schema.org ready

## 📂 Structure du projet

```
webapp/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Page d'accueil
│   │   ├── layout.tsx                  # Layout principal
│   │   ├── globals.css                 # Styles globaux
│   │   ├── blog/
│   │   │   ├── page.tsx                # Liste des articles
│   │   │   ├── [slug]/page.tsx         # Page article
│   │   │   └── categorie/[slug]/page.tsx # Page catégorie
│   │   ├── simulateur-lmnp/
│   │   │   └── page.tsx                # Simulateur LMNP
│   │   ├── glossaire/
│   │   │   ├── page.tsx                # Index glossaire
│   │   │   └── [slug]/page.tsx         # Page terme
│   │   └── locaeo/
│   │       └── page.tsx                # Coming soon page
│   ├── components/
│   │   ├── ui/                         # Composants réutilisables
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Animations.tsx
│   │   └── layout/                     # Layout components
│   │       ├── Header.tsx
│   │       └── Footer.tsx
│   ├── data/
│   │   ├── articles.ts                 # Articles de blog
│   │   └── glossary.ts                 # Termes du glossaire
│   └── lib/
│       └── utils.ts                    # Utilitaires
├── tailwind.config.ts                  # Config Tailwind personnalisée
└── package.json
```

## 🛠 Stack technique

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icônes**: Lucide React
- **Charts**: Recharts (pour le simulateur)
- **TypeScript**: Strict mode

## 📊 Données & Modèles

### Article
```typescript
interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: { name: string; avatar: string };
  image: string;
  publishedAt: string;
  readingTime: number;
  featured?: boolean;
  tags: string[];
}
```

### GlossaryTerm
```typescript
interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
  example?: string;
  relatedTerms?: string[];
  category: string;
}
```

## 🚀 Installation & Développement

```bash
# Cloner le projet
git clone <repo-url>
cd webapp

# Installer les dépendances
npm install

# Démarrer en développement
npm run dev

# Build pour production
npm run build
```

## 📝 Prochaines étapes

- [ ] Intégration Sanity CMS pour les articles
- [ ] Intégration service email (Mailchimp/ConvertKit/Brevo)
- [ ] Ajout de plus d'articles de contenu
- [ ] Export PDF du simulateur
- [ ] Déploiement Cloudflare Pages / Vercel
- [ ] Configuration domaine blog-locaeo.fr
- [ ] Analytics (Google Analytics / Plausible)
- [ ] Tests E2E

## 📄 Constantes fiscales 2026

```typescript
const FISCAL_CONSTANTS = {
  ABATTEMENT_MICRO_BIC: 0.50,       // 50%
  ABATTEMENT_MICRO_FONCIER: 0.30,   // 30%
  PRELEVEMENT_SOCIAUX: 0.172,       // 17.2%
  LIMITE_MICRO_BIC: 77700,          // €
  LIMITE_MICRO_FONCIER: 15000,      // €
  DUREE_AMORT_IMMO: 30,             // années
  DUREE_AMORT_MOBILIER: 7,          // années
};
```

## 🔗 Liens utiles

- [Design inspiration: wearecasus.co](https://wearecasus.co/)
- [Structure blog: qlower.com/blog](https://www.qlower.com/blog)

---

Fait avec ❤️ pour les investisseurs LMNP
