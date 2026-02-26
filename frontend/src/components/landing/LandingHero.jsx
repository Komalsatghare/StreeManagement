import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wind, UserPlus } from 'lucide-react';

const MotionDiv = motion.div;
const MotionSpan = motion.span;
const MotionButton = motion.button;

export default function LandingHero({ ctaCelebration }) {
  return (
    <section id="hero" className="relative z-10 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-3xl text-center relative"
        >
          {ctaCelebration && (
            <MotionDiv
              initial={{ opacity: 1, scale: 0.5 }}
              animate={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              {[...Array(12)].map((_, i) => (
                <MotionSpan
                  key={i}
                  initial={{ opacity: 0.8, x: 0, y: 0 }}
                  animate={{
                    opacity: 0,
                    x: Math.cos((i / 12) * Math.PI * 2) * 80,
                    y: Math.sin((i / 12) * Math.PI * 2) * 80,
                  }}
                  transition={{ duration: 1 }}
                  className="absolute w-2 h-2 rounded-full bg-emerald-400"
                />
              ))}
            </MotionDiv>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-tight">
            Your peace of mind{' '}
            <MotionSpan
              animate={{ opacity: [1, 0.85, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="inline-block text-emerald-600"
            >
              starts here
            </MotionSpan>
          </h1>
          <p className="mt-5 text-lg text-slate-600 sm:text-xl leading-relaxed">
            Slow down, tune in to how you feel, and build small habits that make a real difference. No pressure—just a calmer you.
          </p>
          <MotionDiv
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <MotionButton
              as={Link}
              to="/breathe"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow no-underline"
            >
              Take a breath
              <Wind className="h-5 w-5" />
            </MotionButton>
            <Link
              to="/consultant"
              className="inline-flex items-center gap-2 justify-center rounded-full border-2 border-slate-300 bg-white px-6 py-3.5 text-base font-medium text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50 transition-colors no-underline"
            >
              Connect to a consultant
              <UserPlus className="h-5 w-5" />
            </Link>
          </MotionDiv>
        </MotionDiv>
      </div>
    </section>
  );
}
