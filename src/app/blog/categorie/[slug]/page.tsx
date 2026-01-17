'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Clock, 
  ArrowRight,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge, CategoryBadge } from '@/components/ui/Badge';
import { Section, Container } from '@/components/ui/Layout';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/ui/Animations';
import { getArticlesByCategory, getCategoryBySlug, categories, Article } from '@/data/articles';
import { formatDate } from '@/lib/utils';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const category = getCategoryBySlug(slug);
  const categoryArticles = getArticlesByCategory(slug);

  if (!category) {
    return (
      <Section variant="light" padding="xl">
        <Container size="md">
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-midnight mb-4">Catégorie non trouvée</h1>
            <p className="text-midnight-600 mb-8">La catégorie que vous recherchez n'existe pas.</p>
            <Link href="/blog">
              <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Retour au blog
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        </div>

        <Container className="relative">
          <FadeIn>
            <nav className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/blog" className="hover:text-white">Blog</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">{category.name}</span>
            </nav>
          </FadeIn>

          <div className="max-w-3xl">
            <FadeIn delay={0.1}>
              <div className="text-6xl mb-6">{category.icon}</div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                {category.name}
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-xl text-white/80 mb-6">
                {category.description}
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <Badge variant="gold" size="lg">
                {categoryArticles.length} article{categoryArticles.length > 1 ? 's' : ''}
              </Badge>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Articles List */}
      <Section variant="light" padding="xl">
        <Container>
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Main Column */}
            <div className="lg:col-span-8">
              {categoryArticles.length > 0 ? (
                <StaggerChildren className="space-y-8">
                  {categoryArticles.map((article, index) => (
                    <StaggerItem key={article.slug}>
                      <ArticleCard article={article} />
                    </StaggerItem>
                  ))}
                </StaggerChildren>
              ) : (
                <div className="text-center py-16">
                  <p className="text-midnight-600">
                    Aucun article dans cette catégorie pour le moment.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-8">
                {/* Other Categories */}
                <FadeIn>
                  <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h3 className="font-bold text-midnight mb-6">Autres catégories</h3>
                    <div className="space-y-2">
                      {categories
                        .filter((c) => c.slug !== slug)
                        .map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/blog/categorie/${cat.slug}`}
                            className="flex items-center justify-between p-3 rounded-lg hover:bg-midnight-50 transition-colors group"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{cat.icon}</span>
                              <span className="font-medium text-midnight group-hover:text-gold-600 transition-colors">
                                {cat.name}
                              </span>
                            </div>
                            <Badge variant="secondary" size="sm">
                              {cat.count}
                            </Badge>
                          </Link>
                        ))}
                    </div>
                  </div>
                </FadeIn>

                {/* Simulator CTA */}
                <FadeIn delay={0.1}>
                  <Link href="/simulateur-lmnp">
                    <div className="bg-gradient-to-br from-midnight to-midnight-800 rounded-2xl p-6 text-white hover:shadow-glow transition-shadow cursor-pointer group">
                      <h3 className="font-bold text-lg mb-2">
                        💡 Simulateur LMNP
                      </h3>
                      <p className="text-white/70 text-sm mb-4">
                        Comparez les régimes fiscaux et optimisez votre investissement.
                      </p>
                      <span className="inline-flex items-center gap-2 text-gold-400 font-medium text-sm">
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

function ArticleCard({ article }: { article: Article }) {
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
