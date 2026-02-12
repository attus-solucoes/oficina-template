'use client';
import { AnimateOnScroll } from './AnimateOnScroll';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionTitle({ subtitle, title, description, align = 'center', className = '' }: SectionTitleProps) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'text-center mx-auto' : 'text-left'} ${className}`}>
      {subtitle && (
        <AnimateOnScroll direction="down" delay={0}>
          <span className="inline-flex items-center gap-2 text-primary-500 font-heading font-semibold uppercase tracking-[0.2em] text-sm mb-4">
            <span className="w-8 h-[2px] bg-primary-500" />
            {subtitle}
            <span className="w-8 h-[2px] bg-primary-500" />
          </span>
        </AnimateOnScroll>
      )}
      <AnimateOnScroll direction="up" delay={0.1}>
        <h2 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 text-white">{title}</h2>
      </AnimateOnScroll>
      {description && (
        <AnimateOnScroll direction="up" delay={0.2}>
          <p className="text-lg md:text-xl leading-relaxed text-dark-300">{description}</p>
        </AnimateOnScroll>
      )}
    </div>
  );
}
