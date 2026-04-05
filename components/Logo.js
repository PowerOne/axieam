export default function Logo({ className = "", width = 200, height = 48 }) {
  return (
    <svg
      role="img"
      aria-label="AxiaEAM"
      className={className}
      width={width}
      height={height}
      viewBox="0 0 200 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>AxiaEAM</title>
      <rect width="200" height="48" rx="8" fill="currentColor" className="text-brand-primary dark:text-brand-secondary" />
      <text
        x="100"
        y="31"
        textAnchor="middle"
        fill="white"
        className="font-heading text-[18px] font-bold"
        style={{ fontFamily: "var(--font-roboto), sans-serif" }}
      >
        AxiaEAM
      </text>
    </svg>
  );
}
