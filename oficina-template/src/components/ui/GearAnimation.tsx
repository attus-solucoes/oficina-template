'use client';
import { motion } from 'framer-motion';

interface GearAnimationProps {
  className?: string;
  size?: number;
  color?: string;
  reverse?: boolean;
  speed?: number;
}

export function GearAnimation({ className = '', size = 100, color = '#f97316', reverse = false, speed = 10 }: GearAnimationProps) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 100 100" className={className} animate={{ rotate: reverse ? -360 : 360 }} transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}>
      <path fill={color} fillOpacity={0.2} stroke={color} strokeWidth={1} d="M50 10 L55 10 L57 18 A35 35 0 0 1 68 23 L74 17 L78 22 L72 28 A35 35 0 0 1 77 39 L85 41 L85 47 L77 49 A35 35 0 0 1 77 61 L85 63 L85 69 L77 67 A35 35 0 0 1 72 78 L78 84 L74 89 L68 83 A35 35 0 0 1 57 88 L55 96 L45 96 L43 88 A35 35 0 0 1 32 83 L26 89 L22 84 L28 78 A35 35 0 0 1 23 67 L15 69 L15 63 L23 61 A35 35 0 0 1 23 49 L15 47 L15 41 L23 39 A35 35 0 0 1 28 28 L22 22 L26 17 L32 23 A35 35 0 0 1 43 18 L45 10 Z M50 35 A15 15 0 1 0 50 65 A15 15 0 1 0 50 35" />
    </motion.svg>
  );
}
