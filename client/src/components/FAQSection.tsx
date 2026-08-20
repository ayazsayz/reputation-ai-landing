/**
 * RepuAI FAQ Section — Luminous Depth Design
 * Modern accordion with smooth animations
 */
import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How quickly can I start collecting reviews?",
    a: "You can be up and running in under 10 minutes. Connect your Google Business Profile, import your customer list, and send your first review request campaign immediately. Most businesses see their first new reviews within 24 hours.",
  },
  {
    q: "Is RepuAI HIPAA compliant for medical practices?",
    a: "Yes. Our Enterprise plan includes full HIPAA compliance with BAA agreements, encrypted data storage, and audit trails. We work with hundreds of medical clinics, dental practices, and hospitals who require healthcare-grade data protection.",
  },
  {
    q: "How does the AI review response feature work?",
    a: "Our AI analyzes each review's content, sentiment, and context, then generates a personalized, on-brand response. You can review and edit before publishing, or enable auto-publish for 5-star reviews. The AI learns your brand voice over time.",
  },
  {
    q: "Can I manage multiple business locations?",
    a: "Absolutely. Our Growth plan supports up to 5 locations, and Enterprise supports unlimited locations. You get a unified dashboard to compare performance, share insights across locations, and manage all reviews from one place.",
  },
  {
    q: "What happens to negative reviews?",
    a: "When a customer gives a low rating (1-3 stars), RepuAI routes them to a private feedback form instead of a public review platform. This lets you resolve issues privately, improve your service, and prevent negative reviews from hurting your public rating.",
  },
  {
    q: "Does RepuAI integrate with my existing software?",
    a: "Yes. We integrate with 200+ platforms including Mindbody, Jane App, OpenTable, Calendly, Salesforce, HubSpot, and more. We also offer a full REST API for custom integrations. Our team can help with custom setups on Enterprise plans.",
  },
  {
    q: "What's your cancellation policy?",
    a: "You can cancel anytime with no penalties. Monthly plans end at the next billing cycle. Annual plans can be cancelled for a prorated refund within 30 days. We also offer a 14-day free trial — no credit card required.",
  },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-200 ${isOpen ? "border-[#2563EB]/30 shadow-md shadow-blue-500/5" : "border-slate-100 hover:border-slate-200"}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-sm font-semibold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>{q}</span>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${isOpen ? "bg-[#2563EB] text-white" : "bg-slate-100 text-slate-500"}`}>
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-out"
        style={{ maxHeight: isOpen ? "300px" : "0px" }}
      >
        <p className="px-6 pb-5 text-sm text-slate-500 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useScrollReveal();

  return (
    <section id="faq" className="py-28 bg-[#F8FAFC] relative overflow-hidden">
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div ref={ref} className="scroll-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-[#2563EB] text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
              FAQ
            </div>
            <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-6 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Questions?{" "}
              <span className="gradient-text">We've Got Answers</span>
            </h2>
            <p className="text-lg text-slate-500 mb-8">
              Everything you need to know about RepuAI. Can't find your answer? Our team is happy to help.
            </p>
            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#2563EB] border border-[#2563EB]/30 rounded-2xl hover:bg-blue-50 transition-colors duration-150">
              Chat with Support
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { v: "< 2min", l: "Average response time" },
                { v: "99.9%", l: "Uptime SLA" },
                { v: "200+", l: "Integrations" },
                { v: "24/7", l: "Support available" },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <p className="text-2xl font-extrabold text-[#312E81] mb-1" style={{ fontFamily: "var(--font-display)" }}>{s.v}</p>
                  <p className="text-xs text-slate-500">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
