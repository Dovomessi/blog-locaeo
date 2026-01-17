'use client';

import { use } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { articles } from '@/data/articles';
import { categories } from '@/data/categories';

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const category = categories.find(c => c.slug === slug);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📁</div>
          <h1 className="text-2xl font-bold text-white mb-2">Catégorie non trouvée</h1>
          <Link href="/blog"><Button>← Retour au blog</Button></Link>
        </div>
      </div>
    );
  }

  const categoryArticles = articles.filter(a => a.category === category.id);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/blog" className="text-slate-400 hover:text-white mb-8 inline-block">← Retour au blog</Link>
        
        <div className="text-center mb-12">
          <div className="text-5xl mb-4">{category.icon}</div>
          <Badge variant="success" className="mb-4">Catégorie</Badge>
          <h1 className="text-4xl font-bold text-white mb-4">{category.name}</h1>
          <p className="text-slate-400 text-lg">{category.description}</p>
          <p className="text-emerald-400 mt-4">{categoryArticles.length} article{categoryArticles.length > 1 ? 's' : ''}</p>
        </div>

        {categoryArticles.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-white mb-2">Aucun article</h3>
            <p className="text-slate-400">Revenez bientôt !</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
