/**
 * RepuAI Hero Section — Luminous Depth Design
 * Asymmetric layout: headline left, floating dashboard right
 * Gradient blobs, floating stat cards, animated shapes
 */
import { Play, ArrowRight, Star, TrendingUp, Users, MessageSquare } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const trendData = [
  { v: 3.8 }, { v: 4.0 }, { v: 3.9 }, { v: 4.2 }, { v: 4.4 },
  { v: 4.3 }, { v: 4.6 }, { v: 4.7 }, { v: 4.8 }, { v: 4.9 },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          className={i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  const ref = useScrollReveal();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white pt-20" style={{ background: "linear-gradient(160deg, #ffffff 0%, #f0f4ff 50%, #ffffff 100%)" }}>
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="animate-blob absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full bg-indigo-300/25 blur-[100px]" />
        <div className="animate-blob-delay absolute top-1/2 -left-48 w-[600px] h-[600px] rounded-full bg-blue-300/20 blur-[100px]" />
        <div className="animate-blob-delay2 absolute bottom-0 right-1/3 w-[500px] h-[500px] rounded-full bg-emerald-200/15 blur-[80px]" />
        {/* Radial glow center-right */}
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-400/10 blur-[60px]" />
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(#312E81 1px, transparent 1px), linear-gradient(90deg, #312E81 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center py-16 lg:py-24">
          {/* Left: Copy */}
          <div ref={ref} className="scroll-reveal max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200/60 text-[#2563EB] text-sm font-semibold mb-8">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              AI-Powered Reputation Management
            </div>

            {/* Headline */}
            <h1
              className="text-5xl xl:text-6xl font-extrabold leading-[1.08] tracking-tight text-[#0F0E2A] mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Turn Every Customer Visit Into a{" "}
              <span className="gradient-text">Five-Star Review</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-lg">
              RepuAI automatically collects reviews, analyzes customer sentiment with AI, and boosts your Google ratings — all on autopilot. Trusted by 1,000+ businesses.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#"
                className="btn-ripple inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#312E81] to-[#2563EB] rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
              >
                Start Free Trial
                <ArrowRight size={18} />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 text-base font-semibold text-[#312E81] bg-white border border-slate-200 rounded-2xl hover:border-[#2563EB]/40 hover:bg-blue-50 hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 shadow-sm"
              >
                <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#312E81] to-[#2563EB] flex items-center justify-center flex-shrink-0">
                  <Play size={14} fill="white" className="text-white ml-0.5" />
                </span>
                Watch Demo
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-6">
              <div className="flex -space-x-2">
                {["bg-indigo-400", "bg-blue-400", "bg-emerald-400", "bg-amber-400"].map((c, i) => (
                  <div key={i} className={`w-9 h-9 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                    {["JD", "SM", "AK", "RB"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}
                  <span className="text-sm font-semibold text-slate-700 ml-1">4.9/5</span>
                </div>
                <p className="text-xs text-slate-500">from 2,400+ reviews</p>
              </div>
            </div>
          </div>

          {/* Right: Dashboard Mockup */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Floating stat cards */}
            <div className="animate-float absolute -left-4 top-8 z-20">
              <div className="glass-card rounded-2xl px-4 py-3 shadow-xl shadow-blue-500/10 flex items-center gap-3 min-w-[160px]">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <TrendingUp size={18} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">New Reviews</p>
                  <p className="text-lg font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>+127</p>
                </div>
              </div>
            </div>

            <div className="animate-float-delayed absolute -right-2 top-1/3 z-20">
              <div className="glass-card rounded-2xl px-4 py-3 shadow-xl shadow-indigo-500/10 flex items-center gap-3 min-w-[170px]">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Star size={18} className="text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Google Rating</p>
                  <p className="text-lg font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>4.9 ★</p>
                </div>
              </div>
            </div>

            <div className="animate-float-slow absolute -left-2 bottom-12 z-20">
              <div className="glass-card rounded-2xl px-4 py-3 shadow-xl shadow-emerald-500/10 flex items-center gap-3 min-w-[180px]">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Users size={18} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Response Rate</p>
                  <p className="text-lg font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>94.2%</p>
                </div>
              </div>
            </div>

            {/* Main Dashboard Card */}
            <div className="animate-float relative z-10 w-full max-w-[520px] bg-white rounded-3xl shadow-2xl shadow-indigo-900/15 border border-slate-100 overflow-hidden">
              {/* Dashboard Header */}
              <div className="bg-gradient-to-r from-[#312E81] to-[#2563EB] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
                    <Star size={14} className="text-amber-300 fill-amber-300" />
                  </div>
                  <span className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-display)" }}>RepuAI Dashboard</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                  <div className="w-3 h-3 rounded-full bg-white/30" />
                </div>
              </div>

              <div className="p-5">
                {/* Score row */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-3 text-center">
                    <p className="text-2xl font-extrabold text-[#312E81]" style={{ fontFamily: "var(--font-display)" }}>4.9</p>
                    <div className="flex justify-center my-1">
                      {[1,2,3,4,5].map(i => <Star key={i} size={9} className="fill-amber-400 text-amber-400" />)}
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium">Review Score</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-3 text-center">
                    <p className="text-2xl font-extrabold text-emerald-600" style={{ fontFamily: "var(--font-display)" }}>+34%</p>
                    <div className="flex justify-center my-1">
                      <TrendingUp size={12} className="text-emerald-500" />
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium">This Month</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-3 text-center">
                    <p className="text-2xl font-extrabold text-amber-600" style={{ fontFamily: "var(--font-display)" }}>1.2k</p>
                    <div className="flex justify-center my-1">
                      <MessageSquare size={12} className="text-amber-500" />
                    </div>
                    <p className="text-[10px] text-slate-500 font-medium">Reviews</p>
                  </div>
                </div>

                {/* Trend Chart */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-slate-700">Review Trend</p>
                    <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">↑ 18% vs last month</span>
                  </div>
                  <div className="h-20">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <defs>
                          <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="v" stroke="#2563EB" strokeWidth={2} fill="url(#heroGrad)" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* AI Insights */}
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-3 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 rounded-md bg-gradient-to-br from-[#312E81] to-[#2563EB] flex items-center justify-center">
                      <span className="text-white text-[8px] font-bold">AI</span>
                    </div>
                    <p className="text-xs font-semibold text-[#312E81]">AI Insight</p>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">"Customers mention fast service 3× more this week. Highlight this in your next campaign."</p>
                </div>

                {/* Recent Reviews */}
                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-2">Recent Reviews</p>
                  {[
                    { name: "Sarah M.", text: "Absolutely amazing service!", rating: 5, time: "2m ago" },
                    { name: "James K.", text: "Best experience I've had.", rating: 5, time: "15m ago" },
                  ].map((r, i) => (
                    <div key={i} className="flex items-start gap-2.5 py-2 border-b border-slate-50 last:border-0">
                      <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold ${i === 0 ? "bg-blue-400" : "bg-indigo-400"}`}>
                        {r.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] font-semibold text-slate-700">{r.name}</p>
                          <span className="text-[10px] text-slate-400">{r.time}</span>
                        </div>
                        <StarRating rating={r.rating} />
                        <p className="text-[10px] text-slate-500 mt-0.5 truncate">{r.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
