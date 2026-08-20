/**
 * RepuAI Final CTA Section — Luminous Depth Design
 * Large gradient background with dual CTAs
 */
import { ArrowRight, Play } from "lucide-react";
import { Star } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F0E2A] via-[#1e1b6e] to-[#2563EB]" />

      {/* Animated blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-blob absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-500/20 blur-[80px]" />
        <div className="animate-blob-delay absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-indigo-500/20 blur-[80px]" />
        <div className="animate-blob-delay2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-violet-500/10 blur-[100px]" />
        {/* Stars */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-semibold mb-8">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => <Star key={i} size={11} className="fill-amber-400 text-amber-400" />)}
          </div>
          Trusted by 1,000+ businesses worldwide
        </div>

        {/* Headline */}
        <h2
          className="text-5xl xl:text-6xl font-extrabold text-white mb-6 leading-tight max-w-3xl mx-auto"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Start Growing Your{" "}
          <span style={{ background: "linear-gradient(135deg, #60A5FA, #A78BFA, #34D399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Reputation Today
          </span>
        </h2>

        <p className="text-lg text-blue-200 mb-12 max-w-xl mx-auto">
          Join 1,000+ businesses that use RepuAI to collect more reviews, respond faster, and grow their Google ratings — all on autopilot.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#"
            className="btn-ripple inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-[#312E81] bg-white rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
          >
            Start Free Trial — 14 Days Free
            <ArrowRight size={18} />
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-semibold text-white border border-white/30 rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all duration-150"
          >
            <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Play size={13} fill="white" className="text-white ml-0.5" />
            </span>
            Watch 2-min Demo
          </a>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-blue-300">
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l3.5 3.5L12 3" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l3.5 3.5L12 3" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Setup in under 10 minutes
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l3.5 3.5L12 3" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Cancel anytime
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7l3.5 3.5L12 3" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            HIPAA compliant
          </span>
        </div>
      </div>
    </section>
  );
}
