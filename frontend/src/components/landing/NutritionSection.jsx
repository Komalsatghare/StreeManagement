import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Sparkles } from 'lucide-react';

export default function NutritionSection() {
  return (
    <section id="nutrition" className="relative z-10 py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50/80 to-rose-50 p-8 sm:p-10 border-2 border-amber-200/60 shadow-xl shadow-amber-200/20"
        >
          {/* Decorative floating elements */}
          <motion.span
            animate={{ y: [0, -6, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-6 right-8 text-4xl opacity-60"
            aria-hidden
          >
            🥗
          </motion.span>
          <motion.span
            animate={{ y: [0, 6, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-8 left-6 text-3xl opacity-50"
            aria-hidden
          >
            🍌
          </motion.span>

          <div className="relative text-center">
            <motion.div
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/90 text-amber-900 mb-5 shadow-lg"
            >
              <UtensilsCrossed className="h-7 w-7" aria-hidden />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl sm:text-2xl font-semibold text-slate-800 max-w-2xl mx-auto leading-snug"
            >
              Fill your tummy, feel happy — let the food fight with the stress.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-2 text-slate-600 text-sm"
            >
              What you eat can calm your mind. Discover stress-busting foods and simple habits.
            </motion.p>
            <Link to="/nutrition">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-400/30 hover:shadow-amber-400/50 transition-all"
              >
                <Sparkles className="h-5 w-5" />
                Nutrition
              </motion.span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
