'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Calculator,
  Share2,
  Copy,
  Check,
  Lightbulb
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Section, Container } from '@/components/ui/Layout';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/ui/Animations';
import { getTermBySlug, glossaryTerms, GlossaryTerm } from '@/data/glossary';

export default function TermePage() {
  const params = useParams();
  const slug = params.slug as string;
  const term = getTermBySlug(slug);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Get related terms
  const relatedTerms = term?.relatedTerms
    ?.map((relatedSlug) => glossaryTerms.find((t) => t.slug === relatedSlug))
    .filter(Boolean) as GlossaryTerm[] || [];

  // Get terms from same category
  const sameCategoryTerms = glossaryTerms
    .filter((t) => t.category === term?.category && t.slug !== slug)
    .slice(0, 5);

  if (!term) {
    return (
      <Section variant="light" padding="xl">
        <Container size="md">
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-midnight mb-4">Terme non trouvé</h1>
            <p className="text-midnight-600 mb-8">Le terme que vous recherchez n'existe pas dans notre glossaire.</p>
            <Link href="/glossaire">
              <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Retour au glossaire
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
      <section className="relative bg-gradient-hero py-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
        </div>

        <Container className="relative">
          <FadeIn>
            <nav className="flex items-center gap-2 text-white/60 text-sm mb-8">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/glossaire" className="hover:text-white">Glossaire</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">{term.term}</span>
            </nav>
          </FadeIn>

          <div className="max-w-3xl">
            <FadeIn delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="gold" size="lg">
                  <BookOpen className="w-4 h-4" />
                  {term.category}
                </Badge>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                {term.term}
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-xl text-white/80">
                {term.definition.split('.')[0]}.
              </p>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <Section variant="light" padding="xl">
        <Container>
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Main Column */}
            <article className="lg:col-span-8">
              {/* Definition */}
              <FadeIn>
                <Card variant="elevated" className="mb-8">
                  <CardContent className="p-8">
                    <h2 className="text-xl font-bold text-midnight mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-gold-500" />
                      Définition
                    </h2>
                    <p className="text-midnight-700 text-lg leading-relaxed">
                      {term.definition}
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Example */}
              {term.example && (
                <FadeIn delay={0.1}>
                  <Card variant="elevated" className="mb-8 border-l-4 border-gold-500">
                    <CardContent className="p-8">
                      <h2 className="text-xl font-bold text-midnight mb-4 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-gold-500" />
                        Exemple concret
                      </h2>
                      <div className="p-4 bg-gold-50 rounded-xl">
                        <p className="text-midnight-700 leading-relaxed">
                          {term.example}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              )}

              {/* Related Terms */}
              {relatedTerms.length > 0 && (
                <FadeIn delay={0.2}>
                  <Card variant="elevated" className="mb-8">
                    <CardContent className="p-8">
                      <h2 className="text-xl font-bold text-midnight mb-6">
                        Termes liés
                      </h2>
                      <StaggerChildren className="grid md:grid-cols-2 gap-4">
                        {relatedTerms.map((relatedTerm) => (
                          <StaggerItem key={relatedTerm.slug}>
                            <Link href={`/glossaire/${relatedTerm.slug}`}>
                              <div className="p-4 rounded-xl border border-gray-200 hover:border-gold-300 hover:shadow-md transition-all group">
                                <div className="flex items-center justify-between mb-2">
                                  <h3 className="font-semibold text-midnight group-hover:text-gold-600 transition-colors">
                                    {relatedTerm.term}
                                  </h3>
                                  <ArrowRight className="w-4 h-4 text-midnight-400 group-hover:text-gold-500 group-hover:translate-x-1 transition-all" />
                                </div>
                                <p className="text-sm text-midnight-600 line-clamp-2">
                                  {relatedTerm.definition}
                                </p>
                              </div>
                            </Link>
                          </StaggerItem>
                        ))}
                      </StaggerChildren>
                    </CardContent>
                  </Card>
                </FadeIn>
              )}

              {/* Share */}
              <FadeIn delay={0.3}>
                <div className="flex items-center gap-4">
                  <span className="text-midnight-600 font-medium">Partager :</span>
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-midnight-100 text-midnight hover:bg-midnight-200 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copié !' : 'Copier le lien'}
                  </button>
                </div>
              </FadeIn>

              {/* Navigation */}
              <FadeIn delay={0.4}>
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <Link href="/glossaire">
                    <Button variant="outline" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                      Retour au glossaire
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {/* Same Category */}
                {sameCategoryTerms.length > 0 && (
                  <FadeIn>
                    <Card variant="elevated">
                      <CardContent className="p-6">
                        <h3 className="font-bold text-midnight mb-4">
                          Autres termes en {term.category}
                        </h3>
                        <div className="space-y-2">
                          {sameCategoryTerms.map((catTerm) => (
                            <Link
                              key={catTerm.slug}
                              href={`/glossaire/${catTerm.slug}`}
                              className="block p-3 rounded-lg hover:bg-midnight-50 transition-colors group"
                            >
                              <span className="font-medium text-midnight group-hover:text-gold-600 transition-colors">
                                {catTerm.term}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <Link href="/glossaire" className="block mt-4">
                          <Button variant="outline" size="sm" fullWidth>
                            Voir tout le glossaire
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </FadeIn>
                )}

                {/* Simulator CTA */}
                <FadeIn delay={0.1}>
                  <Link href="/simulateur-lmnp">
                    <div className="bg-gradient-to-br from-midnight to-midnight-800 rounded-2xl p-6 text-white hover:shadow-glow transition-shadow cursor-pointer group">
                      <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center mb-4">
                        <Calculator className="w-6 h-6 text-gold-400" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">
                        Simulateur LMNP
                      </h3>
                      <p className="text-white/70 text-sm mb-4">
                        Mettez en pratique vos connaissances avec notre simulateur gratuit.
                      </p>
                      <span className="inline-flex items-center gap-2 text-gold-400 font-medium text-sm">
                        Lancer le simulateur
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </FadeIn>

                {/* Blog CTA */}
                <FadeIn delay={0.2}>
                  <Card variant="elevated">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-midnight mb-2">
                        📚 Approfondir le sujet
                      </h3>
                      <p className="text-midnight-600 text-sm mb-4">
                        Découvrez nos articles détaillés sur la fiscalité LMNP.
                      </p>
                      <Link href="/blog">
                        <Button variant="outline" size="sm" fullWidth rightIcon={<ArrowRight className="w-4 h-4" />}>
                          Voir les articles
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </FadeIn>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
