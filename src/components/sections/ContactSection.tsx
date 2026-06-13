"use client";

import { useState } from "react";
import { Phone, Mail, Clock, CheckCircle2, Send, HelpCircle, Loader2 } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "Commercial Construction",
  budget: "₹50L - ₹1Cr",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const tempErrors: Partial<FormState> = {};
    
    if (!form.name.trim()) {
      tempErrors.name = "Full Name is required";
    }
    
    if (!form.phone.trim()) {
      tempErrors.phone = "Mobile Number is required";
    } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      tempErrors.phone = "Please enter a valid 10-digit mobile number";
    }
    
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      tempErrors.email = "Please enter a valid email address";
    }

    if (!form.message.trim()) {
      tempErrors.message = "Message details are required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    
    // Simulate API submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      console.log("Naina Contact Form Payload:", form);
    }, 1800);
  };

  return (
    <section id="contact" className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background glow overlay */}
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionTitle
          subtitle="VIP Project Consultation"
          title="Start Your Project Journey"
          description="Ready to build your commercial headquarters, residential home, or purchase verified land plots in Patna? Fill in the parameters below to connect directly with our directors."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Differentiators & Contact Info Cards (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Why work with us */}
            <GlassCard
              variant="navy"
              hoverEffect={false}
              className="p-8 border border-white/5 bg-navy-900/40 backdrop-blur-md rounded-[24px]"
            >
              <h3 className="font-display text-lg font-bold text-white mb-5">
                Naina Delivery Assurances
              </h3>
              <ul className="space-y-4 font-sans text-xs sm:text-sm text-white/80">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-400 mt-0.5" />
                  <span>Free structured layout draft and cost approximations.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-400 mt-0.5" />
                  <span>Legally audited clear titles with full registration support.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-400 mt-0.5" />
                  <span>RERA-guaranteed completion terms with delay locks.</span>
                </li>
              </ul>
            </GlassCard>

            {/* Quick Contact & Hours */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Communication Cards */}
              <GlassCard
                variant="light"
                hoverEffect={true}
                className="p-5 border border-white/5 bg-navy-900/30 backdrop-blur-md rounded-[20px] flex flex-col gap-4"
              >
                <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                  Contact Channels
                </h4>
                <div className="flex flex-col gap-3 font-sans text-xs text-white/70">
                  <a href="tel:+918102771518" className="flex items-center gap-2 hover:text-gold-400 transition-colors">
                    <Phone className="h-4 w-4 text-gold-400 shrink-0" />
                    <span>+91 8102771518</span>
                  </a>
                  <a href="https://wa.me/918102771518" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold-400 transition-colors">
                    <HelpCircle className="h-4 w-4 text-gold-400 shrink-0" />
                    <span>WhatsApp Chat</span>
                  </a>
                  <a href="mailto:info@nainainfra.com" className="flex items-center gap-2 hover:text-gold-400 transition-colors">
                    <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                    <span>info@nainainfra.com</span>
                  </a>
                </div>
              </GlassCard>

              {/* Office hours card */}
              <GlassCard
                variant="light"
                hoverEffect={true}
                className="p-5 border border-white/5 bg-navy-900/30 backdrop-blur-md rounded-[20px] flex flex-col gap-4"
              >
                <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                  Office Hours
                </h4>
                <div className="flex items-start gap-2.5 font-sans text-xs text-white/70">
                  <Clock className="h-4.5 w-4.5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Monday – Saturday</p>
                    <p className="mt-1">09:00 AM – 06:00 PM</p>
                    <p className="text-[10px] text-white/40 mt-1">Sundays: Appointment Only</p>
                  </div>
                </div>
              </GlassCard>

            </div>

          </div>

          {/* Right Column: Lead Capture VIP Form (lg:col-span-7) */}
          <div className="lg:col-span-7 z-10 flex flex-col justify-center">
            <GlassCard
              variant="navy"
              hoverEffect={false}
              className="p-8 md:p-10 border border-gold-400/15 shadow-gold-lg/5 bg-navy-950/80 backdrop-blur-xl rounded-[24px]"
            >
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Name */}
                    <div className="flex flex-col gap-1.5 font-sans">
                      <label htmlFor="form-name" className="text-xs font-semibold text-white/80">Full Name *</label>
                      <input
                        id="form-name"
                        type="text"
                        name="name"
                        placeholder="e.g., Gaurav Kumar"
                        value={form.name}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900 border rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 ${
                          errors.name
                            ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/50"
                            : "border-white/10 focus:border-gold-400/50 focus:ring-gold-400/50"
                        }`}
                      />
                      {errors.name && <span className="text-[10px] text-red-400">{errors.name}</span>}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5 font-sans">
                      <label htmlFor="form-phone" className="text-xs font-semibold text-white/80">Mobile Number *</label>
                      <input
                        id="form-phone"
                        type="tel"
                        name="phone"
                        placeholder="e.g., 9876543210"
                        value={form.phone}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900 border rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 ${
                          errors.phone
                            ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/50"
                            : "border-white/10 focus:border-gold-400/50 focus:ring-gold-400/50"
                        }`}
                      />
                      {errors.phone && <span className="text-[10px] text-red-400">{errors.phone}</span>}
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Email */}
                    <div className="flex flex-col gap-1.5 font-sans">
                      <label htmlFor="form-email" className="text-xs font-semibold text-white/80">Email Address</label>
                      <input
                        id="form-email"
                        type="email"
                        name="email"
                        placeholder="e.g., client@example.com"
                        value={form.email}
                        onChange={handleInputChange}
                        className={`w-full bg-navy-900 border rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 ${
                          errors.email
                            ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/50"
                            : "border-white/10 focus:border-gold-400/50 focus:ring-gold-400/50"
                        }`}
                      />
                      {errors.email && <span className="text-[10px] text-red-400">{errors.email}</span>}
                    </div>

                    {/* Service Required Select */}
                    <div className="flex flex-col gap-1.5 font-sans">
                      <label htmlFor="form-service" className="text-xs font-semibold text-white/80">Service Category</label>
                      <select
                        id="form-service"
                        name="service"
                        value={form.service}
                        onChange={handleInputChange}
                        className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400/50"
                      >
                        <option value="Commercial Construction">Commercial Construction</option>
                        <option value="Residential Construction">Residential Construction</option>
                        <option value="Land Brokerage">Land Brokerage</option>
                        <option value="Property Consultation">Property Consultation</option>
                        <option value="Investment Advisory">Investment Advisory</option>
                      </select>
                    </div>

                  </div>

                  {/* Budget Selector */}
                  <div className="flex flex-col gap-1.5 font-sans">
                    <label htmlFor="form-budget" className="text-xs font-semibold text-white/80">Project Budget Range</label>
                    <select
                      id="form-budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleInputChange}
                      className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400/50"
                    >
                      <option value="Under ₹50L">Under ₹50 Lakhs</option>
                      <option value="₹50L - ₹1Cr">₹50 Lakhs – ₹1 Crore</option>
                      <option value="₹1Cr - ₹5Cr">₹1 Crore – ₹5 Crores</option>
                      <option value="₹5Cr - ₹10Cr">₹5 Crores – ₹10 Crores</option>
                      <option value="Above ₹10Cr">Above ₹10 Crores</option>
                    </select>
                  </div>

                  {/* Message details */}
                  <div className="flex flex-col gap-1.5 font-sans">
                    <label htmlFor="form-message" className="text-xs font-semibold text-white/80">Message / Requirements *</label>
                    <textarea
                      id="form-message"
                      name="message"
                      rows={4}
                      placeholder="Detail your requirements (e.g. location preferences, area configuration)..."
                      value={form.message}
                      onChange={handleInputChange}
                      className={`w-full bg-navy-900 border rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 resize-none ${
                        errors.message
                          ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/50"
                          : "border-white/10 focus:border-gold-400/50 focus:ring-gold-400/50"
                      }`}
                    />
                    {errors.message && <span className="text-[10px] text-red-400">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="gold"
                    disabled={isLoading}
                    className="w-full uppercase font-bold tracking-wide mt-2 py-4 text-xs flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4.5 w-4.5 animate-spin" />
                        Transmitting Query...
                      </>
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5" />
                        Submit Consultation Request
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="h-16 w-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/25">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    Inquiry Submitted Successfully
                  </h3>
                  <p className="font-sans text-sm text-white/70 max-w-sm leading-relaxed mb-8">
                    Your request has been registered in our corporate dashboard. A senior director from Naina Infra will call you shortly at <span className="text-gold-400 font-semibold">{form.phone}</span>.
                  </p>
                  <Button
                    variant="outline"
                    className="uppercase font-bold tracking-wide text-xs px-6 py-2.5"
                    onClick={() => {
                      setIsSuccess(false);
                      setForm(INITIAL_FORM);
                    }}
                  >
                    Send Another Request
                  </Button>
                </div>
              )}
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
