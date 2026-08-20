/**
 * RepuAI Demo Booking Page
 * Full-page conversion-focused experience
 * Left: Dashboard insights, Right: Booking form
 */
import { useState } from "react";
import { Phone, Mail, Building2, MapPin, FileText, CheckCircle2, ArrowLeft, TrendingUp, Star, MessageSquare, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import Navbar from "@/components/Navbar";

const sparkData = [{ v: 3.8 }, { v: 4.0 }, { v: 4.1 }, { v: 4.3 }, { v: 4.5 }, { v: 4.7 }, { v: 4.9 }];

interface BookDemoFormData {
  name: string;
  phone: string;
  email: string;
  organization: string;
  province: string;
  city: string;
  details: string;
  preferredContact: "phone" | "email";
}

export default function DemoPage() {
  const [formData, setFormData] = useState<BookDemoFormData>({
    name: "",
    phone: "",
    email: "",
    organization: "",
    province: "",
    city: "",
    details: "",
    preferredContact: "email",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<BookDemoFormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: Partial<BookDemoFormData> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email address";
    if (!formData.organization.trim()) newErrors.organization = "Organization is required";
    if (!formData.province.trim()) newErrors.province = "Province is required";
    if (!formData.city.trim()) newErrors.city = "City is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookDemoFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setSubmitted(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 3000);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Main Content */}
      <div className="container py-12 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Insights & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h1 className="text-5xl font-extrabold text-[#0F0E2A] mb-4 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                See Your Reputation{" "}
                <span className="gradient-text">Transform</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Join 1,000+ businesses already using RepuAI to automatically collect reviews, analyze sentiment, and boost their Google ratings.
              </p>
            </div>

            {/* Key Metrics */}
            <div className="space-y-4">
              {[
                { icon: Star, label: "Average Rating Increase", value: "+0.8 stars", detail: "in first 90 days" },
                { icon: TrendingUp, label: "Review Collection Rate", value: "+340%", detail: "automated requests" },
                { icon: MessageSquare, label: "Response Time", value: "< 2 minutes", detail: "AI-powered replies" },
              ].map((metric, i) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                    className="flex items-start gap-4 p-4 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-2xl border border-slate-200"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#312E81] to-[#2563EB] flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 font-medium">{metric.label}</p>
                      <p className="text-2xl font-extrabold text-[#0F0E2A]" style={{ fontFamily: "var(--font-display)" }}>
                        {metric.value}
                      </p>
                      <p className="text-xs text-slate-600">{metric.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-6 border border-indigo-200 hidden lg:block"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>
                    Live Dashboard Preview
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">Real-time reputation metrics</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded-xl">
                  <span className="text-xs font-medium text-slate-600">Google Rating</span>
                  <span className="text-lg font-extrabold text-amber-600">4.9★</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-xl">
                  <span className="text-xs font-medium text-slate-600">Reviews Today</span>
                  <span className="text-lg font-extrabold text-blue-600">+127</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-xl">
                  <span className="text-xs font-medium text-slate-600">Response Rate</span>
                  <span className="text-lg font-extrabold text-emerald-600">94.2%</span>
                </div>
              </div>
            </motion.div>

            {/* Trust Signals */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2">
                {["JD", "SM", "AK", "RB"].map((initials, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold border-2 border-white"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Trusted by industry leaders</p>
                <p className="text-xs text-slate-500">1,000+ businesses worldwide</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="sticky top-24"
          >
            {submitted ? (
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 border border-emerald-200 text-center lg:sticky lg:top-24">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <CheckCircle2 size={64} className="text-emerald-500 mx-auto mb-6" />
                </motion.div>
                <h2 className="text-3xl font-extrabold text-emerald-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>
                  Demo Booked!
                </h2>
                <p className="text-emerald-700 mb-6">
                  We'll send you a confirmation email shortly. Our team will reach out to you at your preferred contact method within 24 hours.
                </p>
                <a
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors"
                >
                  <ArrowLeft size={16} />
                  Back to Home
                </a>
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
                {/* Form Header */}
                <div className="bg-gradient-to-r from-[#312E81] via-[#2563EB] to-[#1e3a8a] px-8 py-8">
                  <h2 className="text-2xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
                    Book Your Demo
                  </h2>
                  <p className="text-blue-100 mt-2 text-sm">
                    See how RepuAI transforms your reputation in 30 minutes
                  </p>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="px-8 py-8 space-y-5">
                  {/* Row 1: Name & Phone */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                          errors.name
                            ? "border-red-300 bg-red-50"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone size={16} className="absolute left-4 top-3.5 text-slate-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                            errors.phone
                              ? "border-red-300 bg-red-50"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-4 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                          errors.email
                            ? "border-red-300 bg-red-50"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Organization & Province */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Organization *
                      </label>
                      <div className="relative">
                        <Building2 size={16} className="absolute left-4 top-3.5 text-slate-400" />
                        <input
                          type="text"
                          name="organization"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="Your Company"
                          className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                            errors.organization
                              ? "border-red-300 bg-red-50"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        />
                      </div>
                      {errors.organization && (
                        <p className="text-red-500 text-xs mt-1">{errors.organization}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Province/State *
                      </label>
                      <div className="relative">
                        <MapPin size={16} className="absolute left-4 top-3.5 text-slate-400" />
                        <input
                          type="text"
                          name="province"
                          value={formData.province}
                          onChange={handleChange}
                          placeholder="Ontario"
                          className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                            errors.province
                              ? "border-red-300 bg-red-50"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        />
                      </div>
                      {errors.province && (
                        <p className="text-red-500 text-xs mt-1">{errors.province}</p>
                      )}
                    </div>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      City *
                    </label>
                    <div className="relative">
                      <MapPin size={16} className="absolute left-4 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Toronto"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                          errors.city
                            ? "border-red-300 bg-red-50"
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      />
                    </div>
                    {errors.city && (
                      <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                    )}
                  </div>

                  {/* Additional Details */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Additional Details (Optional)
                    </label>
                    <div className="relative">
                      <FileText size={16} className="absolute left-4 top-3.5 text-slate-400 pointer-events-none" />
                      <textarea
                        name="details"
                        value={formData.details}
                        onChange={handleChange}
                        placeholder="Tell us about your business..."
                        rows={2}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 bg-white hover:border-slate-300 focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all duration-150 resize-none"
                      />
                    </div>
                  </div>

                  {/* Preferred Contact */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">
                      Preferred Method of Contact *
                    </label>
                    <div className="flex gap-4">
                      {[
                        { value: "phone", label: "Phone", icon: Phone },
                        { value: "email", label: "Email", icon: Mail },
                      ].map((option) => {
                        const Icon = option.icon;
                        return (
                          <label
                            key={option.value}
                            className="flex items-center gap-3 cursor-pointer group"
                          >
                            <input
                              type="radio"
                              name="preferredContact"
                              value={option.value}
                              checked={formData.preferredContact === option.value}
                              onChange={handleChange}
                              className="w-4 h-4 accent-[#2563EB] cursor-pointer"
                            />
                            <Icon size={16} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
                            <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                              {option.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-[#312E81] to-[#2563EB] text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 flex items-center justify-center gap-2 mt-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Booking...
                      </>
                    ) : (
                      "Book Demo Now"
                    )}
                  </button>

                  {submitError && (
                    <p className="text-red-600 text-sm text-center pt-1" role="alert">
                      {submitError}
                    </p>
                  )}

                  <p className="text-xs text-center text-slate-500 pt-2">
                    We respect your privacy. No spam, ever.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
