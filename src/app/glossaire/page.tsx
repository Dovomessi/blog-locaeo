'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Search, 
  BookOpen, 
  ChevronRight,
  ArrowRight,
  X,
  Hash
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Section, Container } from '@/components/ui/Layout';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/ui/Animations';
import { glossaryTerms, getAllLetters, getAllCategories, GlossaryTerm } from '@/data/glossary';

export default function GlossairePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const letters = getAllLetters();
  const categories = getAllCategories();

  const filteredTerms = useMemo(() => {
    let result = [...glossaryTerms];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (term) =>
          term.term.toLowerCase().includes(query) ||
          term.definition.toLowerCase().includes(query)
      );
    }

    if (selectedLetter) {
      result = result.filter((term) =>
        term.term.toUpperCase().startsWith(selectedLetter)
      );
    }

    if (selectedCategory) {
      result = result.filter((term) => term.category === selectedCategory);
    }

    return result.sort((a, b) => a.term.localeCompare(b.term));
  }, [searchQuery, selectedLetter, selectedCategory]);

  // Group terms by first letter
  const groupedTerms = useMemo(() => {
    const groups: Record<string, GlossaryTerm[]> = {};
    filteredTerms.forEach((term) => {
      const letter = term.term[0].toUpperCase();
      if (!groups[letter]) {
        groups[letter] = [];
      }
      groups[letter].push(term);
    });
    return groups;
  }, [filteredTerms]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-20 overflow-hidden">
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
                <span className="text-white">Glossaire</span>
              </nav>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-gold-400" />
                </div>
                <Badge variant="gold" size="lg">
                  {glossaryTerms.length} termes
                </Badge>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                Glossaire LMNP
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-xl text-white/80 mb-8">
                Tous les termes de la location meublée expliqués simplement. 
                Fiscalité, comptabilité, statuts : maîtrisez le vocabulaire LMNP.
              </p>
            </FadeIn>

            {/* Search Bar */}
            <FadeIn delay={0.4}>
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-midnight-400" />
                <input
                  type="text"
                  placeholder="Rechercher un terme..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSelectedLetter(null);
                  }}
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
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Sidebar - Alphabet & Categories */}
            <aside className="lg:col-span-3">
              <div className="sticky top-24 space-y-6">
                {/* Alphabet Navigation */}
                <FadeIn>
                  <Card variant="elevated">
                    <CardContent className="p-4">
                      <h3 className="font-bold text-midnight mb-4 flex items-center gap-2">
                        <Hash className="w-4 h-4 text-gold-500" />
                        Index A-Z
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        <button
                          onClick={() => setSelectedLetter(null)}
                          className={`w-8 h-8 rounded-lg font-medium text-sm transition-all ${
                            !selectedLetter
                              ? 'bg-gold-500 text-white'
                              : 'bg-gray-100 text-midnight-600 hover:bg-gray-200'
                          }`}
                        >
                          Tous
                        </button>
                        {letters.map((letter) => (
                          <button
                            key={letter}
                            onClick={() => {
                              setSelectedLetter(selectedLetter === letter ? null : letter);
                              setSearchQuery('');
                            }}
                            className={`w-8 h-8 rounded-lg font-medium text-sm transition-all ${
                              selectedLetter === letter
                                ? 'bg-gold-500 text-white'
                                : 'bg-gray-100 text-midnight-600 hover:bg-gray-200'
                            }`}
                          >
                            {letter}
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>

                {/* Categories */}
                <FadeIn delay={0.1}>
                  <Card variant="elevated">
                    <CardContent className="p-4">
                      <h3 className="font-bold text-midnight mb-4">Par catégorie</h3>
                      <div className="space-y-1">
                        <button
                          onClick={() => setSelectedCategory(null)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                            !selectedCategory
                              ? 'bg-gold-100 text-gold-700 font-medium'
                              : 'text-midnight-600 hover:bg-gray-100'
                          }`}
                        >
                          Toutes les catégories
                        </button>
                        {categories.map((category) => (
                          <button
                            key={category}
                            onClick={() => setSelectedCategory(
                              selectedCategory === category ? null : category
                            )}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                              selectedCategory === category
                                ? 'bg-gold-100 text-gold-700 font-medium'
                                : 'text-midnight-600 hover:bg-gray-100'
                            }`}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>

                {/* CTA */}
                <FadeIn delay={0.2}>
                  <Link href="/simulateur-lmnp">
                    <div className="bg-gradient-to-br from-midnight to-midnight-800 rounded-2xl p-5 text-white hover:shadow-glow transition-shadow cursor-pointer group">
                      <h3 className="font-bold mb-2">
                        💡 Simulateur LMNP
                      </h3>
                      <p className="text-white/70 text-sm mb-3">
                        Appliquez vos connaissances avec notre simulateur gratuit.
                      </p>
                      <span className="inline-flex items-center gap-2 text-gold-400 font-medium text-sm">
                        Simuler
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </FadeIn>
              </div>
            </aside>

            {/* Main Column - Terms List */}
            <div className="lg:col-span-9">
              {/* Results Count */}
              <FadeIn>
                <div className="mb-8">
                  <p className="text-midnight-600">
                    <span className="font-semibold text-midnight">{filteredTerms.length}</span> terme{filteredTerms.length > 1 ? 's' : ''} trouvé{filteredTerms.length > 1 ? 's' : ''}
                    {selectedLetter && (
                      <span> commençant par <span className="font-semibold text-gold-600">{selectedLetter}</span></span>
                    )}
                    {selectedCategory && (
                      <span> dans <span className="font-semibold text-gold-600">{selectedCategory}</span></span>
                    )}
                  </p>
                </div>
              </FadeIn>

              {/* Terms by Letter */}
              {filteredTerms.length > 0 ? (
                <div className="space-y-12">
                  {Object.entries(groupedTerms).map(([letter, terms]) => (
                    <FadeIn key={letter}>
                      <div>
                        <div className="flex items-center gap-4 mb-6">
                          <span className="w-12 h-12 rounded-xl bg-gold-500 text-white flex items-center justify-center text-2xl font-bold">
                            {letter}
                          </span>
                          <div className="flex-1 h-px bg-gray-200" />
                        </div>
                        <StaggerChildren className="space-y-4">
                          {terms.map((term) => (
                            <StaggerItem key={term.slug}>
                              <TermCard term={term} />
                            </StaggerItem>
                          ))}
                        </StaggerChildren>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-midnight-100 flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-midnight-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-midnight mb-2">
                    Aucun terme trouvé
                  </h3>
                  <p className="text-midnight-600 mb-6">
                    Essayez de modifier vos critères de recherche
                  </p>
                  <Button variant="outline" onClick={() => {
                    setSearchQuery('');
                    setSelectedLetter(null);
                    setSelectedCategory(null);
                  }}>
                    Réinitialiser les filtres
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function TermCard({ term }: { term: GlossaryTerm }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card variant="elevated" className="overflow-hidden">
      <CardContent className="p-0">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full text-left p-6 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-bold text-midnight">
                  {term.term}
                </h3>
                <Badge variant="secondary" size="sm">
                  {term.category}
                </Badge>
              </div>
              <p className={`text-midnight-600 ${isExpanded ? '' : 'line-clamp-2'}`}>
                {term.definition}
              </p>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-midnight-400 flex-shrink-0 transition-transform ${
                isExpanded ? 'rotate-90' : ''
              }`} 
            />
          </div>
        </button>

        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100"
          >
            <div className="p-6 pt-4 space-y-4">
              {term.example && (
                <div className="p-4 bg-gold-50 rounded-xl border border-gold-200">
                  <p className="text-sm font-medium text-gold-700 mb-1">💡 Exemple</p>
                  <p className="text-midnight-700">{term.example}</p>
                </div>
              )}

              {term.relatedTerms && term.relatedTerms.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-midnight-600 mb-2">Termes liés :</p>
                  <div className="flex flex-wrap gap-2">
                    {term.relatedTerms.map((relatedSlug) => {
                      const relatedTerm = glossaryTerms.find((t) => t.slug === relatedSlug);
                      return relatedTerm ? (
                        <Link
                          key={relatedSlug}
                          href={`/glossaire/${relatedSlug}`}
                          className="px-3 py-1 rounded-full bg-midnight-100 text-midnight-700 text-sm hover:bg-gold-100 hover:text-gold-700 transition-colors"
                        >
                          {relatedTerm.term}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              )}

              <Link
                href={`/glossaire/${term.slug}`}
                className="inline-flex items-center gap-2 text-gold-600 font-medium text-sm hover:text-gold-700"
              >
                Voir la définition complète
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
