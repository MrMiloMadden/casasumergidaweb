import { whatsappUrl } from "../../content";

export function WhatsAppOrder({ className }: { className: string }) {
  return whatsappUrl ? (
    <a className={className} href={whatsappUrl} target="_blank" rel="noopener noreferrer">Pedir por WhatsApp</a>
  ) : (
    <span className={`${className} inline-block opacity-60`} aria-disabled="true">WhatsApp próximamente</span>
  );
}
