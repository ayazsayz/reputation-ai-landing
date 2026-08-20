/**
 * RepuAI Problem Section — Luminous Depth Design
 * Four problem cards with illustrations and hover lift
 */
import { useStaggerReveal } from "@/hooks/useScrollReveal";
import { Clock, TrendingDown, MessageSquareOff, EyeOff } from "lucide-react";

const problems = [
  {
    icon: Clock,
    color: "bg-amber-100 text-amber-600",
    border: "hover:border-amber-200",
    glow: "hover:shadow-amber-500/10",
    title: "Customers Forget to Leave Reviews",
    description: "Up to 90% of satisfied customers never leave a review — not because they're unhappy, but because no one asked at the right moment.",
    stat: "90%",
    statLabel: "of happy customers stay silent",
  },
  {
    icon: TrendingDown,
    color: "bg-red-100 text-red-500",
    border: "hover:border-red-200",
    glow: "hover:shadow-red-500/10",
    title: "Negative Reviews Hurt Rankings",
    description: "A single unaddressed negative review can push your Google ranking down and cost you dozens of new customers every month.",
    stat: "3.3×",
    statLabel: "more impact from negative reviews",
  },
  {
    icon: MessageSquareOff,
    color: "bg-indigo-100 text-indigo-600",
    border: "hover:border-indigo-200",
    glow: "hover:shadow-indigo-500/10",
    title: "Manual Follow-Ups Waste Time",
    description: "Your team spends hours chasing reviews via phone or email — time that should be spent delivering great service, not admin work.",
    stat: "8hrs",
    statLabel: "wasted per week on manual outreach",
  },
  {
    icon: EyeOff,
    color: "bg-blue-100 text-blue-600",
    border: "hover:border-blue-200",
    glow: "hover:shadow-blue-500/10",
    title: "No Visibility Into Customer Sentiment",
    description: "Without AI analysis, you're flying blind. You can't spot trends, identify staff issues, or predict churn before it happens.",
    stat: "67%",
    statLabel: "of issues go undetected without AI",
  },
];

export default function ProblemSection() {
  const ref = useStaggerReveal(4);

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* Luminous depth background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[700px] h-[700px] rounded-full bg-indigo-100/30 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-red-50/50 blur-[80px]" />
      </div>

      <div className="container relative">
        {/* Section Header */}
        <div className="max-w-xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 text-red-600 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            The Problem
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-5 leading-tight text-left" style={{ fontFamily: "var(--font-display)" }}>
            Why Most Businesses{" "}
            <span className="gradient-text">Lose the Review Game</span>
          </h2>
          <p className="text-lg text-slate-500 text-left">
            Every day without a reputation system is costing you customers. Here's what's working against you.
          </p>
        </div>

        {/* Problem Cards */}
        <div ref={ref} className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={i}
                className={`stagger-item hover-lift bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-xl ${p.glow} ${p.border} transition-all duration-200 group`}
              >
                <div className={`w-14 h-14 rounded-2xl ${p.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={26} />
                </div>
                <div className="mb-4">
                  <span className="text-3xl font-extrabold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>{p.stat}</span>
                  <p className="text-xs text-slate-400 mt-0.5">{p.statLabel}</p>
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-2" style={{ fontFamily: "var(--font-display)" }}>{p.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{p.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
