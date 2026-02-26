import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

export default function ManageStressSection() {
  return (
    <section id="manage-stress" className="relative z-10 py-16 sm:py-20 bg-gradient-to-b from-slate-50/80 to-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
            <Layers className="h-6 w-6" aria-hidden />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Manage stress
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-slate-600">
            Explore techniques for immediate relief, physical wellness, self reflection, and self care.
          </p>
          <Link to="/manage-stress">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-600 transition-colors"
            >
              <Layers className="h-4 w-4" />
              Explore techniques
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
