import { motion, useReducedMotion } from "framer-motion";

const modules = [
  {
    title: "Asset Lifecycle Management",
    sectionId: "module-lifecycle",
    icon: "lifecycle",
    bullets: ["Procurement to disposal tracking", "Real-time asset health monitoring"],
  },
  {
    title: "Accounting Module",
    sectionId: "module-accounting",
    icon: "accounting",
    bullets: ["Budgeting & Procurement Management", "Depreciation & Disposal Management"],
  },
  {
    title: "Maintenance Management Module",
    sectionId: "module-maintenance",
    icon: "maintenance",
    bullets: [
      "Preventive & Reactive Maintenance",
      "Inventory & Spare Parts Management",
      "Mobile App for Field Operations",
    ],
  },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ModuleIcon({ name }) {
  const common = "h-10 w-10 text-brand-primary dark:text-brand-secondary";
  switch (name) {
    case "lifecycle":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      );
    case "accounting":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    default:
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
  }
}

export default function ModulesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="features" aria-labelledby="features-heading" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="features-heading" className="font-heading text-center text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
          Modules Overview
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 dark:text-slate-300">
          Core capabilities that cover the full fixed asset footprint — from acquisition to retirement.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {modules.map((mod, i) => (
            <motion.article
              key={mod.title}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-secondary/40 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-primary/10 dark:bg-brand-secondary/10">
                <ModuleIcon name={mod.icon} />
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-slate-900 dark:text-white">{mod.title}</h3>
              <ul className="mt-3 flex-1 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {mod.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => scrollToSection(mod.sectionId)}
                className="mt-6 inline-flex items-center justify-center rounded-lg border border-brand-primary px-4 py-2 text-sm font-semibold text-brand-primary transition group-hover:bg-brand-primary group-hover:text-white dark:border-brand-secondary dark:text-brand-secondary dark:group-hover:bg-brand-secondary dark:group-hover:text-slate-900"
              >
                Learn More
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
