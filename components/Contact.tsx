"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", poolSize: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
            <h2
              className="mt-2 text-4xl lg:text-5xl font-black text-white mb-6"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Get Your Free Quote Today
            </h2>
            <p className="text-slate-400 text-lg mb-10">
              Tell us about your pool and we&apos;ll give you a no-obligation quote within a few hours. No pressure, no BS.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">📞</div>
                <div>
                  <p className="text-slate-400 text-sm">Call or Text Ryan</p>
                  <a href="tel:9493334567" className="text-white font-bold text-xl hover:text-emerald-400 transition-colors">
                    (949) 333-4567
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">✉️</div>
                <div>
                  <p className="text-slate-400 text-sm">Email</p>
                  <a href="mailto:ryan@occheappoolcleaners.com" className="text-white font-bold text-lg hover:text-emerald-400 transition-colors">
                    ryan@occheappoolcleaners.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">📍</div>
                <div>
                  <p className="text-slate-400 text-sm">Service Area</p>
                  <p className="text-white font-bold text-lg">All of Orange County, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            {sent ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-black text-slate-900 mb-2" style={{ fontFamily: "Montserrat, sans-serif" }}>Quote Request Sent!</h3>
                <p className="text-slate-500">Ryan will reach out within a few hours with your free quote.</p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-black text-slate-900 mb-6" style={{ fontFamily: "Montserrat, sans-serif" }}>Free Quote Request</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
                      <input type="text" required value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                      <input type="tel" value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="(949) 555-1234" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                    <input type="email" required value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Approximate Pool Size</label>
                    <select value={form.poolSize}
                      onChange={(e) => setForm({ ...form, poolSize: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                      <option value="">Select size...</option>
                      <option>Small (under 10,000 gal)</option>
                      <option>Medium (10,000–20,000 gal)</option>
                      <option>Large (20,000+ gal)</option>
                      <option>Not sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea rows={3} value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                      placeholder="Tell us about your pool, any current issues, or questions..." />
                  </div>
                  <button type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-xl transition-colors text-lg"
                    style={{ fontFamily: "Montserrat, sans-serif" }}>
                    Get My Free Quote
                  </button>
                  <p className="text-center text-xs text-slate-400">No obligation · We respond same day</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
