'use client';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

const variantStyles = {
  primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-lg shadow-primary-500/25',
  secondary: 'bg-dark-800 text-white hover:bg-dark-700 border border-dark-700',
  outline: 'bg-transparent border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white',
};

const sizeStyles = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-base', lg: 'px-8 py-4 text-lg' };

export function Button({ children, variant = 'primary', size = 'md', href, onClick, className = '', icon, iconPosition = 'right', fullWidth = false }: ButtonProps) {
  const baseStyles = `inline-flex items-center justify-center gap-2 font-heading font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 ${variantStyles[variant]} ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''} ${className}`;
  const content = (
    <>
      {icon && iconPosition === 'left' && <span>{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span>{icon}</span>}
    </>
  );
  if (href) {
    return <motion.a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className={baseStyles} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>{content}</motion.a>;
  }
  return <motion.button type="button" onClick={onClick} className={baseStyles} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>{content}</motion.button>;
}
