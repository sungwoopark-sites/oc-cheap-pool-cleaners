export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💧</span>
              <span className="font-black text-white text-sm" style={{ fontFamily: "Montserrat, sans-serif" }}>
                OC CHEAP POOL CLEANERS
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Affordable pool cleaning and maintenance for Orange County homeowners. Quality service, honest prices.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Pricing", "Services", "Why Us", "Service Area", "Contact"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(" ", "-")}`} className="hover:text-emerald-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact Ryan</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="tel:9493334567" className="hover:text-emerald-400 transition-colors">(949) 333-4567</a></li>
              <li><a href="mailto:ryan@occheappoolcleaners.com" className="hover:text-emerald-400 transition-colors">ryan@occheappoolcleaners.com</a></li>
              <li>Orange County, California</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">© {new Date().getFullYear()} OC Cheap Pool Cleaners. All rights reserved.</p>
          <p className="text-xs">Licensed & Insured · Serving All of Orange County</p>
        </div>
      </div>
    </footer>
  );
}
