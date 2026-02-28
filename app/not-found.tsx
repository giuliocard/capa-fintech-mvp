import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-darker flex flex-col items-center justify-center px-4 text-center">
      {/* Large 404 */}
      <h1 className="text-8xl sm:text-9xl font-display font-extrabold gradient-text select-none mb-4">
        404
      </h1>

      {/* Title */}
      <h2 className="text-2xl sm:text-3xl font-display font-bold text-text-primary mb-3">
        Pagina non trovata
      </h2>

      {/* Description */}
      <p className="text-text-secondary max-w-md mb-8">
        La pagina che stai cercando non esiste o &egrave; stata spostata.
        Controlla l&apos;indirizzo o torna alla pagina principale.
      </p>

      {/* CTA */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-neon transition-all duration-300"
      >
        Torna alla Home
      </Link>
    </div>
  );
}
