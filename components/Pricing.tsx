const plans = [
  {
    name: "Basic Clean",
    price: 75,
    period: "month",
    description: "Perfect for standard residential pools up to 10,000 gallons.",
    features: [
      "Weekly skimming & brushing",
      "Chemical balance check",
      "Basket cleaning",
      "Visual equipment check",
      "Monthly report",
    ],
    cta: "Start Basic",
    highlight: false,
  },
  {
    name: "Full Service",
    price: 120,
    period: "month",
    description: "Most popular. Complete care for pools up to 20,000 gallons.",
    features: [
      "Everything in Basic",
      "Tile & waterline scrub",
      "Filter backwash",
      "Algae prevention treatment",
      "Water testing log",
      "Priority scheduling",
    ],
    cta: "Start Full Service",
    highlight: true,
  },
  {
    name: "Premium",
    price: 175,
    period: "month",
    description: "White-glove service for large or specialty pools.",
    features: [
      "Everything in Full Service",
      "Twice-weekly service",
      "Equipment tune-up",
      "Quarterly deep clean",
      "24/7 text support",
      "Annual drain & refill",
    ],
    cta: "Start Premium",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
            Transparent Pricing
          </span>
          <h2
            className="mt-2 text-4xl lg:text-5xl font-black text-slate-900"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            No Surprises. No Hidden Fees.
          </h2>
          <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
            We believe pool service should be affordable. Pick a plan and get started — cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col ${
                plan.highlight
                  ? "bg-emerald-600 text-white shadow-2xl shadow-emerald-200 scale-105"
                  : "bg-white border border-slate-200 shadow-sm"
              }`}
            >
              {plan.highlight && (
                <div className="bg-white/20 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit mb-4">
                  Most Popular
                </div>
              )}
              <h3 className={`text-xl font-black mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}
                style={{ fontFamily: "Montserrat, sans-serif" }}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-5 ${plan.highlight ? "text-emerald-100" : "text-slate-500"}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className={`text-5xl font-black ${plan.highlight ? "text-white" : "text-emerald-600"}`}
                  style={{ fontFamily: "Montserrat, sans-serif" }}>
                  ${plan.price}
                </span>
                <span className={`text-sm ml-1 ${plan.highlight ? "text-emerald-200" : "text-slate-400"}`}>
                  /{plan.period}
                </span>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlight ? "text-emerald-50" : "text-slate-600"}`}>
                    <svg className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? "text-emerald-200" : "text-emerald-500"}`}
                      fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center font-bold py-3 rounded-xl transition-colors ${
                  plan.highlight
                    ? "bg-white text-emerald-700 hover:bg-emerald-50"
                    : "bg-emerald-500 text-white hover:bg-emerald-600"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-8">
          All plans include free service call assessment. One-time pools & repairs also available — <a href="#contact" className="text-emerald-600 underline font-medium">contact us for a quote</a>.
        </p>
      </div>
    </section>
  );
}
