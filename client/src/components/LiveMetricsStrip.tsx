/**
 * RepuAI Live Metrics Strip — Luminous Depth Design
 * Full-bleed data moment showing real-time reputation intelligence
 * Breaks the card-grid rhythm with a horizontal data display
 */
import { TrendingUp, Star, MessageSquare, Zap } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const sparkData1 = [{ v: 3.8 }, { v: 4.0 }, { v: 4.1 }, { v: 4.3 }, { v: 4.5 }, { v: 4.7 }, { v: 4.9 }];
const sparkData2 = [{ v: 40 }, { v: 65 }, { v: 55 }, { v: 80 }, { v: 95 }, { v: 110 }, { v: 127 }];
const sparkData3 = [{ v: 60 }, { v: 72 }, { v: 68 }, { v: 78 }, { v: 85 }, { v: 90 }, { v: 94 }];

function Spark({ data, color }: { data: { v: number }[]; color: string }) {
  return (
    <div className="h-10 w-24">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id={`sg-${color}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#sg-${color})`} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function LiveMetricsStrip() {
  return (
    <section className="py-0 bg-gradient-to-r from-[#0F0E2A] via-[#1a1760] to-[#1e3a8a] relative overflow-hidden">
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />

      <div className="container relative">
        <div className="py-8 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/10">

          {/* Live indicator */}
          <div className="flex items-center gap-3 lg:pr-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">Live Platform Data</span>
            </div>
          </div>

          {/* Metric 1: Google Rating */}
          <div className="flex items-center gap-4 lg:px-8 py-4 lg:py-0 w-full lg:w-auto justify-center lg:justify-start">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 flex items-center justify-center flex-shrink-0">
              <Star size={18} className="text-amber-400 fill-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>4.9★</p>
              <p className="text-[11px] text-blue-300">Avg Google Rating</p>
            </div>
            <Spark data={sparkData1} color="#F59E0B" />
          </div>

          {/* Metric 2: Reviews today */}
          <div className="flex items-center gap-4 lg:px-8 py-4 lg:py-0 w-full lg:w-auto justify-center lg:justify-start">
            <div className="w-10 h-10 rounded-xl bg-blue-400/20 flex items-center justify-center flex-shrink-0">
              <MessageSquare size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>+127</p>
              <p className="text-[11px] text-blue-300">Reviews collected today</p>
            </div>
            <Spark data={sparkData2} color="#60A5FA" />
          </div>

          {/* Metric 3: Response rate */}
          <div className="flex items-center gap-4 lg:px-8 py-4 lg:py-0 w-full lg:w-auto justify-center lg:justify-start">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/20 flex items-center justify-center flex-shrink-0">
              <TrendingUp size={18} className="text-emerald-400" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>94.2%</p>
              <p className="text-[11px] text-blue-300">AI response rate</p>
            </div>
            <Spark data={sparkData3} color="#34D399" />
          </div>

          {/* CTA */}
          <div className="lg:pl-8 py-4 lg:py-0 w-full lg:w-auto flex justify-center lg:justify-end">
            <a href="#" className="btn-ripple inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#312E81] bg-white rounded-xl hover:bg-blue-50 transition-all duration-150 hover:scale-[1.02] active:scale-[0.97]">
              <Zap size={14} className="text-[#2563EB]" />
              See live dashboard
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
