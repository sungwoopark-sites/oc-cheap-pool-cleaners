"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-emerald-500 rounded-lg flex items-center justify-center text-white text-lg">
              💧
            </div>
            <div>
              <span className="font-black text-emerald-900 text-sm leading-tight block" style={{ fontFamily: "Montserrat, sans-serif" }}>
                OC CHEAP POOL CLEANERS
              </span>
              <span className="text-xs text-emerald-600">Orange County&apos;s Affordable Pool Service</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-7">
            {["Pricing", "Services", "Why Us", "Service Area", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-slate-600 hover:text-emerald-600 font-medium text-sm transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-5 py-2 rounded-full transition-colors"
            >
              Get Free Quote
            </a>
          </div>

          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-emerald-100 px-4 py-4 flex flex-col gap-4">
          {["Pricing", "Services", "Why Us", "Service Area", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-slate-700 font-medium" onClick={() => setOpen(false)}>
              {item}
            </a>
          ))}
          <a href="#contact" className="bg-emerald-500 text-white font-bold text-center px-4 py-3 rounded-full">
            Get Free Quote
          </a>
        </div>
      )}
    </nav>
  );
}
