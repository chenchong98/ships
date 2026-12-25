"use client";

export function ScrollToTop() {
  return (
    <button
      className="maritime-scroll-top"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="6 15 12 9 18 15" />
      </svg>
    </button>
  );
}
