'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { GlossaryTerm } from '@/lib/types';

interface GlossaryCardProps {
  term: GlossaryTerm;
}

const categoryLabels: Record<string, { label: string; variant: 'success' | 'info' | 'warning' | 'purple' | 'default' }> = {
  fiscal: { label: '💰 Fiscal', variant: 'success' },
  comptable: { label: '📊 Comptable', variant: 'info' },
  juridique: { label: '⚖️ Juridique', variant: 'warning' },
  investissement: { label: '🏠 Investissement', variant: 'purple' },
  general: { label: '📚 Général', variant: 'default' }
};

export function GlossaryCard({ term }: GlossaryCardProps) {
  const categoryInfo = categoryLabels[term.category] || categoryLabels.general;

  return (
    <Link href={`/glossaire/${term.slug}`} className="group block h-full">
      <Card className="h-full p-6 flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center group-hover:from-emerald-500/30 group-hover:to-teal-500/30 transition-colors">
            <span className="text-2xl">📖</span>
          </div>
          <Badge variant={categoryInfo.variant}>{categoryInfo.label}</Badge>
        </div>
        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{term.term}</h3>
        <p className="text-slate-400 text-sm flex-1 line-clamp-3">{term.definition}</p>
        <div className="pt-4 mt-4 border-t border-slate-700/50">
          <span className="text-emerald-400 text-sm font-medium">En savoir plus →</span>
        </div>
      </Card>
    </Link>
  );
}
