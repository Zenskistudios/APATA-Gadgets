/** Decorative hero artwork (not a product listing). Replace with a photo when available. */
export function HeroArt() {
  return (
    <div className="relative flex h-[88%] items-end gap-3 sm:gap-5" aria-hidden>
      <svg viewBox="0 0 200 400" className="h-[86%] w-auto -rotate-6 self-end drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]">
        <rect x="14" y="6" width="172" height="388" rx="30" fill="#cfc9c0" />
        <rect x="30" y="22" width="76" height="76" rx="20" fill="#111" fillOpacity="0.12" stroke="#111" strokeOpacity="0.2" />
        <circle cx="53" cy="45" r="13" fill="#111" />
        <circle cx="83" cy="45" r="13" fill="#111" />
        <circle cx="68" cy="75" r="13" fill="#111" />
      </svg>
      <svg viewBox="0 0 200 400" className="h-full w-auto rotate-3 drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]">
        <rect x="14" y="6" width="172" height="388" rx="30" fill="#2b2b2b" />
        <rect x="22" y="14" width="156" height="372" rx="24" fill="#111111" />
        <circle cx="140" cy="330" r="62" fill="#e3182b" opacity="0.9" />
        <rect x="62" y="22" width="76" height="16" rx="8" fill="#000" />
      </svg>
    </div>
  );
}
