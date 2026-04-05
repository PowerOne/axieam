import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Curated Unsplash imagery — replace with your own assets in /public when available.
 */
/** Unsplash URLs use ixlib + auto=format for reliable delivery via next/image. */
const IMAGES = {
  lifecycle:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  lifecycleSecondary:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  accounting:
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  accountingSecondary:
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  /** Industrial maintenance — distinct from lifecycle; standard Unsplash + ixlib for next/image */
  maintenance:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
  /** Local asset: place file at `public/images/electrician-checks-tablet-digital-system-control-work-switchboard.jpg` */
  maintenanceSecondary: "/images/electrician-checks-tablet-digital-system-control-work-switchboard.jpg",
};

function DetailBlock({ id, title, children, imageSrc, imageAlt, imagePosition = "right", secondaryImage }) {
  const reduceMotion = useReducedMotion();

  const imageCol = (
    <motion.div
      className="relative aspect-[4/3] min-h-[220px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg dark:border-slate-700 dark:bg-slate-800"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </motion.div>
  );

  const textCol = (
    <motion.div
      className="space-y-6 text-slate-600 dark:text-slate-300"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: 0.05 }}
    >
      {children}
    </motion.div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 border-b border-slate-200 py-16 last:border-b-0 dark:border-slate-800 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id={`${id}-heading`} className="font-heading text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
          {title}
        </h2>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {imagePosition === "left" ? (
            <>
              {imageCol}
              {textCol}
            </>
          ) : (
            <>
              {textCol}
              {imageCol}
            </>
          )}
        </div>

        {secondaryImage ? (
          <motion.div
            className="relative mt-10 aspect-[21/9] min-h-[180px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <Image
              src={secondaryImage.src}
              alt={secondaryImage.alt}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}

export default function ModuleDetailSections() {
  return (
    <div className="bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-10 text-center sm:px-6 lg:px-8">
        <p className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-secondary">
          Deep dive
        </p>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          Explore how each AxiaEAM module supports day-to-day operations across your enterprise.
        </p>
      </div>

      <DetailBlock
        id="module-lifecycle"
        title="Asset Lifecycle Management"
        imageSrc={IMAGES.lifecycle}
        imageAlt="Engineer reviewing industrial machinery and fixed assets on a factory floor"
        imagePosition="right"
        secondaryImage={{
          src: IMAGES.lifecycleSecondary,
          alt: "Heavy equipment and enterprise fleet assets staged for operations",
        }}
      >
        <p className="text-base leading-relaxed">
          From capital request to retirement, AxiaEAM gives you a single record for every fixed asset — linked to locations,
          custodians, warranties, and compliance documents. Whether you operate plants, fleets, or distributed facilities,
          teams see the same truth in real time.
        </p>
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">End-to-end visibility</h3>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed">
            <li>Structured workflows for requisition, capitalization, transfers, and retirement with audit trails.</li>
            <li>Hierarchy and roll-up views across sites, cost centers, and asset classes for portfolio reporting.</li>
            <li>Condition scores and utilization signals to prioritize replacements and reduce unplanned downtime.</li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">Real-time health &amp; risk</h3>
          <p className="mt-2 text-sm leading-relaxed">
            Integrate inspections, IoT telemetry, and work history so engineering and finance share one operational picture.
            Alerts highlight anomalies — temperature spikes, vibration trends, or overdue calibrations — before they become
            costly failures.
          </p>
        </div>
      </DetailBlock>

      <DetailBlock
        id="module-accounting"
        title="Accounting Module"
        imageSrc={IMAGES.accounting}
        imageAlt="Finance professionals analyzing budgets and procurement data in an enterprise office"
        imagePosition="left"
        secondaryImage={{
          src: IMAGES.accountingSecondary,
          alt: "Business team reviewing financial reports and asset ledgers",
        }}
      >
        <p className="text-base leading-relaxed">
          Tie every asset to the books with confidence. Budget envelopes, commitment tracking, and capitalization rules align
          operations with finance — so procurement, projects, and period close stay synchronized without spreadsheet
          gymnastics.
        </p>
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">Budgeting &amp; procurement</h3>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed">
            <li>Multi-year budgets with encumbrances against POs and project milestones.</li>
            <li>Approval matrices that reflect delegation of authority and segregation of duties.</li>
            <li>Forecast views that combine planned capex with maintenance-driven spend signals.</li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">Depreciation &amp; disposal</h3>
          <p className="mt-2 text-sm leading-relaxed">
            Support multiple books (e.g., local GAAP, tax, group), automated depreciation runs, and impairment testing
            workflows. On disposal, capture proceeds, gain/loss, and full traceability from asset master to GL — ideal for
            auditors and controllers who need defensible numbers.
          </p>
        </div>
      </DetailBlock>

      <DetailBlock
        id="module-maintenance"
        title="Maintenance Management Module"
        imageSrc={IMAGES.maintenance}
        imageAlt="Maintenance and warehouse team coordinating work in an industrial facility"
        imagePosition="right"
        secondaryImage={{
          src: IMAGES.maintenanceSecondary,
          alt: "Electrician reviewing a digital system on a tablet at an industrial switchboard and control panel",
        }}
      >
        <p className="text-base leading-relaxed">
          Keep assets reliable with preventive schedules, fast corrective response, and tight coupling between work orders,
          parts, and asset history. Supervisors plan crews and contractors with clear priorities; technicians get the context
          they need at the machine.
        </p>
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">Preventive &amp; reactive work</h3>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed">
            <li>Calendar- and meter-based PMs with route optimization for shutdown windows.</li>
            <li>Failure codes, root-cause capture, and MTBF/MTTR analytics for continuous improvement.</li>
            <li>Contractor management with scoped jobs, safety permits, and SLA tracking.</li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">Spares, inventory &amp; mobile field ops</h3>
          <p className="mt-2 text-sm leading-relaxed">
            Storerooms stay accurate with min/max policies, reservations against work orders, and barcode/RFID-friendly
            transactions. The mobile experience supports offline-tolerant checklists, photo attachments, and digital signatures
            — so your maintenance team stays productive on the shop floor or in the field.
          </p>
        </div>
      </DetailBlock>
    </div>
  );
}
