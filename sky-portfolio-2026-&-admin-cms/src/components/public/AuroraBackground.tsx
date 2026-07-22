import React from 'react';

export const AuroraBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Base Sky Theme Background Gradients */}
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#030712] transition-colors duration-500" />

      {/* Floating Aurora Radial Glow 1 (Vibrant Light Blue / Cyan) */}
      <div className="absolute -top-[15%] left-[10%] w-[500px] h-[500px] sm:w-[850px] sm:h-[850px] rounded-full bg-gradient-to-br from-sky-400/25 via-cyan-400/20 to-transparent dark:from-sky-500/20 dark:via-cyan-400/15 dark:to-transparent blur-[140px] animate-pulse" />

      {/* Floating Aurora Radial Glow 2 (Azure Cyan / Neon Sky) */}
      <div className="absolute top-[35%] -right-[10%] w-[450px] h-[450px] sm:w-[750px] sm:h-[750px] rounded-full bg-gradient-to-tl from-cyan-500/20 via-sky-500/15 to-transparent dark:from-cyan-400/15 dark:via-sky-600/15 dark:to-transparent blur-[140px]" />

      {/* Floating Aurora Radial Glow 3 (Soft Glow Bottom Left) */}
      <div className="absolute -bottom-[10%] left-[20%] w-[400px] h-[400px] sm:w-[650px] sm:h-[650px] rounded-full bg-gradient-to-tr from-sky-300/25 via-teal-300/15 to-transparent dark:from-sky-700/20 dark:via-cyan-800/15 dark:to-transparent blur-[120px]" />

      {/* Subtle Noise Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};
