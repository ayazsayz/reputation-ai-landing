/**
 * RepuAI Navbar — Luminous Depth Design
 * Sticky with scroll-triggered background transition
 * Deep Indigo / Electric Blue brand colors
 */
import { useState, useEffect } from "react";
import { Menu, X, Star } from "lucide-react";
import { useLocation } from "wouter";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [, navigate] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Solutions", href: "#solutions" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Resources", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-[0_2px_32px_rgba(49,46,129,0.10)] border-b border-indigo-100/80"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#312E81] to-[#2563EB] flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow duration-200">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                {/* Stylized R with star leg — RepuAI brand mark */}
                <path d="M4 3.5h6.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5H4V3.5z" fill="white" opacity="0.95"/>
                <path d="M9.5 10.5L13 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                <path d="M13 15l1.8-1.8" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="14.5" cy="15" r="1.2" fill="#F59E0B"/>
              </svg>
            </div>
            <span
              className="text-xl font-extrabold tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="text-[#312E81]">Ovation</span>
              {/* <span className="text-[#2563EB]">AI</span> */}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#2563EB] rounded-lg hover:bg-blue-50 transition-all duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#312E81] transition-colors duration-150"
            >
              Login
            </a>
            <a
              href="/demo"
              className="px-4 py-2 text-sm font-medium text-[#2563EB] border border-[#2563EB]/30 rounded-xl hover:bg-blue-50 transition-all duration-150"
            >
              Book Demo
            </a>
            <a
              href="#"
              className="btn-ripple px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#312E81] to-[#2563EB] rounded-xl shadow-md shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
            >
              Start Free Trial
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 shadow-xl">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium text-slate-700 hover:text-[#2563EB] hover:bg-blue-50 rounded-xl transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-2">
              <a href="#" className="px-4 py-3 text-sm font-medium text-slate-600 text-center">Login</a>
              <a href="/demo" onClick={() => setMobileOpen(false)} className="px-4 py-3 text-sm font-semibold text-[#2563EB] border border-[#2563EB]/30 rounded-xl text-center hover:bg-blue-50 transition-colors block">Book Demo</a>
              <a href="#" className="px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#312E81] to-[#2563EB] rounded-xl text-center">Start Free Trial</a>
            </div>
          </div>
        </div>
      )}

    </header>
  );
}
