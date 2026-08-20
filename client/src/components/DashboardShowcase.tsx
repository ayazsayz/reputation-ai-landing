/**
 * RepuAI Dashboard Showcase — Luminous Depth Design
 * Large mockup with highlight cards explaining widgets
 */
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";
import { TrendingUp, Users, Lightbulb, Heart, BarChart2, Map } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts";

const trendData = [
  { m: "Jan", v: 3.8 }, { m: "Feb", v: 4.0 }, { m: "Mar", v: 3.9 },
  { m: "Apr", v: 4.2 }, { m: "May", v: 4.5 }, { m: "Jun", v: 4.7 },
  { m: "Jul", v: 4.9 },
];

const staffData = [
  { name: "Emma", score: 4.9 }, { name: "James", score: 4.7 },
  { name: "Sofia", score: 4.8 }, { name: "Mike", score: 4.5 },
];

const highlights = [
  { icon: TrendingUp, title: "Review Trend", desc: "Track rating momentum over time with beautiful charts", color: "text-blue-600 bg-blue-50" },
  { icon: Users, title: "Staff Performance", desc: "See which team members drive the best reviews", color: "text-indigo-600 bg-indigo-50" },
  { icon: Lightbulb, title: "AI Suggestions", desc: "Get actionable improvements from AI analysis", color: "text-amber-600 bg-amber-50" },
  { icon: Heart, title: "Customer Satisfaction", desc: "NPS and sentiment scores in real time", color: "text-rose-600 bg-rose-50" },
  { icon: BarChart2, title: "Rating Distribution", desc: "Understand your 1–5 star breakdown at a glance", color: "text-emerald-600 bg-emerald-50" },
  { icon: Map, title: "Heatmaps", desc: "Visualize review activity by location and time", color: "text-violet-600 bg-violet-50" },
];

export default function DashboardShowcase() {
  const headerRef = useScrollReveal();
  const cardsRef = useStaggerReveal(6);

  return (
    <section className="py-28 bg-gradient-to-b from-[#F8FAFC] to-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full bg-indigo-100/30 blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-100/30 blur-[80px]" />
      </div>

      <div className="container relative">
        {/* Header */}
        <div ref={headerRef} className="scroll-reveal max-w-xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-[#312E81]" />
            Interactive Dashboard
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-5 leading-tight text-left" style={{ fontFamily: "var(--font-display)" }}>
            Your Reputation Command{" "}
            <span className="gradient-text">Center</span>
          </h2>
          <p className="text-lg text-slate-500 text-left">
            Everything you need to monitor, analyze, and grow your reputation — in one beautiful dashboard.
          </p>
        </div>

        {/* Main Dashboard Mockup */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-900/10 border border-slate-100 overflow-hidden mb-12">
          {/* Browser chrome */}
          <div className="bg-slate-50 border-b border-slate-100 px-5 py-3 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="flex-1 bg-white rounded-lg px-4 py-1.5 text-xs text-slate-400 border border-slate-200 max-w-sm mx-auto text-center">
              app.repuai.com/dashboard
            </div>
          </div>

          <div className="p-6 lg:p-8">
            {/* Dashboard grid */}
            <div className="grid lg:grid-cols-3 gap-5">
              {/* Review Trend — spans 2 cols */}
              <div className="lg:col-span-2 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>Review Trend</h4>
                    <p className="text-xs text-slate-500">Last 7 months</p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-full">↑ 28.9%</span>
                </div>
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="m" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: 12 }} />
                      <Area type="monotone" dataKey="v" stroke="#2563EB" strokeWidth={2.5} fill="url(#dashGrad)" dot={{ fill: "#2563EB", r: 3 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Customer Satisfaction */}
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-5 flex flex-col">
                <h4 className="text-sm font-bold text-slate-800 mb-1" style={{ fontFamily: "var(--font-display)" }}>Customer Satisfaction</h4>
                <p className="text-xs text-slate-500 mb-4">NPS Score</p>
                <div className="flex-1 flex items-center justify-center">
                  <div className="relative w-24 h-24">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#fce7f3" strokeWidth="12" />
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#f43f5e" strokeWidth="12"
                        strokeDasharray={`${0.87 * 251.2} ${251.2}`} strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-extrabold text-rose-600" style={{ fontFamily: "var(--font-display)" }}>87</span>
                      <span className="text-[9px] text-slate-500">NPS</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex justify-between text-[10px] text-slate-500">
                  <span>Promoters <span className="font-bold text-emerald-600">72%</span></span>
                  <span>Detractors <span className="font-bold text-red-500">8%</span></span>
                </div>
              </div>

              {/* Staff Performance */}
              <div className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-slate-800 mb-1" style={{ fontFamily: "var(--font-display)" }}>Staff Performance</h4>
                <p className="text-xs text-slate-500 mb-3">Avg. rating by team member</p>
                <div className="h-28">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={staffData} barSize={20}>
                      <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, border: "none", fontSize: 11 }} />
                      <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                        {staffData.map((_, i) => (
                          <Cell key={i} fill={["#312E81", "#2563EB", "#4F46E5", "#6366F1"][i]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* AI Suggestions */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#312E81] to-[#2563EB] flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold">AI</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>AI Suggestions</h4>
                </div>
                <div className="space-y-2">
                  {[
                    { text: "Respond to 3 unanswered reviews", priority: "High", color: "text-red-600 bg-red-50" },
                    { text: "Send review requests to 47 recent customers", priority: "Medium", color: "text-amber-600 bg-amber-50" },
                    { text: "Update business hours on Google", priority: "Low", color: "text-blue-600 bg-blue-50" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between bg-white rounded-xl px-3 py-2 shadow-sm">
                      <p className="text-[11px] text-slate-600 flex-1 mr-2">{s.text}</p>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${s.color}`}>{s.priority}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating Distribution */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-slate-800 mb-3" style={{ fontFamily: "var(--font-display)" }}>Rating Distribution</h4>
                <div className="space-y-2">
                  {[
                    { stars: 5, pct: 72, color: "bg-emerald-500" },
                    { stars: 4, pct: 18, color: "bg-blue-400" },
                    { stars: 3, pct: 6, color: "bg-amber-400" },
                    { stars: 2, pct: 2, color: "bg-orange-400" },
                    { stars: 1, pct: 2, color: "bg-red-400" },
                  ].map((r) => (
                    <div key={r.stars} className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-slate-600 w-4">{r.stars}★</span>
                      <div className="flex-1 bg-white rounded-full h-2 overflow-hidden">
                        <div className={`h-full ${r.color} rounded-full`} style={{ width: `${r.pct}%` }} />
                      </div>
                      <span className="text-[10px] text-slate-500 w-7 text-right">{r.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Cards */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((h, i) => {
            const Icon = h.icon;
            return (
              <div key={i} className="stagger-item flex items-start gap-4 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200">
                <div className={`w-10 h-10 rounded-xl ${h.color} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 mb-1" style={{ fontFamily: "var(--font-display)" }}>{h.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{h.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
