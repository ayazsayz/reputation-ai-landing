/**
 * RepuAI Trusted By Section — Luminous Depth Design
 * Stats + scrolling logo marquee
 */
import { useCountUp } from "@/hooks/useScrollReveal";

function StatCard({ value, suffix, label, color }: { value: number; suffix: string; label: string; color: string }) {
  const ref = useCountUp(value);
  return (
    <div className="text-center px-8 py-6">
      <div className={`text-4xl xl:text-5xl font-extrabold mb-1 ${color}`} style={{ fontFamily: "var(--font-display)" }}>
        <span ref={ref}>0</span>{suffix}
      </div>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
    </div>
  );
}

const logos = [
  { name: "MedCenter", icon: "🏥" },
  { name: "DentaCare", icon: "🦷" },
  { name: "GrandHotel", icon: "🏨" },
  { name: "FreshBites", icon: "🍽️" },
  { name: "GlowSalon", icon: "✂️" },
  { name: "FitZone", icon: "💪" },
  { name: "PropEdge", icon: "🏠" },
  { name: "CityClinic", icon: "⚕️" },
  { name: "LuxeStay", icon: "🌟" },
  { name: "SmilePro", icon: "😊" },
];

export default function TrustedBySection() {
  return (
    <section className="py-16 bg-white border-y border-slate-100/80 overflow-hidden">
      <div className="container">
        {/* Stats */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-0 mb-12">
          <StatCard value={1000} suffix="+" label="Businesses" color="text-[#312E81]" />
          <div className="hidden sm:block w-px h-12 bg-slate-200" />
          <StatCard value={250000} suffix="+" label="Reviews Collected" color="text-[#2563EB]" />
          <div className="hidden sm:block w-px h-12 bg-slate-200" />
          <div className="text-center px-8 py-6">
            <div className="text-4xl xl:text-5xl font-extrabold mb-1 text-amber-500" style={{ fontFamily: "var(--font-display)" }}>
              4.9★
            </div>
            <p className="text-sm text-slate-500 font-medium">Average Rating</p>
          </div>
        </div>

        {/* Trusted By Label */}
        <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">
          Trusted by industry leaders
        </p>

        {/* Marquee */}
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-marquee" style={{ width: "max-content" }}>
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 px-6 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm flex-shrink-0 hover:border-blue-200 hover:shadow-md transition-all duration-200"
              >
                <span className="text-2xl">{logo.icon}</span>
                <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">{logo.name}</span>
              </div>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F8FAFC] to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F8FAFC] to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  );
}
