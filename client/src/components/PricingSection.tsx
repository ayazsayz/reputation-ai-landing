/**
 * RepuAI Pricing Section — Luminous Depth Design
 * Three premium pricing cards with comparison
 */
import { useStaggerReveal } from "@/hooks/useScrollReveal";
import { Check, Zap, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: 49,
    period: "mo",
    desc: "Perfect for single-location businesses just getting started with reputation management.",
    color: "border-slate-200",
    headerBg: "bg-slate-50",
    badge: null,
    cta: "Start Free Trial",
    ctaStyle: "bg-white text-[#312E81] border border-slate-200 hover:border-[#2563EB]/40 hover:bg-blue-50",
    features: [
      "1 business location",
      "Up to 200 review requests/mo",
      "SMS & email campaigns",
      "QR code generator",
      "Google Review monitoring",
      "Basic analytics dashboard",
      "Email support",
    ],
    missing: ["AI Review Assistant", "Multi-location", "Advanced AI Analytics", "API access"],
  },
  {
    name: "Growth",
    price: 129,
    period: "mo",
    desc: "For growing businesses ready to dominate their local market with AI-powered tools.",
    color: "border-[#2563EB]",
    headerBg: "bg-gradient-to-br from-[#312E81] to-[#2563EB]",
    badge: "Most Popular",
    cta: "Start Free Trial",
    ctaStyle: "bg-white text-[#312E81] hover:bg-blue-50",
    features: [
      "Up to 5 locations",
      "Unlimited review requests",
      "SMS, email & WhatsApp",
      "QR codes + NFC tags",
      "AI Review Assistant",
      "Advanced AI Analytics",
      "Sentiment analysis",
      "Priority support",
      "Custom branding",
    ],
    missing: ["Multi-location (5+)", "API access", "Dedicated CSM"],
  },
  {
    name: "Enterprise",
    price: null,
    period: null,
    desc: "For large organizations, hospital networks, and franchise chains with complex needs.",
    color: "border-slate-200",
    headerBg: "bg-gradient-to-br from-slate-800 to-slate-900",
    badge: null,
    cta: "Book a Demo",
    ctaStyle: "bg-gradient-to-r from-[#312E81] to-[#2563EB] text-white hover:shadow-blue-500/30 hover:shadow-lg",
    features: [
      "Unlimited locations",
      "Unlimited everything",
      "Full AI suite",
      "Custom integrations & API",
      "Multi-brand management",
      "HIPAA compliance",
      "Dedicated CSM",
      "SLA guarantee",
      "Custom onboarding",
      "Executive reporting",
    ],
    missing: [],
  },
];

export default function PricingSection() {
  const ref = useStaggerReveal(3);

  return (
    <section id="pricing" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-50/60 to-transparent" />
      </div>

      <div className="container relative">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-[#2563EB] text-sm font-semibold mb-6">
            <Zap size={13} />
            Simple Pricing
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-5 leading-tight text-left" style={{ fontFamily: "var(--font-display)" }}>
            Invest in Your{" "}
            <span className="gradient-text">Reputation</span>
          </h2>
          <p className="text-lg text-slate-500 mb-6 text-left">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
          <div className="inline-flex items-center gap-3 bg-slate-100 rounded-2xl p-1">
            <button className="px-5 py-2 rounded-xl bg-white text-sm font-semibold text-slate-800 shadow-sm">Monthly</button>
            <button className="px-5 py-2 rounded-xl text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">
              Annual <span className="text-emerald-600 font-bold ml-1">-20%</span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`stagger-item relative rounded-3xl border-2 ${plan.color} overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 ${i === 1 ? "scale-[1.02] shadow-xl shadow-blue-500/15" : ""}`}
            >
              {/* Popular badge */}
              {plan.badge && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-amber-400 text-amber-900 text-[10px] font-bold px-3 py-1 rounded-full">{plan.badge}</span>
                </div>
              )}

              {/* Header */}
              <div className={`${plan.headerBg} px-7 pt-7 pb-6`}>
                <h3 className={`text-lg font-bold mb-1 ${i === 1 || i === 2 ? "text-white" : "text-slate-800"}`} style={{ fontFamily: "var(--font-display)" }}>
                  {plan.name}
                </h3>
                <p className={`text-xs mb-5 ${i === 1 || i === 2 ? "text-blue-200" : "text-slate-500"}`}>{plan.desc}</p>
                {plan.price ? (
                  <div className="flex items-end gap-1">
                    <span className={`text-4xl font-extrabold ${i === 1 ? "text-white" : "text-slate-800"}`} style={{ fontFamily: "var(--font-display)" }}>
                      ${plan.price}
                    </span>
                    <span className={`text-sm mb-1 ${i === 1 ? "text-blue-200" : "text-slate-400"}`}>/{plan.period}</span>
                  </div>
                ) : (
                  <div className="text-3xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>Custom</div>
                )}
              </div>

              {/* Body */}
              <div className="px-7 py-6">
                <a
                  href="#"
                  className={`btn-ripple w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold transition-all duration-150 hover:scale-[1.02] active:scale-[0.97] mb-6 ${plan.ctaStyle}`}
                >
                  {plan.cta}
                  <ArrowRight size={15} />
                </a>

                <div className="space-y-3">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={11} className="text-emerald-600" strokeWidth={2.5} />
                      </div>
                      <span className="text-sm text-slate-600">{f}</span>
                    </div>
                  ))}
                  {plan.missing.map((f, j) => (
                    <div key={j} className="flex items-start gap-2.5 opacity-40">
                      <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-slate-400 text-xs">—</span>
                      </div>
                      <span className="text-sm text-slate-400 line-through">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-slate-400 mt-10">
          All plans include a 14-day free trial. No credit card required. 
          <a href="#" className="text-[#2563EB] font-semibold ml-1 hover:underline">View full comparison →</a>
        </p>
      </div>
    </section>
  );
}
