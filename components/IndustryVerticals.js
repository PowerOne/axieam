import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Representative industry imagery — neutral, contextual (Unsplash).
 * Replace with local assets under /public if preferred.
 */
const TILES = [
  {
    id: "manufacturing",
    title: "Manufacturing",
    benefit: "Track high-value equipment and reduce unplanned downtime.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=82",
    imageAlt: "Industrial manufacturing floor with machinery and engineering equipment",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    benefit: "Maintain critical assets with clear visibility and compliance-ready records.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=82",
    imageAlt: "Modern healthcare facility exterior with clean architectural lines",
  },
  {
    id: "education",
    title: "Education",
    benefit: "Manage campus-wide assets and optimize lifecycle costs.",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=82",
    imageAlt: "Academic setting with books and study materials representing higher education",
  },
  {
    id: "hospitality",
    title: "Hospitality",
    benefit: "Manage property, FF&E, and venue assets across hotels and guest-facing operations with full lifecycle visibility.",
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=82",
    imageAlt: "Classical domed civic building with columns and facade detail",
  },
  {
    id: "facilities",
    title: "Facilities & Real Estate",
    benefit: "Centralize building assets and streamline maintenance planning.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=82",
    imageAlt: "Modern commercial office towers and corporate real estate skyline",
  },
  {
    id: "government",
    title: "Government & Public Sector",
    benefit: "Improve accountability, transparency, and control over public assets.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=82",
    imageAlt: "Heavy civil infrastructure and public works equipment representing government and municipal asset operations",
  },
];

export default function IndustryVerticals() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="industry-verticals-heading"
      className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl lg:max-w-4xl">
          <h2
            id="industry-verticals-heading"
            className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl"
          >
            Trusted Across Key Industries
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Organizations in manufacturing, healthcare, education, hospitality, facilities, and government rely on AxiaEAM
            to control fixed assets, improve efficiency, and maximize ROI.
          </p>
        </div>

        <ul className="mt-10 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {TILES.map((tile, i) => (
            <motion.li
              key={tile.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-32px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:border-brand-primary/35 hover:shadow-[0_12px_40px_-12px_rgba(0,74,173,0.25)] dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-brand-secondary/40 dark:hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <Image
                    src={tile.image}
                    alt={tile.imageAlt}
                    fill
                    className="object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent opacity-80 dark:from-slate-950/60"
                    aria-hidden
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-slate-200/90 bg-white p-4 dark:border-slate-700/90 dark:bg-slate-900/90">
                  <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">{tile.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{tile.benefit}</p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
