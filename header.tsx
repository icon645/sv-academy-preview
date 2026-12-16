"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { LogoLink } from "./logo";
import { navLinks, site, whatsappLink } from "@/lib/site";

type NavItem = {
  label: string;
  href: string;
  children?: readonly { label: string; href: string; description: string }[];
};

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function HeaderInner() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();
  const waLink = whatsappLink(
    "Hello S.V. Academy, I would like to enquire about your financial market education programs."
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMenu = (label: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setOpenDropdown(label);
  };
  const closeMenu = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 140);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "glass border-b border-line/35 shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          : "border-b border-transparent bg-gradient-to-b from-forest-950/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <LogoLink className="relative z-10" />

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary navigation">
          {(navLinks as readonly NavItem[]).map((item) => {
            const active =
              isActivePath(pathname, item.href) ||
              item.children?.some((child) => isActivePath(pathname, child.href));
            if (item.children) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={closeMenu}
                  onFocus={() => openMenu(item.label)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) closeMenu();
                  }}
                >
                  <Link
                    href={item.href}
                    className={`relative flex items-center gap-1 rounded-full px-3 py-2 text-[0.8rem] font-medium transition-colors ${
                      active ? "text-heading" : "text-secondary hover:text-heading"
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                    {active ? <ActiveDot /> : null}
                  </Link>
                  <AnimatePresence>
                    {isOpen ? (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22 }}
                        className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4"
                      >
                        <div className="glass overflow-hidden rounded-2xl border border-line/45 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-xl px-4 py-3.5 transition-colors hover:bg-forest-500/20"
                            >
                              <span className="block font-display text-[0.98rem] text-heading">
                                {child.label}
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-muted">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3 py-2 text-[0.8rem] font-medium transition-colors ${
                  active ? "text-heading" : "text-secondary hover:text-heading"
                }`}
              >
                {item.label}
                {active ? <ActiveDot /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          {waLink ? (
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              aria-label="Enquire on WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full border border-line/50 text-sage transition-all hover:border-forest-300 hover:bg-forest-500/25 hover:text-heading"
            >
              <MessageCircle className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href="/contact?channel=whatsapp"
              aria-label="WhatsApp enquiry — contact form"
              title="WhatsApp enquiry"
              className="grid h-10 w-10 place-items-center rounded-full border border-line/50 text-sage transition-all hover:border-forest-300 hover:bg-forest-500/25 hover:text-heading"
            >
              <MessageCircle className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
            </Link>
          )}
          <Link href="/contact?intent=enquire" className="btn-outline !px-4 !py-2.5 !text-[0.78rem]">
            Enquire Now
          </Link>
          <Link href="/contact?intent=apply" className="btn-primary !px-4 !py-2.5 !text-[0.78rem]">
            Apply Now
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-line/50 text-heading xl:hidden"
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                mobileOpen ? "top-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-3 h-0.5 w-5 bg-current transition-all duration-300 ${
                mobileOpen ? "top-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="glass fixed inset-x-0 bottom-0 top-[78px] z-40 overflow-y-auto border-t border-line/35 xl:hidden"
          >
            <nav className="mx-auto max-w-2xl px-5 py-8" aria-label="Mobile navigation">
              {(navLinks as readonly NavItem[]).map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.04 }}
                  className="border-b border-line/25"
                >
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-4 font-display text-xl text-heading"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 text-forest-300" aria-hidden="true" />
                  </Link>
                  {item.children ? (
                    <div className="mb-4 grid gap-1 rounded-2xl bg-forest-900/60 p-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-xl px-4 py-3 text-sm text-secondary hover:bg-forest-500/20 hover:text-heading"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </motion.div>
              ))}
              <div className="mt-8 grid gap-3">
                <Link href="/contact?intent=apply" className="btn-primary w-full">
                  Apply Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/contact?intent=enquire" className="btn-outline w-full">
                  Enquire Now
                </Link>
                {waLink ? (
                  <a href={waLink} target="_blank" rel="noreferrer" className="btn-outline w-full">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                ) : (
                  <Link href="/contact?channel=whatsapp" className="btn-outline w-full">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Enquiry
                  </Link>
                )}
              </div>
              <p className="mt-8 text-center text-xs leading-6 text-muted">
                {site.address.line3}
                <br />
                Educational content only. Market outcomes are not guaranteed.
              </p>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function ActiveDot() {
  return (
    <motion.span
      layoutId="active-nav-dot"
      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-forest-300 shadow-[0_0_10px_#68B67D]"
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
    />
  );
}

export function Header() {
  return (
    <Suspense fallback={<div className="h-[78px]" />}>
      <HeaderInner />
    </Suspense>
  );
}