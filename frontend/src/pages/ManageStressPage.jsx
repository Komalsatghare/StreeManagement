import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import ImmediateReliefSection from '../components/manageStress/ImmediateReliefSection';
import PhysicalWellnessSection from '../components/manageStress/PhysicalWellnessSection';
import SelfReflectionSection from '../components/manageStress/SelfReflectionSection';
import SelfCareSection from '../components/manageStress/SelfCareSection';

const MotionDiv = motion.div;

export default function ManageStressPage() {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-800 font-sans antialiased">
      <div className="border-b border-slate-200/70 bg-white/90 backdrop-blur-xl sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 py-4 flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm font-medium">Back to home</span>
          </Link>
        </div>
      </div>

      <main className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <MotionDiv
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
            <Sparkles className="h-6 w-6" aria-hidden />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Manage stress
          </h1>
          <p className="mt-2 text-slate-600">
            Different techniques work for different people. Explore what helps you.
          </p>
        </MotionDiv>

        <ImmediateReliefSection />
        <PhysicalWellnessSection />
        <SelfReflectionSection />
        <SelfCareSection />

        <MotionDiv
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl bg-slate-100 border border-slate-200 p-4 text-center"
        >
          <p className="text-sm text-slate-600 italic">
            Not every technique works for everyone. Try what feels right, and be patient with yourself.
          </p>
        </MotionDiv>
      </main>
    </div>
  );
}
