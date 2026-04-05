import Head from "next/head";

import Hero from "@/components/Hero";
import ModulesSection from "@/components/ModulesSection";
import ModuleDetailSections from "@/components/ModuleDetailSections";
import TechStrip from "@/components/TechStrip";
import AboutSection from "@/components/AboutSection";
import IndustryVerticals from "@/components/IndustryVerticals";
import CTABanner from "@/components/CTABanner";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://axiaeam.example.com";
const TITLE = "AxiaEAM — Enterprise Fixed Asset Management Solution";
const DESCRIPTION =
  "AxiaEAM is an enterprise fixed asset management solution — visibility of assets anywhere, anytime. Unify lifecycle, accounting, and maintenance on one cloud-native platform.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AxiaEAM",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: DESCRIPTION,
  url: SITE_URL,
  publisher: {
    "@type": "Organization",
    name: "AxiaEAM",
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/OnlineOnly",
    url: `${SITE_URL}#contact`,
  },
};

export default function Home() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={SITE_URL} />
        <meta name="theme-color" content="#004AAD" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content="AxiaEAM" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <a
        href="#main-content"
        className="absolute left-[-10000px] top-4 z-[100] overflow-hidden rounded-lg bg-brand-primary px-4 py-2 font-medium text-white focus:left-4 focus:overflow-visible focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-brand-secondary"
      >
        Skip to main content
      </a>

      <main id="main-content">
        <Hero />
        <ModulesSection />
        <ModuleDetailSections />
        <TechStrip />
        <AboutSection />
        <IndustryVerticals />
        <CTABanner />
        <ContactForm />
        <Footer />
      </main>
    </>
  );
}
