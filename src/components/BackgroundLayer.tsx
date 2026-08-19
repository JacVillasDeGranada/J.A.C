import React from 'react';

export const BackgroundLayer: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Dark baseline background */}
      <div className="absolute inset-0 bg-stone-950" />

      {/* Ambient Radial Gradient Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="absolute bottom-1/4 left-10 w-[650px] h-[650px] bg-blue-600/08 rounded-full blur-[160px]" />
      <div className="absolute bottom-0 right-1/4 w-[550px] h-[550px] bg-amber-500/08 rounded-full blur-[150px]" />

      {/* Subtle Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.4) 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />
    </div>
  );
};
