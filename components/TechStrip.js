import { motion, useReducedMotion } from "framer-motion";

const items = [
  {
    id: "ai-reports",
    title: "AI-based Report Queries",
    description:
      "Generate complex asset reports instantly using natural language, reducing manual effort and improving decision speed.",
    icon: "ai",
  },
  {
    id: "iot",
    title: "IoT Integration",
    description:
      "Connect equipment, sensors, and devices to monitor asset health in real time and prevent unexpected failures.",
    icon: "iot",
  },
  {
    id: "cloud",
    title: "Cloud-native Architecture",
    description:
      "Scale effortlessly across sites and regions with secure, resilient cloud deployment designed for enterprise workloads.",
    icon: "cloud",
  },
  {
    id: "predictive",
    title: "Predictive Analytics",
    description:
      "Identify patterns, forecast maintenance needs, and optimize asset life cycles using data-driven insights.",
    icon: "chart",
  },
  {
    id: "tracking",
    title: "Barcode, RFID, BLE, RTLS",
    description:
      "Track assets with precision using modern identification and location technologies for faster audits and reduced losses.",
    icon: "rfid",
  },
];

function Icon({ name }) {
  const c = "h-7 w-7 text-brand-primary dark:text-brand-secondary";
  switch (name) {
    case "ai":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
          />
        </svg>
      );
    case "iot":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.012 23.25h.008v.008h-.008v-.008z"
          />
        </svg>
      );
    case "cloud":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15a4.5 4.5 0 004.5 4.5h7.5a4.5 4.5 0 004.5-4.5 4.502 4.502 0 00-4.5-4.5h-.75a3.75 3.75 0 01-6.75-2.25A3.75 3.75 0 006 10.5h-.75a4.5 4.5 0 00-4.5 4.5z"
          />
        </svg>
      );
    case "chart":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
          />
        </svg>
      );
    case "rfid":
      return (
        <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.5v4.5m0 6v4.5M6 3v18M9 3v18m3-15v12m3-9v6m3-3v0" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TechStrip() {
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="tech-heading" className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h2 id="tech-heading" className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            Leading-edge Technologies
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Built for modern enterprises — intelligent insights, connected assets, and elastic scale.
          </p>
        </header>

        {/* Responsive grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <ul className="mt-12 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((item, i) => (
            <motion.li
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900/50">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 dark:bg-brand-secondary/10"
                    aria-hidden
                  >
                    <Icon name={item.icon} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-base font-semibold leading-snug text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
