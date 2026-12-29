export function Logo() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M9 10H53V19C38 23 27 32 22 44H40V54H8V45C13 33 22 25 34 20H9Z" fill="currentColor" />
        <circle cx="52" cy="46" r="8" fill="#2f5bff" />
      </svg>
      <span style={{ fontFamily: "var(--font-serif)", fontWeight: 700, letterSpacing: "-0.02em" }}>ZarpaScholar</span>
    </span>
  );
}
