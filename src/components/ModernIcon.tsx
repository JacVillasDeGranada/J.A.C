import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface ModernIconProps {
  icon: LucideIcon;
  className?: string;
  containerClassName?: string;
  variant?: 'primary' | 'amber' | 'emerald' | 'blue' | 'rose' | 'stone' | 'purple';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withBackground?: boolean;
}

export const ModernIcon: React.FC<ModernIconProps> = ({
  icon: Icon,
  className = '',
  containerClassName = '',
  variant = 'amber',
  size = 'md',
  withBackground = true
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8'
  };

  const containerSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl',
    xl: 'w-16 h-16 rounded-3xl'
  };

  const variants = {
    primary: 'text-stone-100 bg-stone-800/50 border-stone-700/50',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20 group-hover:bg-amber-500/20 group-hover:border-amber-500/40',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/40',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20 group-hover:bg-blue-500/20 group-hover:border-blue-500/40',
    rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20 group-hover:bg-rose-500/20 group-hover:border-rose-500/40',
    stone: 'text-stone-300 bg-stone-800/40 border-stone-700/40 group-hover:bg-stone-800/60 group-hover:border-stone-700/60',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20 group-hover:bg-purple-500/20 group-hover:border-purple-500/40'
  };

  const glowColors = {
    primary: 'rgba(255,255,255,0.1)',
    amber: 'rgba(245,158,11,0.3)',
    emerald: 'rgba(16,185,129,0.3)',
    blue: 'rgba(59,130,246,0.3)',
    rose: 'rgba(244,63,94,0.3)',
    stone: 'rgba(168,162,158,0.2)',
    purple: 'rgba(168,85,247,0.3)'
  };

  if (!withBackground) {
    return (
      <motion.span 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className={`group inline-flex items-center justify-center ${containerClassName}`}
      >
        <Icon 
          className={`${sizes[size]} ${className}`} 
          strokeWidth={1.5}
          fill="currentColor" 
          fillOpacity={0.15}
        />
      </motion.span>
    );
  }

  return (
    <motion.div 
      whileHover={{ y: -2, scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`
        group relative flex items-center justify-center border backdrop-blur-md
        cursor-pointer
        ${containerSizes[size]} 
        ${variants[variant]} 
        ${containerClassName}
      `}
      style={{
        boxShadow: `inset 0 1px 1px rgba(255,255,255,0.05), 0 4px 10px rgba(0,0,0,0.2)`
      }}
    >
      <div className="absolute inset-0 rounded-inherit opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
            style={{ boxShadow: `0 0 20px ${glowColors[variant]}` }} 
      />
      <motion.div
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        className="flex items-center justify-center"
      >
        <Icon 
          className={`${sizes[size]} ${className}`} 
          strokeWidth={1.5}
          fill="currentColor" 
          fillOpacity={0.15}
        />
      </motion.div>
    </motion.div>
  );
};
