import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Leaf } from 'lucide-react';
import WellbeingHero from '../components/wellbeing/WellbeingHero';
import MoodCheckSection from '../components/wellbeing/MoodCheckSection';
import WellbeingLevelsSection from '../components/wellbeing/WellbeingLevelsSection';
import SafeSpaceSection from '../components/wellbeing/SafeSpaceSection';
import CalmingPlanSection from '../components/wellbeing/CalmingPlanSection';
import BreathingAffirmationSection from '../components/wellbeing/BreathingAffirmationSection';
import RelaxationSection from '../components/wellbeing/RelaxationSection';

export default function WellBeingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50/30 via-slate-50/50 to-sky-50/30 text-slate-800 font-sans antialiased">
      {/* Minimal, gentle header */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-10 border-b border-slate-200/50 bg-white/80 backdrop-blur-md"
      >
        <div className="mx-auto max-w-xl px-4 py-3 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span className="flex items-center gap-1.5 text-slate-700 font-medium text-sm">
            <Leaf className="h-4 w-4 text-emerald-500" />
            Stress Relief
          </span>
        </div>
      </motion.header>

      <main className="mx-auto max-w-xl px-4 py-6 sm:py-8 pb-16">
        <WellbeingHero />
        <MoodCheckSection />
        <WellbeingLevelsSection />
        <SafeSpaceSection />
        <CalmingPlanSection />
        <BreathingAffirmationSection />
        <RelaxationSection />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-slate-500 text-sm mt-12 max-w-sm mx-auto"
        >
          Not every technique works for everyone. Take what helps and leave the rest. You know yourself best.
        </motion.p>
      </main>
    </div>
  );
}
