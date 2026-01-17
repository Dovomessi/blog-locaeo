'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  Calculator,
  FileText,
  PieChart,
  Clock,
  Shield,
  Zap,
  Users,
  Star,
  ChevronRight,
  Mail,
  Bell,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Section, Container } from '@/components/ui/Layout';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/ui/Animations';

const features = [
  {
    icon: Calculator,
    title: 'Calcul automatique des amortissements',
    description: 'Notre algorithme calcule automatiquement les amortissements par composants selon les durées légales.',
    color: 'gold',
  },
  {
    icon: FileText,
    title: 'Génération des formulaires fiscaux',
    description: 'Créez vos formulaires 2031, 2033 et annexes en quelques clics, prêts à être transmis.',
    color: 'blue',
  },
  {
    icon: PieChart,
    title: 'Tableau de bord complet',
    description: 'Visualisez vos revenus, charges et rentabilité en temps réel sur un dashboard intuitif.',
    color: 'emerald',
  },
  {
    icon: Clock,
    title: 'Historique et suivi pluriannuel',
    description: 'Gardez un historique complet de vos déclarations et suivez l\'évolution de votre patrimoine.',
    color: 'purple',
  },
  {
    icon: Shield,
    title: 'Conformité garantie',
    description: 'Nos formulaires sont validés par des experts-comptables et mis à jour selon la législation.',
    color: 'orange',
  },
  {
    icon: Zap,
    title: 'Import automatique',
    description: 'Importez vos relevés bancaires et factures pour une saisie automatique des charges.',
    color: 'cyan',
  },
];

const testimonials = [
  {
    name: 'Marie D.',
    role: 'Investisseuse LMNP',
    content: 'Enfin un outil qui simplifie vraiment la déclaration LMNP ! J\'ai hâte de pouvoir l\'utiliser.',
    avatar: 'M',
  },
  {
    name: 'Thomas L.',
    role: 'Multi-propriétaire',
    content: 'Le simulateur est déjà excellent, j\'imagine ce que le logiciel complet va apporter.',
    avatar: 'T',
  },
  {
    name: 'Sophie R.',
    role: 'Investisseuse débutante',
    content: 'Le blog m\'a déjà beaucoup aidé. Vivement le lancement de Locaeo !',
    avatar: 'S',
  },
];

export default function LocaeoPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Intégrer avec un service d'email
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] bg-gradient-hero overflow-hidden flex items-center">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl animate-float" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-gold-500/10 to-transparent" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />

        <Container className="relative py-20">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <Badge variant="gold" size="lg" className="mb-6">
                <Sparkles className="w-4 h-4" />
                Lancement Q2 2026
              </Badge>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
                Votre déclaration LMNP{' '}
                <span className="text-transparent bg-clip-text bg-gradient-gold">
                  simplifiée
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto">
                Le logiciel qui automatise votre comptabilité LMNP : calcul des amortissements, 
                génération des formulaires fiscaux, suivi de vos investissements.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <Input
                        type="email"
                        placeholder="votre@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-gold-500 h-14"
                        leftIcon={<Mail className="w-5 h-5" />}
                      />
                    </div>
                    <Button 
                      variant="gold" 
                      size="lg" 
                      type="submit"
                      rightIcon={<Bell className="w-5 h-5" />}
                    >
                      M'alerter
                    </Button>
                  </div>
                  <p className="mt-3 text-sm text-white/50">
                    Soyez le premier informé du lancement et bénéficiez d'une offre exclusive.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-md mx-auto mb-8 p-6 rounded-2xl bg-emerald-500/20 border border-emerald-500/30"
                >
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle className="w-6 h-6" />
                    <span className="font-medium">Inscription confirmée !</span>
                  </div>
                  <p className="text-white/70 text-sm mt-2">
                    Vous serez notifié dès le lancement de Locaeo.
                  </p>
                </motion.div>
              )}
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap justify-center gap-6 text-white/70">
                {['Gratuit pour commencer', 'Sans engagement', 'Support inclus'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-gold-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Stats */}
            <FadeIn delay={0.5}>
              <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto">
                {[
                  { value: '500+', label: 'Pré-inscriptions' },
                  { value: '10k+', label: 'Simulations réalisées' },
                  { value: '4.9/5', label: 'Satisfaction blog' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-gold-400">{stat.value}</div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </Container>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <Section variant="default" padding="xl">
        <Container>
          <FadeIn>
            <div className="text-center mb-16">
              <Badge variant="secondary" className="mb-4">Fonctionnalités</Badge>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-midnight mb-4">
                Tout ce dont vous avez besoin
              </h2>
              <p className="text-xl text-midnight-600 max-w-2xl mx-auto">
                Locaeo regroupe tous les outils pour gérer votre comptabilité LMNP 
                et produire vos déclarations fiscales en toute simplicité.
              </p>
            </div>
          </FadeIn>

          <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <StaggerItem key={feature.title}>
                <Card variant="elevated" className="h-full">
                  <CardContent className="p-8">
                    <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-${feature.color}-100`}>
                      <feature.icon className={`w-7 h-7 text-${feature.color}-600`} />
                    </div>
                    <h3 className="text-xl font-bold text-midnight mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-midnight-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </Section>

      {/* Testimonials Section */}
      <Section variant="light" padding="xl">
        <Container>
          <FadeIn>
            <div className="text-center mb-16">
              <Badge variant="gold" className="mb-4">Témoignages</Badge>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-midnight mb-4">
                Ils attendent Locaeo avec impatience
              </h2>
            </div>
          </FadeIn>

          <StaggerChildren className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <StaggerItem key={testimonial.name}>
                <Card variant="elevated" className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                      ))}
                    </div>
                    <p className="text-midnight-700 mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                        <span className="font-bold text-gold-700">{testimonial.avatar}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-midnight">{testimonial.name}</p>
                        <p className="text-sm text-midnight-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </Section>

      {/* Pricing Preview */}
      <Section variant="default" padding="xl">
        <Container size="md">
          <FadeIn>
            <Card variant="dark" className="overflow-hidden">
              <CardContent className="p-8 md:p-12">
                <div className="text-center text-white">
                  <Badge variant="gold" size="lg" className="mb-6">
                    Offre de lancement
                  </Badge>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                    Tarifs préférentiels pour les premiers inscrits
                  </h2>
                  <p className="text-xl text-white/80 mb-8 max-w-xl mx-auto">
                    Inscrivez-vous maintenant pour bénéficier d'une réduction exclusive 
                    lors du lancement de Locaeo.
                  </p>

                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="p-6 rounded-2xl bg-white/10 border border-white/20">
                      <p className="text-white/70 mb-2">Tarif normal</p>
                      <p className="text-4xl font-bold">
                        <span className="line-through text-white/50">29€</span>
                        <span className="text-sm text-white/50">/mois</span>
                      </p>
                    </div>
                    <div className="p-6 rounded-2xl bg-gold-500/20 border border-gold-500/40">
                      <p className="text-gold-400 mb-2">Offre early-bird</p>
                      <p className="text-4xl font-bold text-gold-400">
                        19€
                        <span className="text-sm text-gold-400/70">/mois</span>
                      </p>
                      <p className="text-xs text-gold-400/70 mt-1">soit -35%</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1">
                        <Input
                          type="email"
                          placeholder="votre@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-gold-500"
                        />
                      </div>
                      <Button variant="gold" type="submit">
                        Réserver mon offre
                      </Button>
                    </div>
                  </form>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </Container>
      </Section>

      {/* FAQ Section */}
      <Section variant="light" padding="lg">
        <Container size="md">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-midnight">Questions fréquentes</h2>
            </div>
          </FadeIn>

          <StaggerChildren className="space-y-4">
            {[
              {
                question: 'Quand Locaeo sera-t-il disponible ?',
                answer: 'Locaeo est prévu pour le Q2 2026. Les personnes inscrites à la newsletter seront les premières informées et bénéficieront d\'une offre de lancement exclusive.',
              },
              {
                question: 'Locaeo remplace-t-il un expert-comptable ?',
                answer: 'Locaeo est conçu pour simplifier votre comptabilité LMNP mais ne remplace pas les conseils d\'un expert-comptable pour les situations complexes. Notre outil vous fait gagner du temps et réduit les erreurs.',
              },
              {
                question: 'Puis-je tester Locaeo avant de m\'engager ?',
                answer: 'Oui ! Une version d\'essai gratuite sera disponible au lancement. Vous pourrez tester toutes les fonctionnalités avant de vous abonner.',
              },
              {
                question: 'Mes données sont-elles sécurisées ?',
                answer: 'Absolument. Vos données sont hébergées en France sur des serveurs sécurisés et ne sont jamais partagées avec des tiers. Nous utilisons le chiffrement de bout en bout.',
              },
            ].map((faq, index) => (
              <StaggerItem key={index}>
                <Card variant="elevated">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-midnight mb-2">{faq.question}</h3>
                    <p className="text-midnight-600">{faq.answer}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section variant="gradient" padding="xl">
        <Container size="md">
          <div className="text-center text-white">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Prêt à simplifier votre LMNP ?
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-xl text-white/80 mb-8">
                Inscrivez-vous maintenant et soyez parmi les premiers à découvrir Locaeo.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <Input
                    type="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:ring-gold-500"
                  />
                  <Button variant="gold" type="submit" rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Je m'inscris
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
