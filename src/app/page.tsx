'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { articles } from '@/data/articles';
import { categories } from '@/data/categories';

const stats = [
  { value: '4', label: 'Régimes fiscaux comparés' },
  { value: '50+', label: 'Termes dans le glossaire' },
  { value: '2026', label: 'Données fiscales à jour' },
  { value: '100%', label: 'Gratuit & accessible' }
];

export default function Home() {
  const featuredArticle = articles.find(a => a.featured);
  const popularArticles = articles.filter(a => a.popular).slice(0, 3);

  return (
    <div className="relative">
      {/* Hero */}
      <section className="min-h-[85vh] flex items-center py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="success" className="mb-6">✨ Nouveau : Données fiscales 2026</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-white">Maîtrisez la</span><br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">fiscalité LMNP</span>
            </h1>
            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
              Votre guide expert pour optimiser vos investissements en location meublée. 
              Simulateurs, articles et glossaire complet à votre disposition.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/simulateur"><Button size="lg">📊 Simuler ma fiscalité</Button></Link>
              <Link href="/blog"><Button variant="outline" size="lg">📚 Lire les articles</Button></Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-slate-800/50">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="info" className="mb-4">Catégories</Badge>
            <h2 className="text-3xl font-bold text-white">Explorer par thème</h2>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link key={category.id} href={`/categories/${category.slug}`}>
                <Card className="p-4 text-center h-full">
                  <span className="text-3xl mb-2 block">{category.icon}</span>
                  <h3 className="font-semibold text-white">{category.name}</h3>
                  <p className="text-slate-400 text-xs mt-1">{category.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <Badge variant="warning" className="mb-2">À la une</Badge>
                <h2 className="text-3xl font-bold text-white">Article vedette</h2>
              </div>
              <Link href="/blog" className="text-emerald-400 hover:text-emerald-300">Voir tous →</Link>
            </div>
            <ArticleCard article={featuredArticle} featured />
          </div>
        </section>
      )}

      {/* Popular Articles */}
      <section className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="purple" className="mb-4">Populaires</Badge>
            <h2 className="text-3xl font-bold text-white">Articles les plus lus</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {popularArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card variant="gradient" className="p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl mx-auto mb-8 flex items-center justify-center">
              <span className="text-4xl">📊</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Prêt à optimiser votre fiscalité ?</h2>
            <p className="text-slate-400 text-lg mb-8">Comparez les 4 régimes fiscaux LMNP et découvrez celui qui vous convient.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/simulateur"><Button size="lg">⚡ Lancer le simulateur</Button></Link>
              <Link href="/glossaire"><Button variant="outline" size="lg">📖 Consulter le glossaire</Button></Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
