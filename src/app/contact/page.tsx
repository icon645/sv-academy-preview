import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { Reveal } from "@/components/ui/reveal";
import { PageHero, Section, SectionHeading } from "@/components/ui/section";
import { mapsEmbed, mapsLink, site, verificationNote } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact S.V. Academy Nagpur — Enquiries & Directions",
  description:
    "Contact S.V. Academy, Nagpur for financial market education enquiries. Submit the enquiry form, request directions, and confirm current course availability and timings.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const socialEntries = [
    { label: "Instagram", href: site.socials.instagram },
    { label: "Facebook", href: site.socials.facebook },
    { label: "YouTube", href: site.socials.youtube },
    { label: "LinkedIn", href: site.socials.linkedin },
  ].filter((entry) => entry.href);

  return (
    <>
      <PageHero
        eyebrow="Contact S.V. Academy"
        title={<>Start a Conversation About <span className="text-gradient-green">Your Learning Goals</span></>}
        description="Ask about financial market education, professional learning programs, preferred learning modes and current availability. Your enquiry is recorded for the academy team."
      />

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Enquiry Form"
              title={<>Tell Us What You Want to <span className="text-gradient-green">Learn</span></>}
              description="Complete the form and the academy team can follow up with verified details. Required fields are marked with an asterisk."
            />
            <Reveal className="mt-8">
              <div className="space-y-4">
                <div className="flex gap-4 rounded-2xl border border-line/30 bg-forest-800/35 p-5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-300" aria-hidden="true" />
                  <p className="text-xs leading-6 text-muted">
                    Your details are used to respond to this enquiry. We do not sell personal
                    information. Read the <a href="/privacy-policy" className="text-forest-300 underline underline-offset-4">Privacy Policy</a>.
                  </p>
                </div>
                <div className="flex gap-4 rounded-2xl border border-line/30 bg-forest-800/35 p-5">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest-300" aria-hidden="true" />
                  <p className="text-xs leading-6 text-muted">
                    The WhatsApp button records your enquiry first. If the academy's verified
                    WhatsApp number is configured, it also opens a pre-filled chat; otherwise the
                    enquiry remains safely recorded.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <EnquiryForm source="contact-page" />
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-line/20 bg-forest-900">
        <SectionHeading
          eyebrow="Contact Information"
          title={<>Visit, Call or <span className="text-gradient-green">Connect</span></>}
          description="Only verified contact details are published. Unconfirmed channels are clearly marked rather than replaced with placeholder numbers."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <div className="surface-card h-full rounded-3xl p-7">
              <MapPin className="h-6 w-6 text-forest-300" aria-hidden="true" />
              <h2 className="mt-5 font-display text-xl text-heading">Academy Address</h2>
              <p className="mt-3 text-sm leading-7 text-secondary">
                {site.address.line1},
                <br />
                {site.address.line2},
                <br />
                {site.address.line3}
              </p>
              <span className="mt-4 inline-block rounded-full border border-line/40 px-3 py-1 text-[0.6rem] tracking-[0.14em] text-muted">
                SUBJECT TO VERIFICATION
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="surface-card h-full rounded-3xl p-7">
              <Clock className="h-6 w-6 text-forest-300" aria-hidden="true" />
              <h2 className="mt-5 font-display text-xl text-heading">Business Hours</h2>
              <p className="mt-3 font-display text-2xl text-heading">{site.hours.label}</p>
              <p className="mt-2 text-sm leading-7 text-secondary">
                Supplied for initial setup. Please confirm current opening hours before visiting.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="surface-card h-full rounded-3xl p-7">
              <Phone className="h-6 w-6 text-forest-300" aria-hidden="true" />
              <h2 className="mt-5 font-display text-xl text-heading">Phone & WhatsApp</h2>
              {site.phone ? (
                <a href={`tel:${site.phone}`} className="mt-3 block text-sm text-secondary hover:text-heading">
                  {site.phone}
                </a>
              ) : (
                <p className="mt-3 text-sm leading-7 text-muted">
                  Phone number will be published after verification. Please use the enquiry form.
                </p>
              )}
              {site.whatsapp ? (
                <a
                  href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost mt-4 !text-sm"
                >
                  WhatsApp chat
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="surface-card h-full rounded-3xl p-7">
              <Mail className="h-6 w-6 text-forest-300" aria-hidden="true" />
              <h2 className="mt-5 font-display text-xl text-heading">Email & Social</h2>
              {site.email ? (
                <a href={`mailto:${site.email}`} className="mt-3 block text-sm text-secondary hover:text-heading">
                  {site.email}
                </a>
              ) : (
                <p className="mt-3 text-sm leading-7 text-muted">
                  Email will be published after verification.
                </p>
              )}
              {socialEntries.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {socialEntries.map((entry) => (
                    <a
                      key={entry.label}
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line/45 px-3 py-1.5 text-xs text-secondary hover:border-forest-300 hover:text-heading"
                    >
                      {entry.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs leading-6 text-muted">
                  Official social profiles will be linked after verification.
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <div className="rounded-2xl border border-line/30 bg-forest-800/35 p-5 text-xs leading-6 text-muted">
            {verificationNote}
          </div>
        </Reveal>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Location"
            title={<>Find S.V. Academy <span className="text-gradient-green">in Nagpur</span></>}
            description="The map uses the supplied Nagpur address for initial setup. Confirm the exact location and map pin with the academy before travelling."
          />
          <Reveal>
            <a href={mapsLink()} target="_blank" rel="noreferrer" className="btn-primary">
              Get Directions
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-[2rem] border border-line/40 bg-forest-800">
            <iframe
              title="Map showing the supplied S.V. Academy location in Ramdas Peth, Nagpur"
              src={mapsEmbed()}
              className="h-[380px] w-full grayscale-[0.35] contrast-[1.05] md:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </Section>
    </>
  );
}

export const dynamic = "force-dynamic";