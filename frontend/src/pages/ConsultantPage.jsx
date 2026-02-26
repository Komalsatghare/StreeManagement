import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, UserPlus, Stethoscope, Activity, Phone, MapPin } from 'lucide-react';

const recommendedDoctors = [
  { name: 'Dr. Sarah Chen', role: 'General Physician', area: 'Downtown', phone: '(555) 123-4567', icon: Stethoscope },
  { name: 'Dr. James Wilson', role: 'Mental Health Specialist', area: 'North Campus', phone: '(555) 234-5678', icon: Stethoscope },
];

const recommendedPhysiotherapists = [
  { name: 'Emily Rodriguez', role: 'Physiotherapist', area: 'Central Wellness', phone: '(555) 345-6789', icon: Activity },
  { name: 'Michael Park', role: 'Sports & Rehabilitation', area: 'East Side Clinic', phone: '(555) 456-7890', icon: Activity },
];

export default function ConsultantPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    typeOfSupport: '',
    email: '',
    referencePhone: '',
    age: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col">
      <header className="border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <span className="flex items-center gap-1.5 text-slate-700 font-medium text-sm">
            <UserPlus className="h-4 w-4 text-emerald-500" />
            Connect to a consultant
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8 pb-8 flex-1 w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-xl font-semibold text-slate-900 sm:text-2xl">
            Connect to a consultant
          </h1>
          <p className="mt-1 text-slate-600 text-sm">
            Find nearby support and submit your details. We'll help you get in touch.
          </p>
        </motion.div>

        {/* Recommended professionals */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-lg font-semibold text-slate-800 mb-3">Recommended nearby</h2>
          <p className="text-slate-600 text-sm mb-4">Doctors and physiotherapists in your area.</p>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-slate-600 mb-2">Doctors</h3>
              <div className="space-y-2">
                {recommendedDoctors.map((doc) => {
                  const Icon = doc.icon;
                  return (
                    <div
                      key={doc.name}
                      className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3"
                    >
                      <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900">{doc.name}</p>
                        <p className="text-sm text-slate-600">{doc.role}</p>
                        <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="h-3.5 w-3.5" /> {doc.area}
                        </p>
                        <a href={`tel:${doc.phone}`} className="text-sm text-emerald-600 flex items-center gap-1 mt-1 hover:underline">
                          <Phone className="h-3.5 w-3.5" /> {doc.phone}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-600 mb-2">Physiotherapists</h3>
              <div className="space-y-2">
                {recommendedPhysiotherapists.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.name}
                      className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3"
                    >
                      <div className="rounded-lg bg-sky-100 p-2 text-sky-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900">{p.name}</p>
                        <p className="text-sm text-slate-600">{p.role}</p>
                        <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="h-3.5 w-3.5" /> {p.area}
                        </p>
                        <a href={`tel:${p.phone}`} className="text-sm text-sky-600 flex items-center gap-1 mt-1 hover:underline">
                          <Phone className="h-3.5 w-3.5" /> {p.phone}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Form */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Request support</h2>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center"
            >
              <p className="font-medium text-emerald-800">Your form has been submitted.</p>
              <p className="text-sm text-emerald-700 mt-1">We'll get in touch with you soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="e.g. (555) 000-0000"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  value={form.address}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Street, city, state"
                />
              </div>
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-slate-700 mb-1">Age</label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="1"
                  max="120"
                  value={form.age}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Age"
                />
              </div>
              <div>
                <label htmlFor="typeOfSupport" className="block text-sm font-medium text-slate-700 mb-1">Type of support needed</label>
                <select
                  id="typeOfSupport"
                  name="typeOfSupport"
                  value={form.typeOfSupport}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="">Select...</option>
                  <option value="counseling">Counseling</option>
                  <option value="physiotherapy">Physiotherapy</option>
                  <option value="general">General health</option>
                  <option value="mental-health">Mental health</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="referencePhone" className="block text-sm font-medium text-slate-700 mb-1">Reference phone number</label>
                <input
                  id="referencePhone"
                  name="referencePhone"
                  type="tel"
                  value={form.referencePhone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Optional emergency or reference contact"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-emerald-600 text-white py-3 font-semibold hover:bg-emerald-700 transition-colors"
              >
                Submit
              </button>
            </form>
          )}
        </motion.section>
      </main>

      {/* Footer - Emergency & Crisis Resources */}
      <footer className="border-t border-slate-200 bg-slate-100 mt-auto">
        <div className="mx-auto max-w-2xl px-4 py-6">
          <h3 className="text-sm font-semibold text-slate-800 mb-3">Emergency & Crisis Resources</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><strong>Campus Security:</strong> (555) 000-0000 (24/7)</li>
            <li><strong>National Suicide Prevention Lifeline:</strong> 988 or 1-800-273-8255</li>
            <li><strong>Crisis Text Line:</strong> Text "HELLO" to 741741</li>
            <li><strong>Campus Counseling Emergency Line:</strong> (555) 111-2222 (After hours)</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
