import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* Shared input styles — matches existing AxiaEAM form fields */
const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/30 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100";

/* Primary CTA — aligned with CTABanner “Get Started” (accent, bold type) */
const ctaButtonClass =
  "w-full rounded-xl bg-brand-accent px-8 py-3.5 font-heading font-semibold text-slate-900 shadow-lg transition hover:bg-[#ffb84d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-not-allowed disabled:opacity-70 dark:focus-visible:outline-brand-secondary";

/** When true (set in Netlify env), demo requests POST as urlencoded to `/` for Netlify Forms. Otherwise uses `/api/contact`. */
const useNetlifyForms =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_USE_NETLIFY_FORMS === "true";

export default function ContactForm() {
  const reduceMotion = useReducedMotion();

  const [demoStatus, setDemoStatus] = useState("idle");
  const [demoError, setDemoError] = useState("");
  const [partnerStatus, setPartnerStatus] = useState("idle");
  const [partnerError, setPartnerError] = useState("");

  async function handleDemoSubmit(e) {
    e.preventDefault();
    setDemoError("");
    setDemoStatus("loading");

    const form = e.currentTarget;

    try {
      if (useNetlifyForms) {
        const body = new URLSearchParams(new FormData(form)).toString();
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });
        if (!res.ok) throw new Error("Something went wrong.");
      } else {
        const data = {
          name: form.name.value,
          email: form.email.value,
          company: form.company.value,
          message: form.message.value,
        };
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Something went wrong.");
      }
      setDemoStatus("success");
      form.reset();
    } catch (err) {
      setDemoStatus("idle");
      setDemoError(err.message || "Please try again.");
    }
  }

  async function handlePartnerSubmit(e) {
    e.preventDefault();
    setPartnerError("");
    setPartnerStatus("loading");

    const form = e.currentTarget;
    const data = {
      name: form.partnerName.value,
      email: form.partnerEmail.value,
      company: form.partnerCompany.value,
      countryRegion: form.partnerCountry.value,
      partnershipType: form.partnerType.value,
      message: form.partnerMessage.value,
    };

    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setPartnerStatus("success");
      form.reset();
    } catch (err) {
      setPartnerStatus("idle");
      setPartnerError(err.message || "Please try again.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-main-heading"
      className="scroll-mt-20 bg-slate-50 py-20 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section intro — single conversion area with two paths */}
        <header className="mx-auto max-w-3xl text-center">
          <h2
            id="contact-main-heading"
            className="font-heading text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
          >
            Connect With AxiaEAM
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Whether you&apos;re exploring the platform or looking to join our global partner network, we&apos;re here to
            support you.
          </p>
        </header>

        {/* Two panels: equal width on large screens, stacked on small screens */}
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Panel 1 — Request a demo */}
          <div
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 sm:p-8"
            role="region"
            aria-labelledby="demo-panel-title"
          >
            <h3
              id="demo-panel-title"
              className="font-heading text-xl font-bold text-slate-900 dark:text-white md:text-2xl"
            >
              Request a Demo
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Share your details and our team will follow up shortly.
            </p>

            <form
              name="demo-request"
              method="POST"
              action="/"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleDemoSubmit}
              className="mt-8 space-y-5"
              noValidate={!useNetlifyForms}
            >
              <input type="hidden" name="form-name" value="demo-request" />
              <p className="hidden" aria-hidden="true">
                <label>
                  Don&apos;t fill this out:{" "}
                  <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              <div>
                <label htmlFor="demo-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="demo-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="demo-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="demo-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="demo-company" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Company
                </label>
                <input
                  id="demo-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="demo-message" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="demo-message"
                  name="message"
                  rows={4}
                  required
                  className={inputClass}
                />
              </div>

              {demoError ? (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {demoError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={demoStatus === "loading" || demoStatus === "success"}
                className={ctaButtonClass}
              >
                {demoStatus === "loading"
                  ? "Submitting…"
                  : demoStatus === "success"
                    ? "Request sent"
                    : "Submit Request"}
              </button>
            </form>

            <AnimatePresence>
              {demoStatus === "success" ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 rounded-xl border border-brand-secondary/40 bg-brand-secondary/10 px-4 py-3 text-center text-sm font-medium text-brand-primary dark:text-brand-secondary"
                >
                  Thank you — we received your message and will be in touch soon.
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Panel 2 — Partner registration */}
          <div
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 sm:p-8"
            role="region"
            aria-labelledby="partner-panel-title"
          >
            <h3
              id="partner-panel-title"
              className="font-heading text-xl font-bold text-slate-900 dark:text-white md:text-2xl"
            >
              Become an AxiaEAM Partner
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Join our global channel ecosystem and bring enterprise-grade asset management to your market.
            </p>

            <form onSubmit={handlePartnerSubmit} className="mt-8 space-y-5" noValidate>
              <div>
                <label htmlFor="partner-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="partner-name"
                  name="partnerName"
                  type="text"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="partner-email" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="partner-email"
                  name="partnerEmail"
                  type="email"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="partner-company" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Company <span className="text-red-600">*</span>
                </label>
                <input
                  id="partner-company"
                  name="partnerCompany"
                  type="text"
                  autoComplete="organization"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="partner-country" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Country / Region <span className="text-red-600">*</span>
                </label>
                <input
                  id="partner-country"
                  name="partnerCountry"
                  type="text"
                  autoComplete="country-name"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="partner-type" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Partnership Type <span className="text-red-600">*</span>
                </label>
                <select
                  id="partner-type"
                  name="partnerType"
                  required
                  defaultValue=""
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select partnership type
                  </option>
                  <option value="Reseller">Reseller</option>
                  <option value="Implementation">Implementation</option>
                  <option value="Consulting">Consulting</option>
                </select>
              </div>
              <div>
                <label htmlFor="partner-message" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="partner-message"
                  name="partnerMessage"
                  rows={4}
                  required
                  className={inputClass}
                />
              </div>

              {partnerError ? (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                  {partnerError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={partnerStatus === "loading" || partnerStatus === "success"}
                className={ctaButtonClass}
              >
                {partnerStatus === "loading"
                  ? "Registering…"
                  : partnerStatus === "success"
                    ? "Registration sent"
                    : "Register as a Partner"}
              </button>
            </form>

            <AnimatePresence>
              {partnerStatus === "success" ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 rounded-xl border border-brand-secondary/40 bg-brand-secondary/10 px-4 py-3 text-center text-sm font-medium text-brand-primary dark:text-brand-secondary"
                >
                  Thank you — we received your partner registration and will respond shortly.
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
