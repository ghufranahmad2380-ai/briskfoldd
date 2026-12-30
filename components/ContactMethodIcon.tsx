export default function ContactMethodIcon({ kind }: { kind: "whatsapp" | "email" }) {
  return kind === "email" ? (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.4 11.5a8.4 8.4 0 0 1-12.5 7.3L3.5 20l1.2-4.3a8.4 8.4 0 1 1 15.7-4.2Z" />
      <path d="M8.4 8.5c.4-.5.8-.4 1.1.2l.8 1.5c.2.4.1.6-.2.9l-.5.5c.6 1.2 1.6 2.2 2.9 2.9l.5-.5c.3-.3.5-.4.9-.2l1.5.8c.6.3.7.7.2 1.1-.5.5-1.1.8-1.8.7-2.8-.3-6.2-3.7-6.5-6.5-.1-.7.2-1.3.7-1.8Z" />
    </svg>
  );
}
