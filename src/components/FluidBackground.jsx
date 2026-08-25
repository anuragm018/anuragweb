import React from 'react';

export default function FluidBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Background radial gradient overlay */}
      <div className="absolute inset-0 bg-radial-gradient" />
      <div className="absolute inset-0 bg-grid-pattern opacity-15" />

      {/* Floating Fluid Mesh Glow Orbs */}
      <div className="absolute top-[10%] left-[15%] w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] animate-float" />
      <div className="absolute top-[45%] right-[10%] w-[30rem] h-[30rem] rounded-full bg-purple-600/10 blur-[140px] animate-float delay-1000" />
      <div className="absolute bottom-[15%] left-[20%] w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] animate-pulse-slow" />
    </div>
  );
}
