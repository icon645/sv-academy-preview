import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "./logo";
import { disclaimer, footerLearningLinks, mapsLink, site } from "@/lib/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Founder", href: "/founder" },
  { label: "Courses", href: "/courses" },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Learning Programs", href: "/learning-programs" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const socialEntries = [
  { label: "Instagram", href: site.socials.instagram },
  { label: "Facebook", href: site.socials.facebook },
  { label: "YouTube", href: site.socials.youtube },
  { label: "LinkedIn", href: site.socials.linkedin },
].filter((entry) => entry.href);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line/30 bg-forest-900">
      <div className="hex-pattern absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr_0.85fr_1.15fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-7 text-secondary">
              S.V. Academy is a financial market education and professional learning institute in
              Nagpur, focused on structured learning, analytical thinking, risk awareness and
              disciplined decision-making.
            </p>
            <p className="mt-5 font-numeric text-[0.65rem] tracking-[0.24em] text-forest-300">
              LEARN. ANALYSE. UNDERSTAND. GROW.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socialEntries.length > 0 ? (
                socialEntries.map((entry) => (
                  <a
                    key={entry.label}
                    href={entry.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line/45 px-4 py-2 text-xs text-secondary transition-colors hover:border-forest-300 hover:text-heading"
                  >
                    {entry.label}
                  </a>
                ))
              ) : (
                <span className="text-xs leading-6 text-muted">
                  Official social profiles will be linked after verification.
                </span>
              )}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg text-heading">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-underline text-sm text-secondary transition-colors hover:text-heading"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg text-heading">Learning Areas</h2>
            <ul className="mt-5 space-y-3">
              {footerLearningLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-underline text-sm text-secondary transition-colors hover:text-heading"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/courses/equity-research"
                  className="link-underline text-sm text-secondary transition-colors hover:text-heading"
                >
                  Equity Research
                </Link>
              </li>
              <li>
                <Link
                  href="/courses/cryptocurrency-education"
                  className="link-underline text-sm text-secondary transition-colors hover:text-heading"
                >
                  Cryptocurrency Education
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg text-heading">Contact</h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-secondary">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                <span>
                  {site.address.line1},
                  <br />
                  {site.address.line2},
                  <br />
                  {site.address.line3}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                <span>
                  {site.hours.label}
                  <span className="block text-xs text-muted">Subject to verification</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                {site.phone ? (
                  <a href={`tel:${site.phone}`} className="hover:text-heading">
                    {site.phone}
                  </a>
                ) : (
                  <span className="text-muted">Phone number to be published after verification</span>
                )}
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                {site.email ? (
                  <a href={`mailto:${site.email}`} className="hover:text-heading">
                    {site.email}
                  </a>
                ) : (
                  <span className="text-muted">Email to be published after verification</span>
                )}
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary !px-5 !py-3 !text-xs">
                Enquire Now
              </Link>
              <a
                href={mapsLink()}
                target="_blank"
                rel="noreferrer"
                className="btn-outline !px-5 !py-3 !text-xs"
              >
                Get Directions
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            {site.whatsapp ? (
              <a
                href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost mt-5 !text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            ) : null}
          </div>
        </div>

        <div className="gold-free-rule mt-14" />
        <div className="mt-7 rounded-2xl border border-line/25 bg-forest-800/40 p-5">
          <p className="text-xs leading-6 text-muted">
            <span className="font-semibold text-secondary">Risk Disclaimer: </span>
            {disclaimer}
          </p>
        </div>
        <div className="mt-7 flex flex-col items-start justify-between gap-4 text-xs text-muted md:flex-row md:items-center">
          <p>© {year} S.V. Academy, Nagpur. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-heading">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-heading">
              Terms &amp; Conditions
            </Link>
            <Link href="/risk-disclosure" className="transition-colors hover:text-heading">
              Risk Disclosure
            </Link>
            <Link href="/faq" className="transition-colors hover:text-heading">
              FAQ
            </Link>
            <Link href="/testimonials" className="transition-colors hover:text-heading">
              Testimonials
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}