import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/** Clean executive-style analytics dashboard on laptop — Unsplash (swap for a local asset in `/public` if preferred). */
const ABOUT_DASHBOARD_IMAGE =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1800&q=85";

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-slate-900/50">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 id="about-heading" className="font-heading text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
            About AxiaEAM
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            AxiaEAM gives organizations stronger control over their fixed assets by bringing all asset data into one clear,
            reliable system. Teams across finance, operations, and maintenance can see the same information, reducing errors
            and eliminating blind spots. With accurate, up-to-date records, decisions become faster and more confident,
            whether you&apos;re planning budgets, scheduling maintenance, or evaluating asset performance.
          </p>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            The platform helps improve day-to-day efficiency by simplifying how assets are tracked, maintained, and audited.
            Workflows are easy to follow, audits become straightforward, and maintenance teams can shift from reacting to
            problems to preventing them. This leads to better asset utilization — equipment stays in service longer,
            downtime drops, and resources are used where they deliver the most value.
          </p>
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Built for growing enterprises, AxiaEAM supports multi-site operations, secure data handling, and dependable
            cloud deployment. As your organization expands, the system scales with you, ensuring every asset continues to
            deliver optimum ROI. With clearer visibility, smoother operations, and smarter planning, AxiaEAM helps you get
            more value from every asset you own.
          </p>
        </motion.div>

        <motion.div
          className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-100 to-slate-200 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] ring-1 ring-slate-900/[0.06] dark:border-slate-600/80 dark:from-slate-800 dark:to-slate-900 dark:ring-white/[0.08]"
          initial={reduceMotion ? false : { opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={ABOUT_DASHBOARD_IMAGE}
            alt="Corporate analytics dashboard with clear KPIs, charts, and metrics on a professional laptop display"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={false}
          />
        </motion.div>
      </div>
    </section>
  );
}
