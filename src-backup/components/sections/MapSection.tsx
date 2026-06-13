import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import { companyInfo } from '@/data/company';

const NAVY = '#0B1F4D';
const GOLD = '#D4AF37';

const contactDetails = [
  {
    icon: MapPin,
    label: 'Our Office',
    value: companyInfo.address,
    href: undefined,
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: `+91 ${companyInfo.phone}`,
    href: `tel:+91${companyInfo.phone}`,
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: companyInfo.email,
    href: `mailto:${companyInfo.email}`,
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon – Sat: 9:00 AM – 6:00 PM',
    href: undefined,
  },
];

export default function MapSection() {
  return (
    <section
      id="location"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: NAVY }}
    >
      {/* Subtle top border */}
      <div
        className="absolute inset-x-0 top-0 h-px opacity-20"
        style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="mb-14 text-center">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: GOLD }}
          >
            Our Location
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Visit Our Office
          </h2>
          <div
            className="mx-auto mt-5 h-px w-20"
            style={{ backgroundColor: GOLD }}
          />
        </FadeIn>

        {/* Two-column layout */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* ── Left: Google Maps ── */}
          <FadeIn direction="left" delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <iframe
                title="Naina Infra Projects Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.5!2d85.05!3d25.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDM3JzQ4LjAiTiA4NcKwMDMnMDAuMCJF!5e0!3m2!1sen!2sin!4v1&q=Usri+Bazar+Danapur+Patna+Bihar"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </FadeIn>

          {/* ── Right: Contact Details Card ── */}
          <FadeIn direction="right" delay={0.2}>
            <div
              className="flex h-full flex-col justify-center rounded-2xl border border-white/10 p-8 md:p-10"
              style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
            >
              <h3 className="mb-8 text-xl font-semibold text-white">
                Contact Information
              </h3>

              <div className="space-y-7">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${GOLD}15` }}
                    >
                      <Icon className="h-5 w-5" style={{ color: GOLD }} />
                    </div>
                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-400">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-base font-medium text-white transition-colors hover:underline"
                          style={{ textDecorationColor: GOLD }}
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-base font-medium text-white">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Divider + CTA */}
              <div
                className="mt-10 h-px w-full opacity-20"
                style={{ backgroundColor: GOLD }}
              />
              <p className="mt-6 text-sm leading-relaxed text-gray-400">
                Visit our office for a free consultation. We&apos;d love to
                discuss your next project over a cup of chai.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
