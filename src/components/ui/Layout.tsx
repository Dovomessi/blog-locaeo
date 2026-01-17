'use client';

import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div' | 'article' | 'aside' | 'main';
  variant?: 'default' | 'dark' | 'gradient' | 'light';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const sectionVariants = {
  default: 'bg-white',
  dark: 'bg-midnight text-white',
  gradient: 'bg-gradient-hero text-white',
  light: 'bg-gray-50',
};

const paddingVariants = {
  none: '',
  sm: 'py-8 md:py-12',
  md: 'py-12 md:py-16',
  lg: 'py-16 md:py-24',
  xl: 'py-24 md:py-32',
};

export function Section({
  as: Component = 'section',
  variant = 'default',
  padding = 'lg',
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn(
        sectionVariants[variant],
        paddingVariants[padding],
        'relative overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

const containerSizes = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[90rem]',
  full: 'max-w-full',
};

export function Container({
  size = 'lg',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto px-4 sm:px-6 lg:px-8',
        containerSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 5 | 6;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  responsive?: boolean;
}

const gapVariants = {
  sm: 'gap-4',
  md: 'gap-6',
  lg: 'gap-8',
  xl: 'gap-12',
};

export function Grid({
  cols = 3,
  gap = 'md',
  responsive = true,
  className,
  children,
  ...props
}: GridProps) {
  const gridCols = responsive
    ? {
        1: 'grid-cols-1',
        2: 'grid-cols-1 md:grid-cols-2',
        3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
        4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
        5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
        6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6',
      }
    : {
        1: 'grid-cols-1',
        2: 'grid-cols-2',
        3: 'grid-cols-3',
        4: 'grid-cols-4',
        5: 'grid-cols-5',
        6: 'grid-cols-6',
      };

  return (
    <div
      className={cn('grid', gridCols[cols], gapVariants[gap], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export default Section;
