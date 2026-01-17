'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import type { Article } from '@/lib/types';
import { categories } from '@/data/categories';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const category = categories.find(c => c.id === article.category);

  if (featured) {
    return (
      <Link href={`/blog/${article.slug}`} className="group block">
        <Card className="overflow-hidden" variant="gradient">
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4">
                <Badge variant="success">✨ À la une</Badge>
              </div>
            </div>
            <div className="p-8 flex flex-col justify-center">
              {category && <Badge variant="info" className="self-start mb-4">{category.icon} {category.name}</Badge>}
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">{article.title}</h2>
              <p className="text-slate-400 mb-6">{article.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span>{article.author.name}</span>
                <span>•</span>
                <span>{formatDate(article.publishedAt)}</span>
                <span>•</span>
                <span>{article.readTime} min</span>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${article.slug}`} className="group block h-full">
      <Card className="h-full flex flex-col">
        <div className="relative aspect-video overflow-hidden">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          {category && (
            <div className="absolute top-4 left-4">
              <Badge variant="info">{category.icon} {category.name}</Badge>
            </div>
          )}
          {article.popular && (
            <div className="absolute top-4 right-4">
              <Badge variant="warning">🔥 Populaire</Badge>
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col flex-1">
          <h3 className="text-lg font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{article.title}</h3>
          <p className="text-slate-400 text-sm mb-4 flex-1">{article.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-slate-500 pt-4 border-t border-slate-700/50">
            <span>{article.author.name}</span>
            <span>•</span>
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
