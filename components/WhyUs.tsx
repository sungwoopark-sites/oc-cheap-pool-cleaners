const reasons = [
  {
    icon: "💰",
    title: "Unbeatable Value",
    desc: "We keep overhead low so you pay less. No franchise fees passed on to you — just honest, local pricing.",
  },
  {
    icon: "📅",
    title: "No Long-Term Contracts",
    desc: "Month-to-month service. We earn your business every week. Cancel anytime — no questions asked.",
  },
  {
    icon: "⚡",
    title: "Same-Week Start",
    desc: "Get your first service scheduled within the same week you sign up. No long waiting lists.",
  },
  {
    icon: "🏆",
    title: "Licensed & Insured",
    desc: "We're fully licensed and carry liability insurance. Your property and pool are always protected.",
  },
  {
    icon: "📱",
    title: "Easy Communication",
    desc: "Text or call Ryan directly. No call centers, no ticket systems — real answers from a real person.",
  },
  {
    icon: "📸",
    title: "Service Reports",
    desc: "After every visit you get a summary of what was done, chemical readings, and any observations.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-emerald-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-emerald-200 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2
            className="mt-2 text-4xl lg:text-5xl font-black text-white"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Affordable Doesn&apos;t Mean Cheap Quality
          </h2>
          <p className="mt-4 text-xl text-emerald-100 max-w-2xl mx-auto">
            Ryan Pound and his team deliver professional-grade service at prices that make sense for OC homeowners.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="bg-white/10 hover:bg-white/20 rounded-2xl p-6 transition-colors">
              <div className="text-4xl mb-4">{r.icon}</div>
              <h3 className="font-bold text-white text-lg mb-2">{r.title}</h3>
              <p className="text-emerald-100 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
