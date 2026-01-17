'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              <span className="text-lg font-bold text-white">LMNP<span className="text-emerald-400">Expert</span></span>
            </Link>
            <p className="text-slate-400 text-sm">Votre guide expert pour la fiscalité LMNP.</p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Blog</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/blog" className="text-slate-400 hover:text-white">Tous les articles</Link></li>
              <li><Link href="/categories/regimes-fiscaux" className="text-slate-400 hover:text-white">Régimes fiscaux</Link></li>
              <li><Link href="/categories/amortissements" className="text-slate-400 hover:text-white">Amortissements</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/glossaire" className="text-slate-400 hover:text-white">Glossaire LMNP</Link></li>
              <li><Link href="/simulateur" className="text-slate-400 hover:text-white">Simulateur fiscal</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-3">Recevez nos conseils fiscaux.</p>
            <input type="email" placeholder="Votre email" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500" />
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-800/50 text-center text-slate-500 text-sm">
          © 2025 LMNP Expert. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
