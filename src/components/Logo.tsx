/** The Amezruy mark: a horseshoe arch (the doorway of Tlemcen, Algiers and the Casbah) standing on a timeline,
 *  with one moment inside it. Colours come from the palette tokens, so it turns over on dark grounds. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg className={`logo-mark ${className}`} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect className="logo-mark__tile" width="32" height="32" rx="8" />
      <path className="logo-mark__line" d="M10.9 24.5V19.6A8 8 0 1 1 21.1 19.6V24.5M5.5 24.5H26.5" />
      <circle className="logo-mark__dot" cx="16" cy="20.6" r="2.4" />
    </svg>
  );
}

/** The mark and the wordmark, as the nav and the footer show them. */
export function Logo() {
  return (
    <a className="nav__logo" href="/">
      <LogoMark />
      <span className="logo-word">Amezruy</span>
    </a>
  );
}
