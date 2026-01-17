'use client';

import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'gradient';
  hover?: boolean;
}

export function Card({ className, variant = 'default', hover = true, children, ...props }: CardProps) {
  const variants = {
    default: 'bg-slate-800/50 border border-slate-700/50',
    gradient: 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50'
  };
  
  const hoverStyles = hover ? 'hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-1 hover:border-slate-600/50' : '';

  return (
    <div className={cn('rounded-2xl overflow-hidden transition-all duration-300', variants[variant], hoverStyles, className)} {...props}>
      {children}
    </div>
  );
}
