'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Calendar,
  ArrowLeft,
  ArrowRight,
  Share2,
  BookOpen,
  Bookmark,
  ChevronRight,
  Copy,
  Check,
  Linkedin,
  Twitter,
  Facebook,
  Calculator,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge, CategoryBadge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { Section, Container } from '@/components/ui/Layout';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/ui/Animations';
import { articles, getArticleBySlug, getRelatedArticles, categories } from '@/data/articles';
import { formatDate, slugify } from '@/lib/utils';

interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const article = getArticleBySlug(slug);
  const relatedArticles = article ? getRelatedArticles(article) : [];
  
  const [activeSection, setActiveSection] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // Generate table of contents from content
  const tableOfContents: TableOfContentsItem[] = article
    ? article.content
        .split('\n')
        .filter((line) => line.startsWith('## ') || line.startsWith('### '))
        .map((line) => {
          const level = line.startsWith('### ') ? 3 : 2;
          const title = line.replace(/^#{2,3}\s+/, '');
          return { id: slugify(title), title, level };
        })
    : [];

  // Track scroll progress and active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((scrollTop / docHeight) * 100);

      // Find active section
      const sections = tableOfContents.map((item) => document.getElementById(item.id));
      const currentSection = sections.reverse().find((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          return rect.top <= 150;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tableOfContents]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!article) {
    return (
      <Section variant="light" padding="xl">
        <Container size="md">
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-midnight mb-4">Article non trouvé</h1>
            <p className="text-midnight-600 mb-8">L'article que vous recherchez n'existe pas.</p>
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

  // Convert markdown content to HTML-like structure
  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('## ')) {
        const title = line.replace('## ', '');
        return (
          <h2
            key={index}
            id={slugify(title)}
            className="text-2xl md:text-3xl font-bold text-midnight mt-12 mb-6 scroll-mt-24"
          >
            {title}
          </h2>
        );
      }
      if (line.startsWith('### ')) {
        const title = line.replace('### ', '');
        return (
          <h3
            key={index}
            id={slugify(title)}
            className="text-xl md:text-2xl font-semibold text-midnight-800 mt-8 mb-4 scroll-mt-24"
          >
            {title}
          </h3>
        );
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <p key={index} className="font-semibold text-midnight my-4">
            {line.replace(/\*\*/g, '')}
          </p>
        );
      }
      if (line.startsWith('- ')) {
        return (
          <li key={index} className="ml-6 text-midnight-700 my-1 list-disc">
            {line.replace('- ', '')}
          </li>
        );
      }
      if (line.startsWith('| ')) {
        // Skip table rows for now - can be enhanced
        return null;
      }
      if (line.trim() === '') {
        return <div key={index} className="h-4" />;
      }
      return (
        <p key={index} className="text-midnight-700 leading-relaxed my-4">
          {line}
        </p>
      );
    });
  };

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-gray-200">
        <motion.div
          className="h-full bg-gold-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-hero pt-12 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
        </div>

        <Container className="relative">
          {/* Breadcrumb */}
          <FadeIn>
            <nav className="flex items-center gap-2 text-white/60 text-sm mb-8">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/blog" className="hover:text-white">Blog</Link>
              <ChevronRight className="w-4 h-4" />
              <Link 
                href={`/blog/categorie/${article.category}`} 
                className="hover:text-white"
              >
                {categories.find(c => c.slug === article.category)?.name}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white truncate max-w-[200px]">{article.title}</span>
            </nav>
          </FadeIn>

          <div className="max-w-4xl">
            <FadeIn delay={0.1}>
              <CategoryBadge category={article.category} size="lg" className="mb-6" />
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-tight">
                {article.title}
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-xl text-white/80 mb-8">
                {article.excerpt}
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap items-center gap-6 text-white/70">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-gold-400" />
                  </div>
                  <span>{article.author.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{formatDate(article.publishedAt)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{article.readingTime} min de lecture</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <Section variant="light" padding="xl">
        <Container>
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Table of Contents - Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24">
                <FadeIn>
                  <div className="bg-white rounded-2xl p-6 shadow-card mb-8">
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="w-5 h-5 text-gold-500" />
                      <h3 className="font-bold text-midnight">Sommaire</h3>
                    </div>
                    <nav className="space-y-1">
                      {tableOfContents.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`block py-2 text-sm transition-all border-l-2 ${
                            item.level === 3 ? 'pl-6' : 'pl-4'
                          } ${
                            activeSection === item.id
                              ? 'border-gold-500 text-gold-600 font-medium bg-gold-50'
                              : 'border-transparent text-midnight-600 hover:text-gold-600 hover:border-gold-300'
                          }`}
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </div>
                </FadeIn>

                {/* Share */}
                <FadeIn delay={0.1}>
                  <div className="bg-white rounded-2xl p-6 shadow-card">
                    <h3 className="font-bold text-midnight mb-4">Partager</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={handleCopyLink}
                        className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-midnight-100 text-midnight hover:bg-midnight-200 transition-colors"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Copié !' : 'Lien'}
                      </button>
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#0077b5] text-white hover:opacity-90 transition-opacity"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a
                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(article.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-[#1da1f2] text-white hover:opacity-90 transition-opacity"
                      >
                        <Twitter className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </aside>

            {/* Article Content */}
            <article className="lg:col-span-6" ref={contentRef}>
              {/* Featured Image */}
              <FadeIn>
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10 shadow-lg">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeIn>

              {/* Content */}
              <FadeIn delay={0.1}>
                <div className="prose prose-lg max-w-none">
                  {renderContent(article.content)}
                </div>
              </FadeIn>

              {/* Tags */}
              <FadeIn delay={0.2}>
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" size="md">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Author Box */}
              <FadeIn delay={0.3}>
                <div className="mt-8 p-6 bg-white rounded-2xl shadow-card">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-midnight">{article.author.name}</h4>
                      <p className="text-midnight-600 text-sm">
                        Expert en fiscalité immobilière et investissement LMNP
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Mobile Share */}
              <div className="lg:hidden mt-8">
                <div className="flex gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-midnight-100 text-midnight"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copié !' : 'Copier le lien'}
                  </button>
                  <button className="p-3 rounded-lg bg-[#0077b5] text-white">
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-lg bg-[#1da1f2] text-white">
                    <Twitter className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </article>

            {/* Right Sidebar */}
            <aside className="lg:col-span-3">
              <div className="sticky top-24 space-y-8">
                {/* Simulator CTA */}
                <FadeIn>
                  <Link href="/simulateur-lmnp">
                    <div className="bg-gradient-to-br from-midnight to-midnight-800 rounded-2xl p-6 text-white hover:shadow-glow transition-shadow cursor-pointer group">
                      <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center mb-4">
                        <Calculator className="w-6 h-6 text-gold-400" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">
                        Simulateur LMNP
                      </h3>
                      <p className="text-white/70 text-sm mb-4">
                        Comparez les 4 régimes fiscaux et trouvez le plus avantageux.
                      </p>
                      <span className="inline-flex items-center gap-2 text-gold-400 font-medium text-sm">
                        Lancer le simulateur
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </FadeIn>

                {/* Related Articles */}
                {relatedArticles.length > 0 && (
                  <FadeIn delay={0.1}>
                    <div className="bg-white rounded-2xl p-6 shadow-card">
                      <h3 className="font-bold text-midnight mb-4">Articles similaires</h3>
                      <div className="space-y-4">
                        {relatedArticles.map((relatedArticle) => (
                          <Link
                            key={relatedArticle.slug}
                            href={`/blog/${relatedArticle.slug}`}
                            className="block group"
                          >
                            <div className="flex gap-3">
                              <div className="w-20 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                <img
                                  src={relatedArticle.image}
                                  alt={relatedArticle.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <h4 className="font-medium text-midnight text-sm group-hover:text-gold-600 transition-colors line-clamp-2">
                                  {relatedArticle.title}
                                </h4>
                                <span className="text-xs text-midnight-500">
                                  {relatedArticle.readingTime} min
                                </span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                )}

                {/* Newsletter */}
                <FadeIn delay={0.2}>
                  <div className="bg-gold-50 border border-gold-200 rounded-2xl p-6">
                    <h3 className="font-bold text-midnight mb-2">
                      📬 Newsletter LMNP
                    </h3>
                    <p className="text-midnight-600 text-sm mb-4">
                      Recevez nos conseils et actualités chaque semaine.
                    </p>
                    <form className="space-y-3">
                      <input
                        type="email"
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3 rounded-lg border border-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                      <Button variant="gold" fullWidth size="sm">
                        S'inscrire
                      </Button>
                    </form>
                  </div>
                </FadeIn>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* More Articles */}
      <Section variant="default" padding="lg">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-midnight">Continuer la lecture</h2>
            <Link href="/blog">
              <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Tous les articles
              </Button>
            </Link>
          </div>

          <StaggerChildren className="grid md:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article) => (
              <StaggerItem key={article.slug}>
                <Link href={`/blog/${article.slug}`}>
                  <Card variant="elevated" className="h-full group">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        <CategoryBadge category={article.category} size="sm" />
                      </div>
                    </div>
                    <CardContent>
                      <h3 className="font-bold text-midnight mb-2 group-hover:text-gold-600 transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-midnight-500">
                        <span>{formatDate(article.publishedAt)}</span>
                        <span>·</span>
                        <span>{article.readingTime} min</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </Section>
    </>
  );
}
