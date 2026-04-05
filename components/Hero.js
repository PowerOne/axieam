import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/** Heavy engineering / industrial machinery — Unsplash (replace with your own asset in `/public` if preferred). */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2400&auto=format&fit=crop";

/** Place `axiaeamlogo.jpg` in `public/image/` */
const LOGO_SRC = "/image/axiaeamlogo.jpg";

function scrollToId(id) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <header className="relative min-h-[min(100svh,900px)] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#004AAD]/88 via-[#003d8f]/82 to-slate-900/75 dark:from-[#0a1628]/92 dark:via-[#0d2847]/88 dark:to-slate-950/90"
          aria-hidden
        />
        {!reduceMotion ? (
          <div
            className="absolute inset-0 animate-gradient-slow bg-[length:200%_200%] bg-gradient-to-tr from-brand-secondary/20 via-transparent to-brand-accent/15 mix-blend-soft-light dark:from-brand-secondary/10 dark:to-brand-accent/10"
            aria-hidden
          />
        ) : null}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,191,166,0.2)_0%,_transparent_55%)]"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-24 pt-28 text-center sm:px-6 lg:px-8 lg:pb-32 lg:pt-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-[min(320px,88vw)]"
        >
          <Image
            src={LOGO_SRC}
            alt="AxiaEAM"
            width={320}
            height={100}
            priority
            className="mx-auto h-auto w-full max-h-[100px] object-contain object-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:max-h-[120px]"
            sizes="(max-width: 640px) 88vw, 320px"
          />
        </motion.div>

        <motion.h1
          className="mt-8 max-w-3xl font-heading text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)] sm:text-4xl md:text-5xl"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.5 }}
        >
          Intelligent Fixed Asset Management for the Enterprise
        </motion.h1>

        <motion.p
          className="mt-4 max-w-2xl font-heading text-lg font-semibold text-brand-accent drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-xl md:text-2xl"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.5 }}
        >
          Visibility of Enterprise Assets Anywhere Anytime
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
        >
          <button
            type="button"
            onClick={() => scrollToId("contact")}
            className="rounded-xl bg-brand-secondary px-8 py-3.5 font-heading font-semibold text-slate-900 shadow-lg transition hover:bg-[#00d4b8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request a Demo
          </button>
          <button
            type="button"
            onClick={() => scrollToId("features")}
            className="rounded-xl border-2 border-white/40 bg-white/10 px-8 py-3.5 font-heading font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Explore Features
          </button>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent dark:from-slate-950 dark:to-transparent"
        aria-hidden
      />
    </header>
  );
}
