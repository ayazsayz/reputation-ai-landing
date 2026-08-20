/**
 * RepuAI AI Section — Luminous Depth Design
 * Futuristic AI chat interface with capabilities showcase
 */
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Sparkles, MessageSquare, TrendingUp, FileText, Lightbulb, ArrowRight } from "lucide-react";

const capabilities = [
  { icon: MessageSquare, title: "Generate Replies", desc: "Craft personalized, on-brand responses to every review in seconds", color: "text-blue-600 bg-blue-50" },
  { icon: Sparkles, title: "Analyze Sentiment", desc: "Understand the emotional tone behind every customer message", color: "text-violet-600 bg-violet-50" },
  { icon: FileText, title: "Summarize Reviews", desc: "Get weekly AI-generated summaries of all customer feedback", color: "text-emerald-600 bg-emerald-50" },
  { icon: TrendingUp, title: "Predict Trends", desc: "Forecast rating changes and identify emerging issues early", color: "text-amber-600 bg-amber-50" },
  { icon: Lightbulb, title: "Recommend Improvements", desc: "Receive actionable suggestions to improve customer experience", color: "text-rose-600 bg-rose-50" },
];

const chatMessages = [
  { role: "user", text: "Generate a reply for this 3-star review: 'Good food but service was slow.'" },
  { role: "ai", text: "Here's a professional response:\n\n\"Thank you for your feedback! We're glad you enjoyed the food. We sincerely apologize for the wait — we're actively working on improving our service speed. We'd love to make it up to you on your next visit. 🙏\"", typing: false },
  { role: "user", text: "What's the sentiment trend this week?" },
  { role: "ai", text: "📊 This week's sentiment analysis:\n• Positive: 78% (+12% vs last week)\n• Neutral: 15%\n• Negative: 7% (-5% vs last week)\n\nTop positive theme: \"Friendly staff\" mentioned 34×\nTop concern: \"Wait times\" — recommend addressing in next team meeting.", typing: false },
];

export default function AISection() {
  const ref = useScrollReveal();

  return (
    <section className="py-28 bg-gradient-to-b from-[#0F0E2A] via-[#1a1760] to-[#312E81] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-indigo-500/10 blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/5 blur-[100px]" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy + Capabilities */}
          <div ref={ref} className="scroll-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-semibold mb-8">
              <Sparkles size={14} />
              Powered by GPT-4
            </div>
            <h2 className="text-4xl xl:text-5xl font-extrabold text-white mb-6 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Meet Your AI{" "}
              <span style={{ background: "linear-gradient(135deg, #60A5FA, #A78BFA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Reputation Assistant
              </span>
            </h2>
            <p className="text-lg text-blue-200 leading-relaxed mb-10">
              Your always-on AI co-pilot that handles review responses, sentiment analysis, and strategic recommendations — so you can focus on running your business.
            </p>

            <div className="space-y-4">
              {capabilities.map((cap, i) => {
                const Icon = cap.icon;
                return (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 group">
                    <div className={`w-10 h-10 rounded-xl ${cap.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>{cap.title}</h4>
                      <p className="text-xs text-blue-200">{cap.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a href="#" className="btn-ripple mt-8 inline-flex items-center gap-2 px-7 py-4 text-base font-semibold text-[#312E81] bg-white rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.97] transition-all duration-150">
              Try AI Assistant Free
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Right: AI Chat Interface */}
          <div className="animate-float">
            <div className="bg-[#0a0920]/80 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-black/40">
              {/* Chat header */}
              <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center animate-pulse-glow">
                  <Sparkles size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>RepuAI Assistant</p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <p className="text-[10px] text-emerald-400">Online · Analyzing 1,247 reviews</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="p-5 space-y-4 max-h-[400px] overflow-y-auto">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    {msg.role === "ai" && (
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center flex-shrink-0 mr-2 mt-0.5">
                        <Sparkles size={12} className="text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line ${
                        msg.role === "user"
                          ? "bg-[#2563EB] text-white rounded-br-sm"
                          : "bg-white/10 text-blue-100 border border-white/10 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="px-5 py-4 border-t border-white/10">
                <div className="flex items-center gap-3 bg-white/5 rounded-2xl px-4 py-3 border border-white/10">
                  <input
                    type="text"
                    placeholder="Ask your AI assistant..."
                    className="flex-1 bg-transparent text-xs text-white placeholder-blue-300/50 outline-none"
                    readOnly
                  />
                  <button className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center hover:scale-110 transition-transform duration-150">
                    <ArrowRight size={14} className="text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
