/**
 * RepuAI Testimonials Section — Luminous Depth Design
 * Large modern testimonial cards with profile photos, metrics
 */
import { useStaggerReveal } from "@/hooks/useScrollReveal";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Owner, Mitchell Family Dental",
    avatar: "SM",
    avatarColor: "from-blue-400 to-indigo-500",
    rating: 5,
    quote: "RepuAI transformed our practice. We went from 47 Google reviews to over 380 in just 4 months. Our new patient bookings increased by 60% because people can actually find us now.",
    metric: "+340 reviews",
    metricLabel: "in 4 months",
    industry: "Dental Clinic",
  },
  {
    name: "Marco Rossi",
    role: "General Manager, Bella Vista Restaurant",
    avatar: "MR",
    avatarColor: "from-amber-400 to-orange-500",
    rating: 5,
    quote: "The AI response feature alone saves my team 10 hours a week. Every review gets a thoughtful, personalized reply within minutes. Our rating went from 3.8 to 4.7 stars in 3 months.",
    metric: "3.8 → 4.7★",
    metricLabel: "Google rating",
    industry: "Restaurant",
  },
  {
    name: "Jennifer Park",
    role: "Director, Park Wellness Spa & Salon",
    avatar: "JP",
    avatarColor: "from-rose-400 to-pink-500",
    rating: 5,
    quote: "I was skeptical at first, but the results speak for themselves. Our QR codes at checkout collect reviews automatically. We're now the #1 salon in our city on Google Maps.",
    metric: "#1 Ranked",
    metricLabel: "in city on Google",
    industry: "Salon",
  },
  {
    name: "Robert Chen",
    role: "CEO, FitLife Gym Network (12 locations)",
    avatar: "RC",
    avatarColor: "from-emerald-400 to-teal-500",
    rating: 5,
    quote: "Managing reputation across 12 gym locations was a nightmare before RepuAI. Now I get a single dashboard view of everything. The multi-location feature is a game-changer for franchises.",
    metric: "12 locations",
    metricLabel: "managed centrally",
    industry: "Gym Network",
  },
  {
    name: "Amanda Torres",
    role: "Practice Manager, City Medical Center",
    avatar: "AT",
    avatarColor: "from-violet-400 to-purple-500",
    rating: 5,
    quote: "Patient satisfaction scores are up 34% since we implemented RepuAI. The AI sentiment analysis helps us identify issues before they become complaints. It's like having a full-time reputation manager.",
    metric: "+34% CSAT",
    metricLabel: "patient satisfaction",
    industry: "Medical Clinic",
  },
  {
    name: "David Nakamura",
    role: "Owner, Nakamura Real Estate Group",
    avatar: "DN",
    avatarColor: "from-indigo-400 to-blue-500",
    rating: 5,
    quote: "In real estate, reputation is everything. RepuAI helped us collect testimonials from every client automatically. We've closed 3 major deals this year directly attributed to our improved online presence.",
    metric: "3 major deals",
    metricLabel: "from reputation growth",
    industry: "Real Estate",
  },
];

export default function TestimonialsSection() {
  const ref = useStaggerReveal(6);

  return (
    <section id="testimonials" className="py-28 bg-[#F8FAFC] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-blue-100/40 blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-indigo-100/40 blur-[80px]" />
      </div>

      <div className="container relative">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-sm font-semibold mb-6">
            <Star size={13} className="fill-amber-500 text-amber-500" />
            Customer Success Stories
          </div>
          <h2 className="text-4xl xl:text-5xl font-extrabold text-[#0F0E2A] mb-5 leading-tight text-left" style={{ fontFamily: "var(--font-display)" }}>
            Businesses That{" "}
            <span className="gradient-text">Transformed Their Reputation</span>
          </h2>
          <p className="text-lg text-slate-500 text-left">
            Real results from real businesses. See how RepuAI is changing the game across industries.
          </p>
        </div>

        {/* Cards */}
        <div ref={ref} className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="stagger-item hover-lift bg-white rounded-3xl p-7 border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-200 flex flex-col">
              {/* Quote icon */}
              <Quote size={28} className="text-blue-200 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}
              </div>

              {/* Quote */}
              <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-6">"{t.quote}"</p>

              {/* Metric */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl px-4 py-3 mb-5 flex items-center gap-3">
                <div className="text-2xl font-extrabold text-[#312E81]" style={{ fontFamily: "var(--font-display)" }}>{t.metric}</div>
                <div className="text-xs text-slate-500">{t.metricLabel}</div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
                <span className="ml-auto text-[10px] font-semibold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-full">{t.industry}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
