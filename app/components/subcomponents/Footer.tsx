import { book } from "../../content";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[color:var(--line)] bg-[color:var(--surface)]/80 pb-10 pt-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center text-sm text-[color:var(--ink-soft)] md:flex-row md:px-10 md:text-left">
          <p className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--ink)]">{book.title}</p>
          <div className="flex items-center gap-2">
            <a
              className="social-button"
              href="https://www.instagram.com/watercolorsofmidnight?igsh=MWJ5M2k0MGFnc2Q2Zw=="
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                <path
                  fill="currentColor"
                  d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm6-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"
                />
              </svg>
            </a>
            <a
              className="social-button"
              href="https://www.tiktok.com/@larea.art?_r=1&_t=ZS-94Ipv27kD5g"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                <path
                  fill="currentColor"
                  d="M16.5 2c.4 2.2 2 3.9 4.1 4.3v3.3c-1.8.1-3.5-.5-4.9-1.6v6.1a6 6 0 1 1-5.4-5.9v3.4a2.6 2.6 0 1 0 2.4 2.6V2h3.8z"
                />
              </svg>
            </a>
          </div>
        </div>
      </footer>
  );
}
