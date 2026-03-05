const cities = [
  "Irvine", "Anaheim", "Santa Ana", "Huntington Beach", "Garden Grove",
  "Orange", "Fullerton", "Costa Mesa", "Mission Viejo", "Westminster",
  "Newport Beach", "Laguna Beach", "Lake Forest", "Tustin", "Yorba Linda",
  "Placentia", "Brea", "Buena Park", "Fountain Valley", "Laguna Niguel",
  "Dana Point", "San Clemente", "Rancho Santa Margarita", "Aliso Viejo", "Seal Beach",
];

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Where We Work</span>
          <h2
            className="mt-2 text-4xl lg:text-5xl font-black text-slate-900"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            We Cover All of Orange County
          </h2>
          <p className="mt-4 text-xl text-slate-500 max-w-xl mx-auto">
            From Seal Beach to San Clemente — if you&apos;re in OC, we come to you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200" style={{ height: "400px" }}>
              <iframe
                title="OC Cheap Pool Cleaners Service Area"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.2740745818!2d-118.11901767871094!3d33.75400449999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc925c54d5e0e9%3A0xa1d88e4a77be36e7!2sOrange%20County%2C%20CA!5e0!3m2!1sen!2sus!4v1709000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6">
            <h3 className="font-black text-slate-900 mb-4 text-lg" style={{ fontFamily: "Montserrat, sans-serif" }}>Cities We Serve</h3>
            <div className="grid grid-cols-2 gap-y-1.5">
              {cities.map((city) => (
                <div key={city} className="flex items-center gap-1.5 text-slate-600 text-sm">
                  <span className="text-emerald-500 text-xs">●</span> {city}
                </div>
              ))}
            </div>
            <div className="mt-5 p-4 bg-emerald-50 rounded-xl">
              <p className="text-emerald-800 text-sm font-medium">Not on the list?</p>
              <p className="text-emerald-600 text-sm mt-1">
                <a href="#contact" className="underline font-medium">Contact us</a> — we may still serve you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
