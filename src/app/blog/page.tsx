'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Clock, 
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Star,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge, CategoryBadge } from '@/components/ui/Badge';
import { Section, Container, Grid } from '@/components/ui/Layout';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/ui/Animations';
import { articles, categories, Article } from '@/data/articles';
import { formatDate } from '@/lib/utils';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');

  // Filter and sort articles
  const filteredArticles = useMemo(() => {
    let result = [...articles];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.excerpt.toLowerCase().includes(query) ||
          article.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter((article) => article.category === selectedCategory);
    }

    // Sort
    if (sortBy === 'recent') {
      result.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  const featuredArticle = articles.find((a) => a.featured);
  const popularArticles = articles.slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        </div>

        <Container className="relative">
          <div className="max-w-3xl">
            <FadeIn>
              <nav className="flex items-center gap-2 text-white/60 text-sm mb-6">
                <Link href="/" className="hover:text-white">Accueil</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-white">Blog</span>
              </nav>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Tous nos articles
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-xl text-white/80 mb-8">
                Découvrez nos guides pratiques, analyses et actualités sur la fiscalité LMNP 
                pour optimiser votre investissement locatif.
              </p>
            </FadeIn>

            {/* Search Bar */}
            <FadeIn delay={0.3}>
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-midnight-400" />
                <input
                  type="text"
                  placeholder="Rechercher un article..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-0 bg-white shadow-lg text-midnight placeholder:text-midnight-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
                  >
                    <X className="w-4 h-4 text-midnight-400" />
                  </button>
                )}
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <Section variant="light" padding="xl">
        <Container>
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-8">
              {/* Filters Bar */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-midnight-500" />
                  <span className="font-medium text-midnight">Filtrer :</span>
                </div>
                
                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      !selectedCategory
                        ? 'bg-midnight text-white'
                        : 'bg-white text-midnight-600 hover:bg-midnight-100 border border-gray-200'
                    }`}
                  >
                    Tous
                  </button>
                  {categories.slice(0, 4).map((category) => (
                    <button
                      key={category.slug}
                      onClick={() => setSelectedCategory(
                        selectedCategory === category.slug ? null : category.slug
                      )}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedCategory === category.slug
                          ? 'bg-gold-500 text-white'
                          : 'bg-white text-midnight-600 hover:bg-gold-50 border border-gray-200'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Results Count */}
              <div className="mb-8">
                <p className="text-midnight-600">
                  <span className="font-semibold text-midnight">{filteredArticles.length}</span> article{filteredArticles.length > 1 ? 's' : ''} trouvé{filteredArticles.length > 1 ? 's' : ''}
                  {selectedCategory && (
                    <span> dans <span className="font-semibold text-gold-600">{categories.find(c => c.slug === selectedCategory)?.name}</span></span>
                  )}
                </p>
              </div>

              {/* Articles Grid */}
              {filteredArticles.length > 0 ? (
                <StaggerChildren className="space-y-8">
                  {filteredArticles.map((article, index) => (
                    <StaggerItem key={article.slug}>
                      <ArticleCard article={article} variant={index === 0 ? 'featured' : 'default'} />
                    </StaggerItem>
                  ))}
                </StaggerChildren>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-midnight-100 flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-midnight-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-midnight mb-2">
                    Aucun article trouvé
                  </h3>
                  <p className="text-midnight-600 mb-6">
                    Essayez de modifier vos critères de recherche
                  </p>
                  <Button variant="outline" onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}>
                    Réinitialiser les filtres
                  </Button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-8">
                {/* Popular Articles */}
                <FadeIn>
                  <div className="bg-white rounded-2xl p-6 shadow-card">
                    <div className="flex items-center gap-2 mb-6">
                      <TrendingUp className="w-5 h-5 text-gold-500" />
                      <h3 className="font-bold text-midnight">Articles populaires</h3>
                    </div>
                    <div className="space-y-4">
                      {popularArticles.map((article, index) => (
                        <Link
                          key={article.slug}
                          href={`/blog/${article.slug}`}
                          className="flex gap-4 group"
                        >
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-midnight-100 flex items-center justify-center text-sm font-bold text-midnight-600">
                            {index + 1}
                          </span>
                          <div>
                            <h4 className="font-medium text-midnight group-hover:text-gold-600 transition-colors line-clamp-2">
                              {article.title}
                            </h4>
                            <span className="text-sm text-midnight-500">
                              {article.readingTime} min de lecture
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Categories */}
                <FadeIn delay={0.1}>
                  <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h3 className="font-bold text-midnight mb-6">Catégories</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/blog/categorie/${category.slug}`}
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-midnight-50 transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{category.icon}</span>
                            <span className="font-medium text-midnight group-hover:text-gold-600 transition-colors">
                              {category.name}
                            </span>
                          </div>
                          <Badge variant="secondary" size="sm">
                            {category.count}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Newsletter CTA */}
                <FadeIn delay={0.2}>
                  <div className="bg-gradient-to-br from-midnight to-midnight-800 rounded-2xl p-6 text-white">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center mb-4">
                      <Star className="w-6 h-6 text-gold-400" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">
                      Restez informé
                    </h3>
                    <p className="text-white/70 text-sm mb-4">
                      Recevez nos derniers articles et actualités LMNP directement dans votre boîte mail.
                    </p>
                    <form className="space-y-3">
                      <input
                        type="email"
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                      <Button variant="gold" fullWidth>
                        S'inscrire
                      </Button>
                    </form>
                  </div>
                </FadeIn>

                {/* Simulator CTA */}
                <FadeIn delay={0.3}>
                  <Link href="/simulateur-lmnp">
                    <div className="bg-gold-50 border border-gold-200 rounded-2xl p-6 hover:shadow-glow transition-shadow group cursor-pointer">
                      <h3 className="font-bold text-midnight mb-2 group-hover:text-gold-700 transition-colors">
                        💡 Simulateur LMNP
                      </h3>
                      <p className="text-midnight-600 text-sm mb-4">
                        Comparez les régimes fiscaux et optimisez votre investissement.
                      </p>
                      <span className="inline-flex items-center gap-2 text-gold-600 font-medium text-sm">
                        Lancer le simulateur
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}

// Article Card Component
function ArticleCard({ article, variant = 'default' }: { article: Article; variant?: 'featured' | 'default' }) {
  if (variant === 'featured') {
    return (
      <Link href={`/blog/${article.slug}`}>
        <Card variant="elevated" className="overflow-hidden group">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <CategoryBadge category={article.category} />
              </div>
            </div>
            <CardContent className="flex flex-col justify-center p-8">
              <div className="flex items-center gap-4 mb-3 text-sm text-midnight-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.readingTime} min
                </span>
                <span>{formatDate(article.publishedAt)}</span>
              </div>
              <h2 className="text-2xl font-bold text-midnight mb-3 group-hover:text-gold-600 transition-colors">
                {article.title}
              </h2>
              <p className="text-midnight-600 mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-gold-600 font-medium">
                Lire l'article
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </CardContent>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${article.slug}`}>
      <Card variant="elevated" className="overflow-hidden group">
        <div className="grid md:grid-cols-3 gap-0">
          <div className="relative aspect-[16/10] md:aspect-auto overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <CardContent className="md:col-span-2 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <CategoryBadge category={article.category} size="sm" />
              <span className="text-sm text-midnight-500">{formatDate(article.publishedAt)}</span>
            </div>
            <h3 className="text-xl font-bold text-midnight mb-2 group-hover:text-gold-600 transition-colors">
              {article.title}
            </h3>
            <p className="text-midnight-600 text-sm mb-3 line-clamp-2">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-midnight-500">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.readingTime} min
              </span>
              <span className="inline-flex items-center gap-1 text-gold-600 font-medium">
                Lire
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
}
