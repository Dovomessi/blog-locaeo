'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const CONSTANTES = {
  ABATTEMENT_MICRO_BIC: 0.50,
  PS: 0.172,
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

interface Inputs {
  prixAcquisition: number;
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
  nom: string;
  impotAnnuel: number;
  impotTotal: number;
  gainNet: number;
  avantages: string[];
}

const defaultInputs: Inputs = {
  prixAcquisition: 200000,
  valeurMobilier: 15000,
  valeurTerrain: 40000,
  loyersMensuels: 800,
  chargesAnnuelles: 2000,
  taxeFonciere: 1200,
  interetsEmprunt: 3000,
  tmi: 30,
  dureeDetention: 10,
};

export default function SimulateurPage() {
  const [inputs, setInputs] = useState<Inputs>(defaultInputs);
  const [results, setResults] = useState<RegimeResult[] | null>(null);
  const [step, setStep] = useState(0);

  const handleChange = (field: keyof Inputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const simuler = () => {
    const loyersAnnuels = inputs.loyersMensuels * 12;
    const totalCharges = inputs.chargesAnnuelles + inputs.taxeFonciere + inputs.interetsEmprunt;
    
    // Micro-BIC
    const baseImposableMicroBic = loyersAnnuels * (1 - CONSTANTES.ABATTEMENT_MICRO_BIC);
    const impotMicroBicAnnuel = baseImposableMicroBic * (inputs.tmi / 100 + CONSTANTES.PS);
    const impotMicroBicTotal = impotMicroBicAnnuel * inputs.dureeDetention;
    
    // Réel Simplifié
    const amortImmo = (inputs.prixAcquisition - inputs.valeurTerrain) / CONSTANTES.DUREE_AMORT_IMMO;
    const amortMobilier = inputs.valeurMobilier / CONSTANTES.DUREE_AMORT_MOBILIER;
    const resultatComptable = loyersAnnuels - totalCharges;
    const resultatFiscal = Math.max(0, resultatComptable - amortImmo - amortMobilier);
    const impotReelAnnuel = resultatFiscal * (inputs.tmi / 100 + CONSTANTES.PS);
    const impotReelTotal = impotReelAnnuel * inputs.dureeDetention;
    
    const revenusBruts = loyersAnnuels * inputs.dureeDetention;
    const chargesTotal = totalCharges * inputs.dureeDetention;

    setResults([
      {
        nom: 'Réel Simplifié',
        impotAnnuel: impotReelAnnuel,
        impotTotal: impotReelTotal,
        gainNet: revenusBruts - chargesTotal - impotReelTotal,
        avantages: ['Déduction charges réelles', 'Amortissement du bien', 'Optimisation maximale'],
      },
      {
        nom: 'Micro-BIC',
        impotAnnuel: impotMicroBicAnnuel,
        impotTotal: impotMicroBicTotal,
        gainNet: revenusBruts - chargesTotal - impotMicroBicTotal,
        avantages: ['Simplicité', 'Abattement 50%', 'Pas de comptabilité'],
      },
    ].sort((a, b) => b.gainNet - a.gainNet));
    setStep(3);
  };

  const formatCurrency = (v: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

  const InputField = ({ label, field, suffix = '€' }: { label: string; field: keyof Inputs; suffix?: string }) => (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <div className="relative">
        <input
          type="number"
          value={inputs[field]}
          onChange={(e) => handleChange(field, Number(e.target.value))}
          className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">{suffix}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="success" className="mb-4">Simulateur LMNP</Badge>
          <h1 className="text-4xl font-bold text-white mb-4">
            Comparez les <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">régimes fiscaux</span>
          </h1>
          <p className="text-slate-400">Découvrez le régime le plus avantageux pour votre investissement.</p>
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {['Investissement', 'Revenus', 'Fiscalité', 'Résultats'].map((s, i) => (
            <button
              key={s}
              onClick={() => i < 3 && setStep(i)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                step === i ? 'bg-emerald-500 text-white' : i < step ? 'bg-slate-700 text-emerald-400' : 'bg-slate-800 text-slate-500'
              }`}
            >
              {i < step ? '✓' : ''} {s}
            </button>
          ))}
        </div>

        <Card className="p-8">
          {step === 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">🏠 Votre investissement</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <InputField label="Prix d'acquisition" field="prixAcquisition" />
                <InputField label="Valeur du mobilier" field="valeurMobilier" />
                <InputField label="Valeur du terrain" field="valeurTerrain" />
              </div>
              <div className="flex justify-end pt-6">
                <Button onClick={() => setStep(1)}>Continuer →</Button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">💶 Revenus & Charges</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <InputField label="Loyers mensuels" field="loyersMensuels" suffix="€/mois" />
                <InputField label="Charges annuelles" field="chargesAnnuelles" suffix="€/an" />
                <InputField label="Taxe foncière" field="taxeFonciere" suffix="€/an" />
                <InputField label="Intérêts d'emprunt" field="interetsEmprunt" suffix="€/an" />
              </div>
              <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={() => setStep(0)}>← Retour</Button>
                <Button onClick={() => setStep(2)}>Continuer →</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">📊 Fiscalité & Projection</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Tranche marginale (TMI)</label>
                  <select
                    value={inputs.tmi}
                    onChange={(e) => handleChange('tmi', Number(e.target.value))}
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  >
                    {TMI_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <InputField label="Durée de détention" field="dureeDetention" suffix="ans" />
              </div>
              <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={() => setStep(1)}>← Retour</Button>
                <Button onClick={simuler}>📊 Lancer la simulation</Button>
              </div>
            </div>
          )}

          {step === 3 && results && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-white mb-6">📈 Résultats</h2>
              
              <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-400 text-sm font-medium">Régime optimal</p>
                    <h3 className="text-2xl font-bold text-white">{results[0].nom}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-400 text-sm">Gain net estimé</p>
                    <p className="text-3xl font-bold text-emerald-400">{formatCurrency(results[0].gainNet)}</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {results.map((regime, index) => (
                  <Card key={regime.nom} className={`p-6 ${index === 0 ? 'ring-2 ring-emerald-500/50' : ''}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">{regime.nom}</h3>
                      {index === 0 && <Badge variant="success">Recommandé</Badge>}
                    </div>
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Impôt annuel</span>
                        <span className="text-white">{formatCurrency(regime.impotAnnuel)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Impôt total ({inputs.dureeDetention} ans)</span>
                        <span className="text-white">{formatCurrency(regime.impotTotal)}</span>
                      </div>
                      <div className="flex justify-between pt-3 border-t border-slate-700/50">
                        <span className="text-slate-400 font-medium">Gain net</span>
                        <span className="text-emerald-400 font-bold text-lg">{formatCurrency(regime.gainNet)}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-emerald-400 mb-2">✓ Avantages</p>
                      <ul className="space-y-1">
                        {regime.avantages.map((a, i) => (
                          <li key={i} className="text-sm text-slate-400 flex items-center gap-2">
                            <span className="w-1 h-1 bg-emerald-500 rounded-full" /> {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-6 border-l-4 border-blue-500">
                <p className="text-slate-400 text-sm">
                  ℹ️ Cette simulation est indicative et basée sur les données fiscales 2026. Consultez un expert-comptable pour une analyse personnalisée.
                </p>
              </Card>

              <div className="flex flex-wrap justify-center gap-4 pt-6">
                <Button variant="outline" onClick={() => setStep(0)}>Nouvelle simulation</Button>
                <Link href="/blog"><Button>Lire nos articles →</Button></Link>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
