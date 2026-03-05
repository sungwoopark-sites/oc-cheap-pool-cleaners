const testimonials = [
  {
    name: "Mike T.",
    location: "Irvine, CA",
    rating: 5,
    text: "Switched from a big company charging $200/month. Ryan charges $95 and my pool looks better than ever. No brainer.",
  },
  {
    name: "Sarah K.",
    location: "Huntington Beach, CA",
    rating: 5,
    text: "Super responsive, always on time, and my pool water is crystal clear. Best value in OC, hands down.",
  },
  {
    name: "David R.",
    location: "Anaheim, CA",
    rating: 5,
    text: "Had a green pool nightmare. Ryan came out same day, had it cleared up in 2 days. Prices are very fair for the quality.",
  },
  {
    name: "Linda M.",
    location: "Newport Beach, CA",
    rating: 5,
    text: "Love that I can text Ryan directly. So refreshing compared to big pool companies. Pool has never been cleaner.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Reviews</span>
          <h2
            className="mt-2 text-4xl lg:text-5xl font-black text-slate-900"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Happy Pool Owners in OC
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">&quot;{t.text}&quot;</p>
              <div>
                <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                <p className="text-slate-400 text-xs">{t.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating badge */}
        <div className="mt-10 flex justify-center">
          <div className="bg-white rounded-2xl px-8 py-4 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="text-3xl">⭐</div>
            <div>
              <p className="font-black text-slate-900 text-xl">4.9 / 5.0</p>
              <p className="text-slate-400 text-sm">Based on 80+ Google Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
