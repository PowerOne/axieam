import { motion, useReducedMotion } from "framer-motion";

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function CTABanner() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="cta-heading" className="bg-gradient-to-r from-brand-primary to-[#003d8f] py-16 dark:from-slate-900 dark:to-slate-800">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 id="cta-heading" className="font-heading text-3xl font-bold text-white md:text-4xl">
            Transform Your Asset Management Today
          </h2>
          <p className="mt-3 text-lg text-white/90">
            See how AxiaEAM can align finance, operations, and maintenance on one platform.
          </p>
          <button
            type="button"
            onClick={scrollToContact}
            className="mt-8 rounded-xl bg-brand-accent px-10 py-3.5 font-heading font-semibold text-slate-900 shadow-lg transition hover:bg-[#ffb84d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get Started
          </button>
        </motion.div>
      </div>
    </section>
  );
}
