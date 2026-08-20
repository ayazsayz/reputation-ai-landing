/**
 * RepuAI Feature Grid — Luminous Depth Design
 * Six premium feature cards with large icons, hover animations
 */
import { useStaggerReveal } from "@/hooks/useScrollReveal";
import { Bot, Send, QrCode, Building2, BarChart3, Star } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Review Assistant",
    description: "Automatically generate personalized, on-brand responses to every review using GPT-4 — saving hours of manual work every week.",
    color: "from-indigo-500 to-blue-600",
    bg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    tag: "Most Popular",
    tagColor: "bg-indigo-100 text-indigo-700",
  },
  {
    icon: Send,
    title: "Review Requests",
    description: "Send perfectly timed SMS and email review requests after every appointment, automatically. Increase review volume by up to 400%.",
    color: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50",
    iconColor: "text-blue-600",
    tag: null,
    tagColor: "",
  },
  {
    icon: QrCode,
    title: "QR Codes",
    description: "Generate branded QR codes for your front desk, receipts, or table cards. Customers scan and leave reviews in seconds.",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    iconColor: "text-violet-600",
    tag: null,
    tagColor: "",
  },
  {
    icon: Building2,
    title: "Multi-Location Management",
    description: "Manage reputation across all your locations from a single dashboard. Compare performance, share insights, and scale effortlessly.",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    tag: "Enterprise",
    tagColor: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: BarChart3,
    title: "AI Analytics",
    description: "Deep sentiment analysis, trend detection, and predictive insights powered by AI. Know what customers love — and what needs fixing.",
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    iconColor: "text-amber-600",
    tag: null,
    tagColor: "",
  },
  {
    icon: Star,
    title: "Google Review Monitoring",
    description: "Real-time alerts for every new Google review. Never miss a mention, respond faster, and protect your online reputation 24/7.",
    color: "from-rose-500 to-pink-500",
    bg: "bg-rose-50",
    iconColor: "text-rose-600",
    tag: null,
    tagColor: "",
  },
];

export default function FeatureGrid() {
  const ref = useStaggerReveal(6);

  return (
    <section id="features" className="py-28 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gradient-radial from-blue-50/60 to-transparent blur-[80px]" />
      </div>

      <div className="container relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-[#2563EB] text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            Platform Features
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-5 leading-tight text-left" style={{ fontFamily: "var(--font-display)" }}>
            Everything You Need to{" "}
            <span className="gradient-text">Dominate Your Reputation</span>
          </h2>
          <p className="text-lg text-slate-500 text-left">
            Six powerful tools, one intelligent platform. Built for businesses that take their reputation seriously.
          </p>
          </div>
          <a href="#" className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#2563EB] border border-[#2563EB]/30 rounded-2xl hover:bg-blue-50 transition-colors duration-150 self-start lg:self-auto">
            View all features
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        </div>

        {/* Grid */}
        <div ref={ref} className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="stagger-item hover-lift group bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:border-slate-200 transition-all duration-200 relative overflow-hidden"
              >
                {/* Gradient top accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${f.color} opacity-0 group-hover:opacity-100 transition-opacity duration-200`} />

                {/* Tag */}
                {f.tag && (
                  <span className={`absolute top-5 right-5 text-[10px] font-bold px-2.5 py-1 rounded-full ${f.tagColor}`}>
                    {f.tag}
                  </span>
                )}

                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl ${f.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={28} className={f.iconColor} />
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-3" style={{ fontFamily: "var(--font-display)" }}>
                  {f.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {f.description}
                </p>

                {/* Learn more */}
                <div className="mt-5 flex items-center gap-1 text-[#2563EB] text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                  Learn more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
