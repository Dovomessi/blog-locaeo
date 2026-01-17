'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Award,
  PiggyBank,
  Home,
  Euro,
  Calendar,
  Percent,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Download,
  Mail,
  BarChart3,
  PieChart,
  Info,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { Section, Container } from '@/components/ui/Layout';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/ui/Animations';
import { formatEuro, formatPercent } from '@/lib/utils';

// Constantes fiscales 2026
const FISCAL_CONSTANTS = {
  ABATTEMENT_MICRO_BIC: 0.50,
  ABATTEMENT_MICRO_FONCIER: 0.30,
  PRELEVEMENT_SOCIAUX: 0.172,
  LIMITE_MICRO_BIC: 77700,
  LIMITE_MICRO_FONCIER: 15000,
  DUREE_AMORT_IMMO: 30,
  DUREE_AMORT_MOBILIER: 7,
};

const TMI_OPTIONS = [
  { value: 0, label: '0%' },
  { value: 11, label: '11%' },
  { value: 30, label: '30%' },
  { value: 41, label: '41%' },
  { value: 45, label: '45%' },
];

interface FormData {
  prixAcquisition: number;
  fraisNotaire: number;
  valeurMobilier: number;
  valeurTerrain: number;
  loyersMensuels: number;
  chargesAnnuelles: number;
  taxeFonciere: number;
  interetsEmprunt: number;
  tmi: number;
  dureeDetention: number;
}

interface RegimeResult {
  name: string;
  eligible: boolean;
  baseImposable: number;
  impotIR: number;
  impotPS: number;
  impotTotal: number;
  cashFlowNet: number;
  gainNet10ans: number;
  avantages: string[];
  inconvenients: string[];
}

const initialFormData: FormData = {
  prixAcquisition: 200000,
  fraisNotaire: 16000,
  valeurMobilier: 15000,
  valeurTerrain: 40000,
  loyersMensuels: 800,
  chargesAnnuelles: 2000,
  taxeFonciere: 1000,
  interetsEmprunt: 3000,
  tmi: 30,
  dureeDetention: 10,
};

export default function SimulateurLMNPPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('microBic');
  const [showEmailModal, setShowEmailModal] = useState(false);

  const handleInputChange = (field: keyof FormData, value: number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Calcul des résultats
  const results = useMemo(() => {
    const loyersAnnuels = formData.loyersMensuels * 12;
    const chargesTotal = formData.chargesAnnuelles + formData.taxeFonciere + formData.interetsEmprunt;
    
    // Valeur amortissable (hors terrain)
    const valeurAmortissable = formData.prixAcquisition + formData.fraisNotaire - formData.valeurTerrain;
    const amortissementImmo = valeurAmortissable / FISCAL_CONSTANTS.DUREE_AMORT_IMMO;
    const amortissementMobilier = formData.valeurMobilier / FISCAL_CONSTANTS.DUREE_AMORT_MOBILIER;
    const amortissementTotal = amortissementImmo + amortissementMobilier;

    // Micro-BIC
    const microBic: RegimeResult = {
      name: 'LMNP Micro-BIC',
      eligible: loyersAnnuels <= FISCAL_CONSTANTS.LIMITE_MICRO_BIC,
      baseImposable: loyersAnnuels * (1 - FISCAL_CONSTANTS.ABATTEMENT_MICRO_BIC),
      impotIR: loyersAnnuels * (1 - FISCAL_CONSTANTS.ABATTEMENT_MICRO_BIC) * (formData.tmi / 100),
      impotPS: loyersAnnuels * (1 - FISCAL_CONSTANTS.ABATTEMENT_MICRO_BIC) * FISCAL_CONSTANTS.PRELEVEMENT_SOCIAUX,
      impotTotal: 0,
      cashFlowNet: 0,
      gainNet10ans: 0,
      avantages: ['Simplicité administrative', 'Abattement forfaitaire 50%', 'Pas de comptabilité'],
      inconvenients: ['Pas de déduction des charges réelles', 'Pas d\'amortissement'],
    };
    microBic.impotTotal = microBic.impotIR + microBic.impotPS;
    microBic.cashFlowNet = loyersAnnuels - chargesTotal - microBic.impotTotal;
    microBic.gainNet10ans = microBic.cashFlowNet * formData.dureeDetention;

    // Régime Réel
    const resultatComptable = loyersAnnuels - chargesTotal - amortissementTotal;
    const baseImposableReel = Math.max(0, resultatComptable);
    const reelSimplifie: RegimeResult = {
      name: 'LMNP Réel Simplifié',
      eligible: true,
      baseImposable: baseImposableReel,
      impotIR: baseImposableReel * (formData.tmi / 100),
      impotPS: baseImposableReel * FISCAL_CONSTANTS.PRELEVEMENT_SOCIAUX,
      impotTotal: 0,
      cashFlowNet: 0,
      gainNet10ans: 0,
      avantages: ['Déduction des charges réelles', 'Amortissement du bien', 'Optimisation fiscale maximale'],
      inconvenients: ['Comptabilité obligatoire', 'Plus complexe à gérer'],
    };
    reelSimplifie.impotTotal = reelSimplifie.impotIR + reelSimplifie.impotPS;
    reelSimplifie.cashFlowNet = loyersAnnuels - chargesTotal - reelSimplifie.impotTotal;
    reelSimplifie.gainNet10ans = reelSimplifie.cashFlowNet * formData.dureeDetention;

    // Micro-Foncier (location nue)
    const microFoncier: RegimeResult = {
      name: 'Nu Micro-Foncier',
      eligible: loyersAnnuels <= FISCAL_CONSTANTS.LIMITE_MICRO_FONCIER,
      baseImposable: loyersAnnuels * (1 - FISCAL_CONSTANTS.ABATTEMENT_MICRO_FONCIER),
      impotIR: loyersAnnuels * (1 - FISCAL_CONSTANTS.ABATTEMENT_MICRO_FONCIER) * (formData.tmi / 100),
      impotPS: loyersAnnuels * (1 - FISCAL_CONSTANTS.ABATTEMENT_MICRO_FONCIER) * FISCAL_CONSTANTS.PRELEVEMENT_SOCIAUX,
      impotTotal: 0,
      cashFlowNet: 0,
      gainNet10ans: 0,
      avantages: ['Abattement 30%', 'Simplicité'],
      inconvenients: ['Abattement faible', 'Plafond 15 000€', 'Pas d\'amortissement'],
    };
    microFoncier.impotTotal = microFoncier.impotIR + microFoncier.impotPS;
    microFoncier.cashFlowNet = loyersAnnuels - chargesTotal - microFoncier.impotTotal;
    microFoncier.gainNet10ans = microFoncier.cashFlowNet * formData.dureeDetention;

    // Réel Foncier (location nue)
    const baseReelFoncier = loyersAnnuels - chargesTotal; // Pas d'amortissement en nu
    const revenusFonciers: RegimeResult = {
      name: 'Nu Réel Foncier',
      eligible: true,
      baseImposable: Math.max(0, baseReelFoncier),
      impotIR: Math.max(0, baseReelFoncier) * (formData.tmi / 100),
      impotPS: Math.max(0, baseReelFoncier) * FISCAL_CONSTANTS.PRELEVEMENT_SOCIAUX,
      impotTotal: 0,
      cashFlowNet: 0,
      gainNet10ans: 0,
      avantages: ['Déduction charges réelles', 'Déficit foncier imputable'],
      inconvenients: ['Pas d\'amortissement', 'Fiscalité plus lourde'],
    };
    revenusFonciers.impotTotal = revenusFonciers.impotIR + revenusFonciers.impotPS;
    revenusFonciers.cashFlowNet = loyersAnnuels - chargesTotal - revenusFonciers.impotTotal;
    revenusFonciers.gainNet10ans = revenusFonciers.cashFlowNet * formData.dureeDetention;

    // Déterminer le meilleur régime
    const allRegimes = [
      { key: 'microBic', data: microBic },
      { key: 'reelSimplifie', data: reelSimplifie },
      { key: 'microFoncier', data: microFoncier },
      { key: 'revenusFonciers', data: revenusFonciers },
    ].filter((r) => r.data.eligible);

    const bestRegime = allRegimes.reduce((best, current) =>
      current.data.gainNet10ans > best.data.gainNet10ans ? current : best
    );

    return {
      microBic,
      reelSimplifie,
      microFoncier,
      revenusFonciers,
      bestRegime: bestRegime.key,
      economie: bestRegime.data.gainNet10ans - Math.min(...allRegimes.map((r) => r.data.gainNet10ans)),
      amortissementAnnuel: amortissementTotal,
      loyersAnnuels,
      chargesTotal,
    };
  }, [formData]);

  const handleSimulate = () => {
    setShowResults(true);
    setActiveTab(results.bestRegime);
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const regimeColors: Record<string, string> = {
    microBic: '#3b82f6',
    reelSimplifie: '#10b981',
    microFoncier: '#8b5cf6',
    revenusFonciers: '#f97316',
  };

  const regimeData = [
    { key: 'microBic', data: results.microBic, color: regimeColors.microBic },
    { key: 'reelSimplifie', data: results.reelSimplifie, color: regimeColors.reelSimplifie },
    { key: 'microFoncier', data: results.microFoncier, color: regimeColors.microFoncier },
    { key: 'revenusFonciers', data: results.revenusFonciers, color: regimeColors.revenusFonciers },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-hero py-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        </div>

        <Container className="relative">
          <FadeIn>
            <nav className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white">Accueil</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">Simulateur LMNP</span>
            </nav>
          </FadeIn>

          <div className="max-w-3xl">
            <FadeIn delay={0.1}>
              <Badge variant="gold" size="lg" className="mb-4">
                <Calculator className="w-4 h-4" />
                Simulateur Gratuit 2026
              </Badge>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
                Simulateur LMNP : Comparaison{' '}
                <span className="text-gold-400">4 Régimes Fiscaux</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="text-xl text-white/80 mb-6">
                Comparez Micro-BIC, Régime Réel, Micro-Foncier et Réel Foncier. 
                Identifiez le régime le plus avantageux pour votre investissement.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-4 text-white/70">
                {['Gratuit', 'Sans inscription', 'Résultats instantanés'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-gold-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Simulator Section */}
      <Section variant="light" padding="xl">
        <Container>
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Form */}
            <div className="lg:col-span-5">
              <FadeIn>
                <Card variant="elevated" className="sticky top-24">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-bold text-midnight mb-6 flex items-center gap-2">
                      <Home className="w-5 h-5 text-gold-500" />
                      Votre investissement
                    </h2>

                    <div className="space-y-5">
                      {/* Acquisition */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-midnight-600 uppercase tracking-wider">
                          Acquisition
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            label="Prix d'acquisition"
                            type="number"
                            value={formData.prixAcquisition}
                            onChange={(e) => handleInputChange('prixAcquisition', Number(e.target.value))}
                            rightIcon={<Euro className="w-4 h-4" />}
                          />
                          <Input
                            label="Frais de notaire"
                            type="number"
                            value={formData.fraisNotaire}
                            onChange={(e) => handleInputChange('fraisNotaire', Number(e.target.value))}
                            rightIcon={<Euro className="w-4 h-4" />}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            label="Valeur mobilier"
                            type="number"
                            value={formData.valeurMobilier}
                            onChange={(e) => handleInputChange('valeurMobilier', Number(e.target.value))}
                            rightIcon={<Euro className="w-4 h-4" />}
                          />
                          <Input
                            label="Valeur terrain"
                            type="number"
                            value={formData.valeurTerrain}
                            onChange={(e) => handleInputChange('valeurTerrain', Number(e.target.value))}
                            rightIcon={<Euro className="w-4 h-4" />}
                          />
                        </div>
                      </div>

                      {/* Revenus */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-midnight-600 uppercase tracking-wider">
                          Revenus & Charges
                        </h3>
                        <Input
                          label="Loyers mensuels"
                          type="number"
                          value={formData.loyersMensuels}
                          onChange={(e) => handleInputChange('loyersMensuels', Number(e.target.value))}
                          rightIcon={<Euro className="w-4 h-4" />}
                          hint={`Soit ${formatEuro(formData.loyersMensuels * 12)}/an`}
                        />
                        <div className="grid grid-cols-2 gap-4">
                          <Input
                            label="Charges annuelles"
                            type="number"
                            value={formData.chargesAnnuelles}
                            onChange={(e) => handleInputChange('chargesAnnuelles', Number(e.target.value))}
                            rightIcon={<Euro className="w-4 h-4" />}
                          />
                          <Input
                            label="Taxe foncière"
                            type="number"
                            value={formData.taxeFonciere}
                            onChange={(e) => handleInputChange('taxeFonciere', Number(e.target.value))}
                            rightIcon={<Euro className="w-4 h-4" />}
                          />
                        </div>
                        <Input
                          label="Intérêts d'emprunt annuels"
                          type="number"
                          value={formData.interetsEmprunt}
                          onChange={(e) => handleInputChange('interetsEmprunt', Number(e.target.value))}
                          rightIcon={<Euro className="w-4 h-4" />}
                        />
                      </div>

                      {/* Fiscalité */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-midnight-600 uppercase tracking-wider">
                          Fiscalité
                        </h3>
                        <div>
                          <label className="block text-sm font-medium text-midnight-700 mb-2">
                            Tranche Marginale d'Imposition (TMI)
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {TMI_OPTIONS.map((option) => (
                              <button
                                key={option.value}
                                onClick={() => handleInputChange('tmi', option.value)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                                  formData.tmi === option.value
                                    ? 'bg-gold-500 text-white'
                                    : 'bg-gray-100 text-midnight-600 hover:bg-gray-200'
                                }`}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <Input
                          label="Durée de détention (années)"
                          type="number"
                          value={formData.dureeDetention}
                          onChange={(e) => handleInputChange('dureeDetention', Number(e.target.value))}
                          rightIcon={<Calendar className="w-4 h-4" />}
                        />
                      </div>

                      {/* CTA */}
                      <Button
                        variant="gold"
                        size="lg"
                        fullWidth
                        onClick={handleSimulate}
                        leftIcon={<Calculator className="w-5 h-5" />}
                      >
                        Calculer et Comparer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            </div>

            {/* Results */}
            <div className="lg:col-span-7" id="results">
              <AnimatePresence mode="wait">
                {showResults ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    {/* Winner Banner */}
                    <FadeIn>
                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gold-500 to-gold-400 p-6 text-white">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                        <div className="relative flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                            <Award className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="text-white/80 text-sm">Régime le plus avantageux</p>
                            <h3 className="text-2xl font-bold">
                              {regimeData.find((r) => r.key === results.bestRegime)?.data.name}
                            </h3>
                            <p className="text-white/90">
                              Économie de <span className="font-bold">{formatEuro(results.economie)}</span> sur {formData.dureeDetention} ans
                            </p>
                          </div>
                        </div>
                      </div>
                    </FadeIn>

                    {/* KPIs */}
                    <FadeIn delay={0.1}>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                          { label: 'Loyers annuels', value: formatEuro(results.loyersAnnuels), icon: Euro, color: 'emerald' },
                          { label: 'Charges totales', value: formatEuro(results.chargesTotal), icon: TrendingDown, color: 'red' },
                          { label: 'Amortissement/an', value: formatEuro(results.amortissementAnnuel), icon: PiggyBank, color: 'blue' },
                          { label: 'Gain net optimal', value: formatEuro(regimeData.find((r) => r.key === results.bestRegime)?.data.gainNet10ans || 0), icon: TrendingUp, color: 'gold' },
                        ].map((kpi, index) => (
                          <Card key={kpi.label} variant="elevated">
                            <CardContent className="p-4 text-center">
                              <kpi.icon className={`w-6 h-6 mx-auto mb-2 text-${kpi.color === 'gold' ? 'gold-500' : kpi.color + '-500'}`} />
                              <p className="text-2xl font-bold text-midnight">{kpi.value}</p>
                              <p className="text-sm text-midnight-500">{kpi.label}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </FadeIn>

                    {/* Regime Tabs */}
                    <FadeIn delay={0.2}>
                      <div className="flex overflow-x-auto gap-2 pb-2">
                        {regimeData.map((regime) => (
                          <button
                            key={regime.key}
                            onClick={() => setActiveTab(regime.key)}
                            className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                              activeTab === regime.key
                                ? 'text-white shadow-lg'
                                : 'bg-white text-midnight-600 hover:bg-gray-100 border border-gray-200'
                            }`}
                            style={{
                              backgroundColor: activeTab === regime.key ? regime.color : undefined,
                            }}
                          >
                            {regime.key === results.bestRegime && (
                              <Award className="w-4 h-4" />
                            )}
                            {regime.data.name}
                            {!regime.data.eligible && (
                              <span className="text-xs bg-red-500/20 text-red-600 px-2 py-0.5 rounded-full">
                                Non éligible
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </FadeIn>

                    {/* Active Regime Detail */}
                    <FadeIn delay={0.3}>
                      {regimeData.map((regime) => (
                        <AnimatePresence key={regime.key} mode="wait">
                          {activeTab === regime.key && (
                            <motion.div
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                            >
                              <Card variant="elevated">
                                <CardContent className="p-6">
                                  <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                      <div
                                        className="w-4 h-4 rounded-full"
                                        style={{ backgroundColor: regime.color }}
                                      />
                                      <h3 className="text-xl font-bold text-midnight">
                                        {regime.data.name}
                                      </h3>
                                      {regime.key === results.bestRegime && (
                                        <Badge variant="gold" size="sm">
                                          <Award className="w-3 h-3" />
                                          Optimal
                                        </Badge>
                                      )}
                                    </div>
                                    {!regime.data.eligible && (
                                      <Badge variant="error" size="sm">
                                        <AlertCircle className="w-3 h-3" />
                                        Non éligible
                                      </Badge>
                                    )}
                                  </div>

                                  {regime.data.eligible ? (
                                    <>
                                      {/* Results Grid */}
                                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                                        <div className="space-y-4">
                                          <h4 className="font-semibold text-midnight-600">Fiscalité annuelle</h4>
                                          <div className="space-y-2">
                                            <div className="flex justify-between py-2 border-b border-gray-100">
                                              <span className="text-midnight-600">Base imposable</span>
                                              <span className="font-semibold">{formatEuro(regime.data.baseImposable)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-gray-100">
                                              <span className="text-midnight-600">Impôt sur le revenu</span>
                                              <span className="font-semibold text-red-600">-{formatEuro(regime.data.impotIR)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-gray-100">
                                              <span className="text-midnight-600">Prélèvements sociaux</span>
                                              <span className="font-semibold text-red-600">-{formatEuro(regime.data.impotPS)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 bg-midnight-50 rounded-lg px-3">
                                              <span className="font-semibold text-midnight">Total impôts</span>
                                              <span className="font-bold text-red-600">-{formatEuro(regime.data.impotTotal)}</span>
                                            </div>
                                          </div>
                                        </div>

                                        <div className="space-y-4">
                                          <h4 className="font-semibold text-midnight-600">Cash-flow</h4>
                                          <div className="space-y-2">
                                            <div className="flex justify-between py-2 border-b border-gray-100">
                                              <span className="text-midnight-600">Loyers annuels</span>
                                              <span className="font-semibold text-emerald-600">+{formatEuro(results.loyersAnnuels)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-gray-100">
                                              <span className="text-midnight-600">Charges</span>
                                              <span className="font-semibold text-red-600">-{formatEuro(results.chargesTotal)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 border-b border-gray-100">
                                              <span className="text-midnight-600">Impôts</span>
                                              <span className="font-semibold text-red-600">-{formatEuro(regime.data.impotTotal)}</span>
                                            </div>
                                            <div className="flex justify-between py-2 bg-emerald-50 rounded-lg px-3">
                                              <span className="font-semibold text-midnight">Cash-flow net/an</span>
                                              <span className="font-bold text-emerald-600">+{formatEuro(regime.data.cashFlowNet)}</span>
                                            </div>
                                          </div>
                                        </div>
                                      </div>

                                      {/* Gain sur durée */}
                                      <div className="p-4 bg-gradient-to-r from-gold-50 to-gold-100 rounded-xl mb-6">
                                        <div className="flex items-center justify-between">
                                          <div>
                                            <p className="text-midnight-600">Gain net sur {formData.dureeDetention} ans</p>
                                            <p className="text-3xl font-bold text-gold-700">{formatEuro(regime.data.gainNet10ans)}</p>
                                          </div>
                                          <TrendingUp className="w-12 h-12 text-gold-500" />
                                        </div>
                                      </div>

                                      {/* Avantages/Inconvénients */}
                                      <div className="grid md:grid-cols-2 gap-4">
                                        <div className="p-4 bg-emerald-50 rounded-xl">
                                          <h4 className="font-semibold text-emerald-700 mb-3 flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4" />
                                            Avantages
                                          </h4>
                                          <ul className="space-y-2">
                                            {regime.data.avantages.map((avantage, i) => (
                                              <li key={i} className="text-sm text-emerald-700 flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                                {avantage}
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                        <div className="p-4 bg-red-50 rounded-xl">
                                          <h4 className="font-semibold text-red-700 mb-3 flex items-center gap-2">
                                            <AlertCircle className="w-4 h-4" />
                                            Inconvénients
                                          </h4>
                                          <ul className="space-y-2">
                                            {regime.data.inconvenients.map((inconvenient, i) => (
                                              <li key={i} className="text-sm text-red-700 flex items-start gap-2">
                                                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                                {inconvenient}
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      </div>
                                    </>
                                  ) : (
                                    <div className="text-center py-8">
                                      <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                                      <p className="text-midnight-600">
                                        Ce régime n'est pas éligible pour votre situation.
                                        {regime.key === 'microBic' && ` Vos revenus dépassent le plafond de ${formatEuro(FISCAL_CONSTANTS.LIMITE_MICRO_BIC)}.`}
                                        {regime.key === 'microFoncier' && ` Vos revenus dépassent le plafond de ${formatEuro(FISCAL_CONSTANTS.LIMITE_MICRO_FONCIER)}.`}
                                      </p>
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      ))}
                    </FadeIn>

                    {/* CTA */}
                    <FadeIn delay={0.4}>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button
                          variant="outline"
                          leftIcon={<Download className="w-4 h-4" />}
                          onClick={() => setShowEmailModal(true)}
                        >
                          Télécharger le rapport PDF
                        </Button>
                        <Link href="/locaeo">
                          <Button variant="gold" rightIcon={<ArrowRight className="w-4 h-4" />}>
                            Découvrir Locaeo
                          </Button>
                        </Link>
                      </div>
                    </FadeIn>
                  </motion.div>
                ) : (
                  <FadeIn>
                    <div className="text-center py-20">
                      <div className="w-24 h-24 rounded-3xl bg-gold-100 flex items-center justify-center mx-auto mb-6">
                        <Calculator className="w-12 h-12 text-gold-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-midnight mb-4">
                        Prêt à optimiser votre fiscalité ?
                      </h3>
                      <p className="text-midnight-600 mb-8 max-w-md mx-auto">
                        Remplissez le formulaire et découvrez quel régime fiscal 
                        est le plus avantageux pour votre investissement LMNP.
                      </p>
                      <div className="flex flex-wrap justify-center gap-4 text-midnight-500">
                        {['Micro-BIC', 'Régime Réel', 'Micro-Foncier', 'Réel Foncier'].map((regime) => (
                          <Badge key={regime} variant="secondary">
                            {regime}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </Section>

      {/* Email Modal */}
      <AnimatePresence>
        {showEmailModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowEmailModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gold-100 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="text-xl font-bold text-midnight mb-2">
                  Recevez votre rapport PDF
                </h3>
                <p className="text-midnight-600 text-sm">
                  Entrez votre email pour recevoir le rapport détaillé de votre simulation.
                </p>
              </div>
              <form className="space-y-4">
                <Input
                  type="email"
                  placeholder="votre@email.com"
                  leftIcon={<Mail className="w-4 h-4" />}
                />
                <Button variant="gold" fullWidth>
                  Recevoir le rapport
                </Button>
              </form>
              <p className="text-xs text-midnight-500 text-center mt-4">
                En soumettant ce formulaire, vous acceptez de recevoir des communications de Locaeo.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAQ Section */}
      <Section variant="default" padding="lg">
        <Container size="md">
          <FadeIn>
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">FAQ</Badge>
              <h2 className="text-3xl font-bold text-midnight">Questions fréquentes</h2>
            </div>
          </FadeIn>

          <StaggerChildren className="space-y-4">
            {[
              {
                question: 'Quelle est la différence entre Micro-BIC et Régime Réel ?',
                answer: 'Le Micro-BIC offre un abattement forfaitaire de 50% sur vos revenus, tandis que le Régime Réel vous permet de déduire vos charges réelles et d\'amortir votre bien.',
              },
              {
                question: 'Quand faut-il passer au régime réel ?',
                answer: 'Le régime réel devient plus avantageux lorsque vos charges réelles (y compris les amortissements) dépassent 50% de vos revenus locatifs.',
              },
              {
                question: 'Comment fonctionne l\'amortissement LMNP ?',
                answer: 'L\'amortissement permet de déduire chaque année une partie de la valeur de votre bien : environ 3,3% par an pour l\'immobilier (30 ans) et 14% pour le mobilier (7 ans).',
              },
              {
                question: 'La réforme 2025 change-t-elle quelque chose ?',
                answer: 'Oui, la réforme introduit la réintégration des amortissements dans le calcul de la plus-value lors de la revente, ce qui peut impacter votre stratégie de sortie.',
              },
            ].map((faq, index) => (
              <StaggerItem key={index}>
                <Card variant="elevated">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-midnight mb-2 flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                      {faq.question}
                    </h3>
                    <p className="text-midnight-600 pl-8">{faq.answer}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </Container>
      </Section>
    </>
  );
}
