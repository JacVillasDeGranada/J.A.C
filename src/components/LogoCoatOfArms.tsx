import React from 'react';
import logoPath from '../assets/images/escudo_villas_granada_1786255180409.jpg';

interface LogoCoatOfArmsProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'floating-radial' | 'badge-glow' | 'hero-crest';
  className?: string;
  showBadgeBorder?: boolean;
  onClick?: () => void;
}

export const LogoCoatOfArms: React.FC<LogoCoatOfArmsProps> = ({
  size = 'md',
  variant = 'floating-radial',
  className = '',
  showBadgeBorder = false,
  onClick
}) => {
  // Dimensions
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-14 h-14',
    lg: 'w-24 h-24 sm:w-28 sm:h-28',
    xl: 'w-36 h-36 sm:w-44 sm:h-44',
    '2xl': 'w-56 h-56 sm:w-72 sm:h-72'
  }[size];

  // Radial Mask Inline Style (Eradicates harsh square bounding box)
  const radialMaskStyle = {
    maskImage: 'radial-gradient(circle at 50% 50%, black 58%, transparent 96%)',
    WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 58%, transparent 96%)',
  };

  const softEdgeMaskStyle = {
    maskImage: 'radial-gradient(ellipse at 50% 50%, black 50%, transparent 92%)',
    WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 50%, transparent 92%)',
  };

  return (
    <div
      onClick={onClick}
      className={`relative group inline-flex items-center justify-center ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* 1. Ambient Golden Backlight Aura (Gives 3D depth floating off dark backgrounds) */}
      <div
        className="absolute inset-0 -m-3 sm:-m-5 rounded-full bg-gradient-to-r from-amber-500/30 via-amber-400/20 to-amber-600/30 blur-2xl opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none"
      />

      {/* 2. Secondary Core Golden Ring Glow */}
      <div
        className="absolute inset-0 rounded-full bg-amber-500/15 blur-lg group-hover:bg-amber-400/25 transition-colors duration-500 pointer-events-none"
      />

      {/* 3. Optional Soft Gold Ring Outline for Badge Variant */}
      {showBadgeBorder && (
        <div className="absolute inset-0 -m-1 rounded-full border border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.25)] pointer-events-none" />
      )}

      {/* 4. Main Image with Radial Mask & Multi-Layer Drop Shadow (No square borders!) */}
      <div
        style={variant === 'hero-crest' ? softEdgeMaskStyle : radialMaskStyle}
        className={`relative ${sizeClasses} overflow-hidden flex items-center justify-center transition-all duration-500 group-hover:scale-105 transform`}
      >
        <img
          src={logoPath}
          alt="Escudo Oficial JAC Villas de Granada"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] contrast-[1.05] brightness-[1.02]"
        />
      </div>

      {/* 5. Bottom Floating Shadow Reflector (Enhances 3D suspension effect) */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-2 bg-black/80 blur-md rounded-full pointer-events-none opacity-90 group-hover:w-4/5 group-hover:opacity-100 transition-all" />
    </div>
  );
};
