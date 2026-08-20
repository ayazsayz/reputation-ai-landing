/**
 * RepuAI Footer — Luminous Depth Design
 * Multi-column footer with social links
 */
import { Star, Twitter, Linkedin, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Product: ["Features", "AI Assistant", "QR Codes", "Analytics", "Integrations", "API Docs", "Changelog"],
  Solutions: ["Medical Clinics", "Dental Clinics", "Restaurants", "Hotels", "Salons", "Gyms", "Real Estate"],
  Resources: ["Blog", "Case Studies", "Help Center", "Webinars", "Templates", "Community"],
  Company: ["About Us", "Careers", "Press", "Partners", "Contact", "Privacy Policy", "Terms of Service"],
};

export default function Footer() {
  return (
    <footer className="bg-[#0F0E2A] text-white">
      {/* Main footer */}
      <div className="container py-16">
        <div className="grid lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#312E81] to-[#2563EB] flex items-center justify-center shadow-lg">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 4h6a4 4 0 0 1 4 4 4 4 0 0 1-4 4H4V4z" fill="white" opacity="0.9"/>
                  <path d="M10 12l3.5 4" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                  <path d="M13.5 16l1.5-1.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                <span className="text-blue-300">Repu</span>
                <span className="text-white">AI</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-xs">
              The AI-powered reputation management platform trusted by 1,000+ businesses to collect more reviews, respond faster, and grow their Google ratings.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { Icon: Twitter, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: Youtube, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-150"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="mt-6 space-y-2">
              <a href="mailto:hello@repuai.com" className="flex items-center gap-2 text-xs text-slate-400 hover:text-blue-300 transition-colors">
                <Mail size={13} />
                hello@repuai.com
              </a>
              <a href="tel:+18005551234" className="flex items-center gap-2 text-xs text-slate-400 hover:text-blue-300 transition-colors">
                <Phone size={13} />
                +1 (800) 555-1234
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 hover:text-blue-300 transition-colors duration-150">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © 2025 RepuAI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} size={11} className="fill-amber-400 text-amber-400" />)}
            </div>
            <span className="text-xs text-slate-500 ml-1">4.9/5 from 2,400+ reviews</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-slate-500 hover:text-blue-300 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-slate-500 hover:text-blue-300 transition-colors">Terms</a>
            <a href="#" className="text-xs text-slate-500 hover:text-blue-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

