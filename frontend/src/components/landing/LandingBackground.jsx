import React from 'react';

export default function LandingBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden>
      <div className="absolute top-[15%] left-[10%] w-72 h-72 rounded-full bg-indigo-200/30 blur-3xl animate-float" />
      <div className="absolute top-[40%] right-[5%] w-96 h-96 rounded-full bg-amber-200/25 blur-3xl animate-float" style={{ animationDelay: '-2s' }} />
      <div className="absolute bottom-[20%] left-[20%] w-64 h-64 rounded-full bg-emerald-200/25 blur-3xl animate-float" style={{ animationDelay: '-4s' }} />
    </div>
  );
}
