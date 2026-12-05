import { whatsappUrl } from "../../content";

export function WhatsAppOrder({ className }: { className: string }) {
  return whatsappUrl ? (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
      <span className="inline-flex items-center justify-center gap-2">
        <svg aria-hidden="true" className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .08 5.37.08 11.98c0 2.11.55 4.17 1.59 5.99L0 24l6.17-1.62a11.96 11.96 0 0 0 5.88 1.5h.01c6.6 0 11.98-5.37 11.98-11.98 0-3.2-1.25-6.2-3.52-8.42ZM12.06 21.86h-.01a9.94 9.94 0 0 1-5.06-1.38l-.36-.22-3.66.96.98-3.57-.24-.37a9.94 9.94 0 0 1-1.53-5.3c0-5.5 4.48-9.97 9.99-9.97a9.9 9.9 0 0 1 7.05 2.92 9.9 9.9 0 0 1 2.92 7.05c0 5.5-4.48 9.98-9.98 9.98Zm5.47-7.48c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15s-.77.97-.95 1.17c-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.39-1.47a8.95 8.95 0 0 1-1.65-2.05c-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.24-.59-.49-.51-.68-.52h-.57c-.2 0-.53.07-.8.37-.28.3-1.05 1.03-1.05 2.52s1.08 2.92 1.23 3.12c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
        </svg>
        <span>Pedir por WhatsApp</span>
      </span>
    </a>
  ) : (
    <span className={`${className} opacity-60`} aria-disabled="true">WhatsApp próximamente</span>
  );
}
