import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-bg-darker px-4 py-12">
      {/* Background gradient orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[140px]"
      />

      {/* Logo */}
      <Link
        href="/"
        className="relative z-10 flex items-center gap-2 mb-8 group"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-display font-extrabold text-lg text-white">
          C
        </div>
        <span className="font-display font-bold text-2xl tracking-tight text-text-primary">
          CAPA
        </span>
      </Link>

      {/* Card container */}
      <div className="relative z-10 w-full max-w-md">
        <div className="surface-card p-8 sm:p-10">{children}</div>
      </div>

      {/* Footer text */}
      <p className="relative z-10 mt-8 text-xs text-text-secondary text-center">
        &copy; 2026 CAPA. Tutti i diritti riservati.
      </p>
    </div>
  );
}
