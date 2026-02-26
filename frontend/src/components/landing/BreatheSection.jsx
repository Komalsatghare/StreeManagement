import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wind } from 'lucide-react';

export default function BreatheSection() {
  return (
    <section id="breathe" className="relative z-10 py-16 sm:py-20 bg-gradient-to-b from-white to-slate-50/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Pause for one breath
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate-600">
            Take a moment to slow down. Try a short breathing exercise when you're ready.
          </p>
          <Link to="/breathe">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow"
            >
              Try breathing exercise
              <Wind className="h-5 w-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
