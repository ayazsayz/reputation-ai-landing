/**
 * RepuAI Book Demo Modal — Premium Form
 * Luminous Depth Design System
 * Smooth animations, validation, and glassmorphism
 */
import { useState } from "react";
import { X, Phone, Mail, Building2, MapPin, FileText, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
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

      // Reset after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          phone: "",
          email: "",
          organization: "",
          province: "",
          city: "",
          details: "",
          preferredContact: "email",
        });
        onClose();
      }, 3000);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-[#312E81] via-[#2563EB] to-[#1e3a8a] px-8 py-8">
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-xl transition-colors duration-150"
                >
                  <X size={20} className="text-white" />
                </button>
                <h2 className="text-3xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
                  Book Your Demo
                </h2>
                <p className="text-blue-100 mt-2">
                  See how RepuAI can transform your reputation management
                </p>
              </div>

              {/* Success State */}
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-8 py-16 flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle2 size={64} className="text-emerald-500 mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-[#0F0E2A] mb-2" style={{ fontFamily: "var(--font-display)" }}>
                    Demo Booked!
                  </h3>
                  <p className="text-slate-500 max-w-sm">
                    We'll send you a confirmation email shortly. Our team will reach out to you at your preferred contact method.
                  </p>
                </motion.div>
              ) : (
                /* Form */
                <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
                  {/* Row 1: Name & Phone */}
                  <div className="grid md:grid-cols-2 gap-6">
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
                        <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>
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
                        <p className="text-red-500 text-xs mt-1.5">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Email */}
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
                      <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>
                    )}
                  </div>

                  {/* Row 3: Organization & Province */}
                  <div className="grid md:grid-cols-2 gap-6">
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
                        <p className="text-red-500 text-xs mt-1.5">{errors.organization}</p>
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
                        <p className="text-red-500 text-xs mt-1.5">{errors.province}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 4: City */}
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
                      <p className="text-red-500 text-xs mt-1.5">{errors.city}</p>
                    )}
                  </div>

                  {/* Row 5: Additional Details */}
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
                        placeholder="Tell us about your business, industry, or specific needs..."
                        rows={3}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-200 bg-white hover:border-slate-300 focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all duration-150 resize-none"
                      />
                    </div>
                  </div>

                  {/* Row 6: Preferred Contact */}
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
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-all duration-150"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-[#312E81] to-[#2563EB] text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Booking...
                        </>
                      ) : (
                        "Book Demo"
                      )}
                    </button>
                  </div>

                  {submitError && (
                    <p className="text-red-600 text-sm text-center" role="alert">
                      {submitError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
