export default function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M1 6h16" />
      <path d="M12 1l5 5-5 5" />
    </svg>
  );
}
