import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wind } from 'lucide-react';

export default function LandingCta() {
  return (
    <section className="relative z-10 border-t border-slate-200/60 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 px-6 py-12 text-center shadow-xl shadow-emerald-500/20 sm:px-10 sm:py-14"
        >
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            You deserve to feel calmer
          </h2>
          <p className="mx-auto mt-2 max-w-md text-emerald-100">
            Try a breathing exercise, or just sit for a minute. You're already doing something good by being here.
          </p>
          <Link to="/breathe">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-emerald-800 shadow-lg hover:bg-emerald-50 transition-colors"
            >
              Take a breath
              <Wind className="h-5 w-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
