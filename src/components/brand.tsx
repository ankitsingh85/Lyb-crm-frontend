export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "brand brand--compact" : "brand"}>
      <svg className="brand-mark" width="36" height="29" viewBox="0 0 36 29" fill="none" aria-hidden="true">
        <path d="M3.8 22.9 13.9 5.7" stroke="#40b5a3" strokeWidth="8" strokeLinecap="round" />
        <path d="M20.1 22.9 30.3 5.7" stroke="#0c776b" strokeWidth="8" strokeLinecap="round" />
        <path d="M4.8 21.9 14.9 4.7" stroke="#8cddcf" strokeOpacity=".47" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M21.1 21.9 31.3 4.7" stroke="#69c5b8" strokeOpacity=".38" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <span>LybCRM</span>
    </span>
  );
}

