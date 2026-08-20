/**
 * RepuAI Industry Solutions — Luminous Depth Design
 * Beautiful industry cards with illustrations
 */
import { useStaggerReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

const industries = [
  {
    emoji: "🏥",
    title: "Medical Clinics",
    desc: "Build patient trust with automated post-visit review requests and HIPAA-compliant feedback management.",
    stat: "+340% reviews",
    color: "from-blue-500/10 to-indigo-500/10",
    border: "hover:border-blue-200",
    tag: "Healthcare",
    tagColor: "bg-blue-50 text-blue-700",
  },
  {
    emoji: "🦷",
    title: "Dental Clinics",
    desc: "Turn nervous patients into loyal advocates. Collect reviews after every procedure with gentle, timely follow-ups.",
    stat: "+280% ratings",
    color: "from-cyan-500/10 to-blue-500/10",
    border: "hover:border-cyan-200",
    tag: "Healthcare",
    tagColor: "bg-cyan-50 text-cyan-700",
  },
  {
    emoji: "🍽️",
    title: "Restaurants",
    desc: "Capture diner feedback while the meal is still fresh. Boost your Google ranking and fill more tables.",
    stat: "+420% reviews",
    color: "from-amber-500/10 to-orange-500/10",
    border: "hover:border-amber-200",
    tag: "Hospitality",
    tagColor: "bg-amber-50 text-amber-700",
  },
  {
    emoji: "🏨",
    title: "Hotels",
    desc: "Elevate your TripAdvisor and Google scores with automated post-stay review campaigns and AI response management.",
    stat: "+190% ratings",
    color: "from-violet-500/10 to-purple-500/10",
    border: "hover:border-violet-200",
    tag: "Hospitality",
    tagColor: "bg-violet-50 text-violet-700",
  },
  {
    emoji: "✂️",
    title: "Salons",
    desc: "Every appointment is a review opportunity. Automated SMS follow-ups make it effortless for clients to share their experience.",
    stat: "+360% reviews",
    color: "from-rose-500/10 to-pink-500/10",
    border: "hover:border-rose-200",
    tag: "Beauty",
    tagColor: "bg-rose-50 text-rose-700",
  },
  {
    emoji: "💪",
    title: "Gyms",
    desc: "Showcase your trainers and facilities. Collect member feedback automatically and highlight success stories.",
    stat: "+250% reviews",
    color: "from-emerald-500/10 to-teal-500/10",
    border: "hover:border-emerald-200",
    tag: "Fitness",
    tagColor: "bg-emerald-50 text-emerald-700",
  },
  {
    emoji: "🏠",
    title: "Real Estate",
    desc: "Build the reputation that closes deals. Collect client testimonials after every transaction, automatically.",
    stat: "+310% reviews",
    color: "from-indigo-500/10 to-blue-500/10",
    border: "hover:border-indigo-200",
    tag: "Real Estate",
    tagColor: "bg-indigo-50 text-indigo-700",
  },
];

export default function IndustrySolutions() {
  const ref = useStaggerReveal(7);

  return (
    <section id="solutions" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-indigo-50/80 blur-[80px]" />
      </div>

      <div className="container relative">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Industry Solutions
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-5 leading-tight text-left" style={{ fontFamily: "var(--font-display)" }}>
            Built for Your{" "}
            <span className="gradient-text">Industry</span>
          </h2>
          <p className="text-lg text-slate-500 text-left">
            RepuAI adapts to the unique needs of your business — from healthcare compliance to hospitality excellence.
          </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-3 bg-emerald-50 rounded-2xl px-5 py-3 self-start lg:self-auto">
            <span className="text-2xl font-extrabold text-emerald-700" style={{ fontFamily: "var(--font-display)" }}>9</span>
            <span className="text-sm text-emerald-600 font-medium">industries<br/>supported</span>
          </div>
        </div>

        {/* Cards Grid */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {industries.map((ind, i) => (
            <div
              key={i}
              className={`stagger-item hover-lift group bg-gradient-to-br ${ind.color} rounded-3xl p-6 border border-slate-100 ${ind.border} hover:shadow-xl transition-all duration-200 cursor-pointer`}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200 inline-block">{ind.emoji}</div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>{ind.title}</h3>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${ind.tagColor}`}>{ind.tag}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{ind.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-600">{ind.stat}</span>
                <ArrowRight size={14} className="text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-1 transition-all duration-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
