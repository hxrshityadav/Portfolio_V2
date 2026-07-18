import Blog from '@/components/landing/Blog';
import Github from '@/components/landing/Github';
import Hero, { HeroDetails } from '@/components/landing/Hero';
import Work from '@/components/landing/Projects';
import Setup from '@/components/landing/Setup';
import Skills from '@/components/landing/Skills';
import React from 'react';

export default function page() {
  return (
    <div className="bg-background relative min-h-screen w-full transition-colors duration-300">
      {/* Hero Component */}
      <Hero />

      {/* Main Flowing Content Column */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col px-4 pt-[316px] pb-0">
        <HeroDetails />
        <Work />
        <Github />
        <Skills />
        <Blog />
        <Setup />
      </div>
    </div>
  );
}
