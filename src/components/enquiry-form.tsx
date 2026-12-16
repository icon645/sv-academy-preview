"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { courseEnquiryOptions } from "@/data/courses";
import { site, whatsappLink } from "@/lib/site";

const modes = ["Offline — Nagpur", "Online", "Need guidance"];

type EnquiryFormProps = {
  defaultCourse?: string;
  compact?: boolean;
  source?: string;
};

function EnquiryFormInner({ defaultCourse = "General Enquiry", compact = false, source = "website" }: EnquiryFormProps) {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [course, setCourse] = useState(() => {
    const queryCourse = searchParams.get("course");
    return queryCourse && courseEnquiryOptions.includes(queryCourse) ? queryCourse : defaultCourse;
  });
  const [channel, setChannel] = useState(
    () => searchParams.get("channel") ?? searchParams.get("intent") ?? source
  );
  const [submitKind, setSubmitKind] = useState<"form" | "whatsapp">("form");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") ?? ""),
      mobile: String(data.get("mobile") ?? ""),
      email: String(data.get("email") ?? ""),
      course: String(data.get("course") ?? ""),
      learningMode: String(data.get("learningMode") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
      source: channel,
    };

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok: boolean; message?: string; error?: string };
      if (!response.ok || !result.ok) {
        setStatus("error");
        setFeedback(result.error ?? "Unable to submit your enquiry. Please try again.");
        return;
      }

      const waHref = whatsappLink(
        `Hello S.V. Academy, my name is ${payload.fullName}. I am interested in ${payload.course} (${payload.learningMode}). ${payload.message}`.trim()
      );
      if (submitKind === "whatsapp" && waHref) {
        window.open(waHref, "_blank", "noopener,noreferrer");
      }

      setStatus("success");
      setFeedback(
        submitKind === "whatsapp" && !waHref
          ? "Your enquiry has been recorded. The WhatsApp shortcut will activate once the academy publishes its verified WhatsApp number."
          : result.message ?? "Your enquiry has been recorded."
      );
      form.reset();
      setCourse(defaultCourse);
    } catch {
      setStatus("error");
      setFeedback("A network error occurred. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface-card rounded-3xl p-8 text-center"
          role="status"
        >
          <CheckCircle2 className="mx-auto h-12 w-12 text-forest-300" aria-hidden="true" />
          <h3 className="mt-5 font-display text-2xl text-heading">Enquiry recorded</h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-secondary">{feedback}</p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="btn-outline mt-6 !text-sm"
          >
            Submit another enquiry
          </button>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card rounded-3xl p-6 sm:p-8" noValidate>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="fullName" className="field-label">
            Full Name <span className="text-forest-300">*</span>
          </label>
          <input id="fullName" name="fullName" required autoComplete="name" className="field" placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="mobile" className="field-label">
            Mobile Number <span className="text-forest-300">*</span>
          </label>
          <input id="mobile" name="mobile" required autoComplete="tel" inputMode="tel" className="field" placeholder="Your mobile number" />
        </div>
        <div>
          <label htmlFor="email" className="field-label">
            Email Address <span className="text-forest-300">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className="field" placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="course" className="field-label">
            Interested Course <span className="text-forest-300">*</span>
          </label>
          <select
            id="course"
            name="course"
            required
            className="field"
            value={course}
            onChange={(event) => setCourse(event.target.value)}
          >
            {courseEnquiryOptions.map((option) => (
              <option key={option} value={option} className="bg-forest-900">
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor="learningMode" className="field-label">
            Preferred Learning Mode <span className="text-forest-300">*</span>
          </label>
          <select id="learningMode" name="learningMode" required className="field" defaultValue="Need guidance">
            {modes.map((mode) => (
              <option key={mode} value={mode} className="bg-forest-900">
                {mode}
              </option>
            ))}
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <label htmlFor="message" className="field-label">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={compact ? 3 : 4}
            className="field resize-y"
            placeholder="Tell us what you would like to learn or ask about."
          />
        </div>
      </div>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-6 text-muted">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[#287A50]" />
        <span>
          I agree to be contacted about my enquiry and acknowledge the{" "}
          <a href="/privacy-policy" className="text-forest-300 underline underline-offset-4">
            Privacy Policy
          </a>
          . No investment advice is being requested or provided.
        </span>
      </label>

      {status === "error" ? (
        <p role="alert" className="mt-4 rounded-xl border border-[#852F32]/60 bg-[#852F32]/15 px-4 py-3 text-sm text-[#f3d7d8]">
          {feedback}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          onClick={() => setSubmitKind("form")}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" && submitKind === "form" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          Submit Enquiry
        </button>
        <button
          type="submit"
          disabled={status === "submitting"}
          onClick={() => setSubmitKind("whatsapp")}
          className="btn-outline disabled:cursor-not-allowed disabled:opacity-70"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Enquiry
        </button>
      </div>
      <p className="mt-4 text-[0.7rem] leading-5 text-muted">
        {site.whatsapp
          ? "WhatsApp enquiries open a chat with the academy after your details are recorded."
          : "WhatsApp shortcut will activate after the academy publishes its verified number. Your enquiry is still recorded now."}
      </p>
    </form>
  );
}

export function EnquiryForm(props: EnquiryFormProps) {
  return (
    <Suspense fallback={<div className="surface-card h-[560px] animate-pulse rounded-3xl" />}>
      <EnquiryFormInner {...props} />
    </Suspense>
  );
}

export function WhatsAppButton({
  message,
  className = "btn-primary",
  label = "WhatsApp Enquiry",
}: {
  message: string;
  className?: string;
  label?: string;
}) {
  const href = whatsappLink(message);
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        {label}
      </a>
    );
  }
  return (
    <a href="/contact?channel=whatsapp" className={className}>
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}