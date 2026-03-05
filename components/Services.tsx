const services = [
  {
    emoji: "🧹",
    title: "Weekly Cleaning",
    desc: "Skim, brush, vacuum — your pool cleaned top to bottom every week.",
  },
  {
    emoji: "🧪",
    title: "Chemical Balancing",
    desc: "pH, chlorine, alkalinity — we test and balance your water chemistry.",
  },
  {
    emoji: "🔧",
    title: "Equipment Repair",
    desc: "Pump, filter, heater issues? We diagnose and fix it fast.",
  },
  {
    emoji: "🌿",
    title: "Algae Treatment",
    desc: "Green pool? We shock, brush, and restore clarity in 24–48 hours.",
  },
  {
    emoji: "💧",
    title: "Pool Drain & Refill",
    desc: "Full drains for TDS reset or replastering prep, with water testing.",
  },
  {
    emoji: "🏊",
    title: "Opening & Closing",
    desc: "Spring opening and fall winterization services for seasonal pools.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Services</span>
          <h2
            className="mt-2 text-4xl lg:text-5xl font-black text-slate-900"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Everything Your Pool Needs
          </h2>
          <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
            From routine maintenance to urgent repairs — we handle it all at affordable rates.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group p-6 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-50 transition-all"
            >
              <div className="text-4xl mb-4">{s.emoji}</div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
