/**
 * RepuAI Reputation Intelligence — Full-bleed data moment
 * Breaks the card-grid rhythm with a bold asymmetric product spread
 * Shows the brand's "data as beauty" philosophy
 */
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Star, TrendingUp, Brain, Zap, ArrowRight } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, Cell, XAxis, Tooltip } from "recharts";

const radarData = [
  { subject: "Reviews", A: 92 },
  { subject: "Response", A: 88 },
  { subject: "Sentiment", A: 95 },
  { subject: "Ranking", A: 78 },
  { subject: "Visibility", A: 85 },
  { subject: "Trust", A: 90 },
];

const sentimentData = [
  { name: "Excellent", v: 58, color: "#10B981" },
  { name: "Good", v: 24, color: "#2563EB" },
  { name: "Neutral", v: 12, color: "#F59E0B" },
  { name: "Poor", v: 4, color: "#F97316" },
  { name: "Bad", v: 2, color: "#EF4444" },
];

export default function ReputationIntelligence() {
  const ref = useScrollReveal();

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* Strong luminous background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full bg-indigo-100/40 blur-[100px]" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-blue-100/30 blur-[100px]" />
      </div>

      <div className="container relative">
        {/* Asymmetric split: text left, data right */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div ref={ref} className="scroll-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-100 text-violet-700 text-sm font-semibold mb-8">
              <Brain size={13} />
              Reputation Intelligence
            </div>
            <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-6 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Your Reputation Score,{" "}
              <span className="gradient-text">Decoded by AI</span>
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed mb-8">
              RepuAI's intelligence engine analyzes every signal — reviews, sentiment, response time, ranking, and visibility — to give you a complete picture of your reputation health.
            </p>

            {/* Key metrics */}
            <div className="space-y-4 mb-8">
              {[
                { icon: Star, label: "Overall Reputation Score", value: "94/100", delta: "+12 this month", color: "text-amber-600 bg-amber-50" },
                { icon: TrendingUp, label: "Ranking Momentum", value: "↑ Top 3%", delta: "in your category", color: "text-emerald-600 bg-emerald-50" },
                { icon: Zap, label: "AI Response Speed", value: "< 2 min", delta: "avg. reply time", color: "text-blue-600 bg-blue-50" },
              ].map((m, i) => {
                const Icon = m.icon;
                return (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200">
                    <div className={`w-10 h-10 rounded-xl ${m.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon size={18} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500">{m.label}</p>
                      <p className="text-base font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>{m.value}</p>
                    </div>
                    <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">{m.delta}</span>
                  </div>
                );
              })}
            </div>

            <a href="#" className="btn-ripple inline-flex items-center gap-2 px-7 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#312E81] to-[#2563EB] rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.97] transition-all duration-150">
              View Full Intelligence Report
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Right: Data visualizations */}
          <div className="space-y-5">
            {/* Radar chart */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-6 border border-indigo-100/50">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>Reputation Health Radar</h4>
                  <p className="text-xs text-slate-500">6 dimensions analyzed</p>
                </div>
                <span className="text-2xl font-extrabold text-[#312E81]" style={{ fontFamily: "var(--font-display)" }}>94</span>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#64748b" }} />
                    <Radar name="Score" dataKey="A" stroke="#2563EB" fill="#2563EB" fillOpacity={0.15} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sentiment breakdown */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>Sentiment Breakdown</h4>
                <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">82% Positive</span>
              </div>
              <div className="h-28">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sentimentData} barSize={32}>
                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 11 }} />
                    <Bar dataKey="v" radius={[6, 6, 0, 0]}>
                      {sentimentData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
