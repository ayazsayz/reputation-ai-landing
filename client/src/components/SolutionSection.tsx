/**
 * RepuAI Solution Section — Luminous Depth Design
 * Visual workflow diagram with branching paths
 */
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Calendar, MessageSquare, Smartphone, Star, ThumbsUp, ThumbsDown, Brain, LayoutDashboard, ArrowDown, ArrowRight } from "lucide-react";

const steps = [
  { icon: Calendar, label: "Appointment\nCompleted", color: "bg-indigo-100 text-indigo-700", step: 1 },
  { icon: MessageSquare, label: "Automatic\nSMS Sent", color: "bg-blue-100 text-blue-700", step: 2 },
  { icon: Smartphone, label: "Customer\nOpens Link", color: "bg-violet-100 text-violet-700", step: 3 },
  { icon: Star, label: "Leaves\nRating", color: "bg-amber-100 text-amber-700", step: 4 },
];

const positiveStep = { icon: ThumbsUp, label: "Google\nReview", color: "bg-emerald-100 text-emerald-700" };
const negativeStep = { icon: ThumbsDown, label: "Private\nFeedback", color: "bg-orange-100 text-orange-700" };
const aiStep = { icon: Brain, label: "AI\nAnalysis", color: "bg-purple-100 text-purple-700" };
const dashStep = { icon: LayoutDashboard, label: "Business\nDashboard", color: "bg-indigo-100 text-indigo-700" };

function StepNode({ icon: Icon, label, color, step }: { icon: any; label: string; color: string; step?: number }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {step && (
        <div className="w-5 h-5 rounded-full bg-[#2563EB] flex items-center justify-center">
          <span className="text-white text-[9px] font-bold">{step}</span>
        </div>
      )}
      <div className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center shadow-sm`}>
        <Icon size={24} />
      </div>
      <p className="text-[11px] font-semibold text-slate-600 text-center whitespace-pre-line leading-tight">{label}</p>
    </div>
  );
}

export default function SolutionSection() {
  const ref = useScrollReveal();

  return (
    <section id="solutions" className="py-28 bg-[#F8FAFC] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-100/40 blur-[60px]" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-indigo-100/40 blur-[60px]" />
      </div>

      <div className="container relative">
        {/* Section Header */}
        <div className="max-w-xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            The Solution
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-5 leading-tight text-left" style={{ fontFamily: "var(--font-display)" }}>
            Your Reputation on{" "}
            <span className="gradient-text">Autopilot</span>
          </h2>
          <p className="text-lg text-slate-500 text-left">
            RepuAI handles the entire review journey — from appointment to Google rating — so you never have to think about it.
          </p>
        </div>

        {/* Workflow */}
        <div ref={ref} className="scroll-reveal">
          {/* Desktop: horizontal flow */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100">
              {/* Main flow: steps 1-4 */}
              <div className="flex items-center justify-center gap-0 mb-8">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-center">
                    <StepNode {...s} />
                    {i < steps.length - 1 && (
                      <div className="flex items-center mx-3">
                        <div className="w-8 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#312E81]" />
                        <ArrowRight size={12} className="text-[#2563EB] -ml-1" />
                      </div>
                    )}
                  </div>
                ))}

                {/* Branch indicator */}
                <div className="flex items-center mx-3">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-[#2563EB] to-slate-300" />
                </div>

                {/* Branch label */}
                <div className="flex flex-col items-center gap-1">
                  <div className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Positive</div>
                  <div className="w-px h-4 bg-slate-200" />
                  <div className="text-[10px] font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">Negative</div>
                </div>
              </div>

              {/* Branch paths */}
              <div className="flex items-start justify-center gap-16">
                {/* Positive path */}
                <div className="flex flex-col items-center gap-3">
                  <div className="w-px h-6 bg-emerald-300" />
                  <StepNode {...positiveStep} />
                  <div className="flex items-center gap-1">
                    <div className="w-6 h-0.5 bg-emerald-300" />
                    <ArrowRight size={10} className="text-emerald-500" />
                  </div>
                </div>

                {/* Negative path */}
                <div className="flex flex-col items-center gap-3">
                  <div className="w-px h-6 bg-orange-300" />
                  <StepNode {...negativeStep} />
                </div>
              </div>

              {/* Converge to AI */}
              <div className="flex flex-col items-center gap-3 mt-4">
                <div className="flex items-center gap-24">
                  <div className="w-px h-6 bg-emerald-300" />
                  <div className="w-px h-6 bg-orange-300" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-0.5 bg-gradient-to-r from-emerald-300 to-purple-300" />
                  <StepNode {...aiStep} />
                  <div className="flex items-center gap-1">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-purple-300 to-[#2563EB]" />
                    <ArrowRight size={12} className="text-[#2563EB] -ml-1" />
                  </div>
                  <StepNode {...dashStep} />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile: vertical flow */}
          <div className="lg:hidden bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex flex-col items-center gap-4">
              {steps.map((s, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <StepNode {...s} />
                  <ArrowDown size={16} className="text-[#2563EB]" />
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                <div className="flex flex-col items-center gap-2">
                  <div className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Positive</div>
                  <StepNode {...positiveStep} />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="text-[10px] font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">Negative</div>
                  <StepNode {...negativeStep} />
                </div>
              </div>
              <ArrowDown size={16} className="text-purple-400" />
              <StepNode {...aiStep} />
              <ArrowDown size={16} className="text-[#2563EB]" />
              <StepNode {...dashStep} />
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a href="#" className="btn-ripple inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#312E81] to-[#2563EB] rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.97] transition-all duration-150">
            See How It Works
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
