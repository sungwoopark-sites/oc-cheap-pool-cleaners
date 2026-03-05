export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #064e3b 0%, #065f46 50%, #059669 100%)" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-400/20 border border-emerald-400/30 text-emerald-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Orange County&apos;s Most Affordable Pool Service
            </div>

            <h1
              className="text-5xl sm:text-6xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Clean Pool.
              <br />
              <span className="text-emerald-400">Cheap Price.</span>
              <br />
              Every Week.
            </h1>

            <p className="text-xl text-emerald-100 mb-8 max-w-lg leading-relaxed">
              Professional pool cleaning in Orange County at prices that won&apos;t break the bank.
              No contracts. No hidden fees. Just a clean pool, every time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 text-emerald-800 font-black text-lg px-8 py-4 rounded-full transition-all shadow-xl hover:scale-105"
              >
                Get a Free Quote →
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 bg-emerald-500/30 hover:bg-emerald-500/40 text-white font-bold text-lg px-8 py-4 rounded-full transition-all border border-emerald-400/40"
              >
                See Our Prices
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {[
                "No Long-Term Contracts",
                "Licensed & Insured",
                "Free First Visit",
                "Same-Week Service",
              ].map((b) => (
                <div key={b} className="flex items-center gap-2 text-emerald-200 text-sm font-medium">
                  <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {b}
                </div>
              ))}
            </div>
          </div>

          {/* Price callout card */}
          <div className="hidden lg:flex justify-center">
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-sm w-full text-center">
              <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-2">Starting at just</p>
              <div className="text-7xl font-black text-emerald-600 mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
                $75
              </div>
              <p className="text-slate-600 font-semibold mb-4">per month</p>
              <div className="border-t border-slate-100 pt-4 space-y-2 text-sm text-left">
                {[
                  "Weekly pool skimming",
                  "Chemical balance check",
                  "Filter cleaning",
                  "Equipment inspection",
                ].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-slate-600">
                    <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </div>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-6 block bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition-colors"
              >
                Get Started Today
              </a>
              <p className="mt-2 text-xs text-slate-400">No setup fee · Cancel anytime</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
