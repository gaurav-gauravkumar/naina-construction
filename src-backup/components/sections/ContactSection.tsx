'use client';

import { useState, type FormEvent } from 'react';
import { Phone, Mail, MessageCircle, Clock, CheckCircle, Send, Sparkles } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import { companyInfo } from '@/data/company';

const GOLD = '#D4AF37';
const DARK_BG = '#050D1E';

const propertyTypes = ['Commercial', 'Residential', 'Industrial', 'Land'] as const;
const budgetRanges = [
  'Under ₹50L',
  '₹50L – 1Cr',
  '₹1Cr – 5Cr',
  '₹5Cr – 10Cr',
  'Above ₹10Cr',
] as const;

const whyContactUs = [
  'Free project consultation & cost estimate',
  'Expert guidance on investment opportunities',
  'Customized payment plans & financing help',
  'Transparent pricing — no hidden charges',
  'Visit our completed projects anytime',
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  propertyType: '',
  budget: '',
  message: '',
};

type FormErrors = Partial<Record<keyof typeof initialForm, string>>;

export default function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  /* ── Validation ── */
  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      e.phone = 'Enter a valid 10-digit mobile number';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = 'Enter a valid email address';
    if (!form.message.trim()) e.message = 'Please enter your message';
    return e;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  }

  /* ── Shared input styles ── */
  const inputBase =
    'w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors duration-200 focus:bg-white/[0.07]';
  const inputBorder = (field: keyof FormErrors) =>
    errors[field] ? 'border-red-500/60' : 'border-white/10 focus:border-[#D4AF37]';

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: DARK_BG }}
    >
      {/* Decorative gradient blob */}
      <div
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full opacity-[0.04] blur-[120px]"
        style={{ background: GOLD }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-14 text-center">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: GOLD }}
          >
            Get In Touch
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Start Your Dream Project
          </h2>
          <div className="mx-auto mt-5 h-px w-20" style={{ backgroundColor: GOLD }} />
        </FadeIn>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ── Left: Form ── */}
          <FadeIn direction="left" delay={0.1}>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 p-12 text-center backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${GOLD}20` }}
                >
                  <CheckCircle className="h-8 w-8" style={{ color: GOLD }} />
                </div>
                <h3 className="mb-2 text-2xl font-bold text-white">Thank You!</h3>
                <p className="mb-6 text-gray-400">
                  We&apos;ve received your inquiry. Our team will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-lg px-6 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: GOLD }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-2xl border border-white/10 p-8 md:p-10 backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                {/* Name */}
                <div>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name *"
                    className={`${inputBase} ${inputBorder('name')}`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number *"
                    className={`${inputBase} ${inputBorder('phone')}`}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className={`${inputBase} ${inputBorder('email')}`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>

                {/* Property Type & Budget — side by side on md+ */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <select
                    name="propertyType"
                    value={form.propertyType}
                    onChange={handleChange}
                    className={`${inputBase} border-white/10 focus:border-[#D4AF37] ${
                      !form.propertyType ? 'text-gray-500' : ''
                    }`}
                  >
                    <option value="" disabled>
                      Property Type
                    </option>
                    {propertyTypes.map((t) => (
                      <option key={t} value={t} className="bg-gray-900 text-white">
                        {t}
                      </option>
                    ))}
                  </select>

                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className={`${inputBase} border-white/10 focus:border-[#D4AF37] ${
                      !form.budget ? 'text-gray-500' : ''
                    }`}
                  >
                    <option value="" disabled>
                      Budget Range
                    </option>
                    {budgetRanges.map((b) => (
                      <option key={b} value={b} className="bg-gray-900 text-white">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project *"
                    rows={4}
                    className={`${inputBase} ${inputBorder('message')} resize-none`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20"
                  style={{ background: `linear-gradient(135deg, ${GOLD}, #b8972e)` }}
                >
                  <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
                  Get Free Consultation
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </FadeIn>

          {/* ── Right: Info ── */}
          <FadeIn direction="right" delay={0.2}>
            <div className="flex flex-col gap-8">
              {/* Why contact us */}
              <div
                className="rounded-2xl border border-white/10 p-8 backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <h3 className="mb-5 text-lg font-semibold text-white">
                  Why Work With Us?
                </h3>
                <ul className="space-y-3">
                  {whyContactUs.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-gray-300">
                      <CheckCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: GOLD }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick contact */}
              <div
                className="rounded-2xl border border-white/10 p-8 backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <h3 className="mb-5 text-lg font-semibold text-white">
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <a
                    href={`tel:+91${companyInfo.phone}`}
                    className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4" style={{ color: GOLD }} />
                    +91 {companyInfo.phone}
                  </a>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4" style={{ color: GOLD }} />
                    {companyInfo.email}
                  </a>
                  <a
                    href={`https://wa.me/91${companyInfo.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-gray-300 transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" style={{ color: GOLD }} />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Office Hours */}
              <div
                className="rounded-2xl border border-white/10 p-8 backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <h3 className="mb-4 text-lg font-semibold text-white">
                  Office Hours
                </h3>
                <div className="flex items-start gap-3 text-sm text-gray-300">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: GOLD }} />
                  <div>
                    <p>Monday – Saturday</p>
                    <p className="font-medium text-white">9:00 AM – 6:00 PM</p>
                    <p className="mt-1 text-xs text-gray-500">Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
