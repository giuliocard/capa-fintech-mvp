'use client';

import Link from 'next/link';
import {
  Zap,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  PieChart,
  Upload,
  SlidersHorizontal,
  Sprout,
  ChevronRight,
} from 'lucide-react';

/* ---------- Simulator placeholder (will be replaced by organism) ---------- */
// import { Simulator } from '@/app/components/organisms';
function SimulatorPlaceholder() {
  return (
    <div className="surface-card p-6 w-full max-w-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-display font-semibold text-text-primary">
          Simulatore Rendimento
        </h3>
        <span className="text-xs text-accent font-mono">LIVE</span>
      </div>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-text-secondary mb-1 block">
            Deposito cauzionale
          </label>
          <div className="bg-bg-darker rounded-lg px-4 py-3 text-2xl font-display font-bold text-text-primary">
            &euro; 3.000
          </div>
        </div>
        <div>
          <label className="text-xs text-text-secondary mb-1 block">
            Durata contratto
          </label>
          <div className="bg-bg-darker rounded-lg px-4 py-3 text-lg font-display font-semibold text-text-primary">
            4 anni
          </div>
        </div>
        <div className="border-t border-white/10 pt-4">
          <div className="flex justify-between text-sm text-text-secondary mb-1">
            <span>Rendimento stimato</span>
            <span className="text-accent font-mono font-semibold">+4,2%</span>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-xs text-text-secondary">Valore finale</span>
            <span className="text-xl font-display font-bold gradient-text">
              &euro; 3.528
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Features data ---------- */
const features = [
  {
    icon: ShieldCheck,
    title: 'Massima Sicurezza',
    description:
      'Depositi protetti da garanzie bancarie e assicurative. Conformi alla normativa italiana vigente.',
    borderColor: 'border-t-primary',
    iconColor: 'text-primary',
  },
  {
    icon: TrendingUp,
    title: 'Rendimento Attivo',
    description:
      'Il tuo deposito non resta fermo: genera rendimenti attraverso strumenti finanziari selezionati.',
    borderColor: 'border-t-accent',
    iconColor: 'text-accent',
  },
  {
    icon: PieChart,
    title: 'Dashboard Trasparente',
    description:
      'Monitora in tempo reale lo stato del tuo deposito, i rendimenti e la documentazione contrattuale.',
    borderColor: 'border-t-white',
    iconColor: 'text-white',
  },
] as const;

/* ---------- Steps data ---------- */
const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Registrati e carica il contratto',
    description:
      'Crea il tuo account in pochi minuti e carica il contratto di locazione per iniziare.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Scegli il profilo di investimento',
    description:
      'Seleziona il livello di rischio e rendimento pi\u00f9 adatto alle tue esigenze.',
  },
  {
    number: '03',
    icon: Sprout,
    title: 'Guarda crescere il tuo deposito',
    description:
      'Monitora i rendimenti dal tuo pannello personale e ritira il deposito a fine contratto.',
  },
] as const;

/* ========================================================================== */
/*  Landing Page                                                              */
/* ========================================================================== */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-darker text-text-primary">
      {/* ------------------------------------------------------------------ */}
      {/*  NAVBAR                                                            */}
      {/* ------------------------------------------------------------------ */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-bg-darker/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-display font-extrabold text-sm text-white">
                C
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-text-primary">
                CAPA
              </span>
            </Link>

            {/* Center links (hidden on mobile) */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#funzionalita"
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                Funzionalit&agrave;
              </a>
              <a
                href="#simulatore"
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                Simulatore
              </a>
              <a
                href="#sicurezza"
                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                Sicurezza
              </a>
            </div>

            {/* CTA */}
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-all"
            >
              Accedi
            </Link>
          </div>
        </div>
      </nav>

      {/* ------------------------------------------------------------------ */}
      {/*  HERO                                                              */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="simulatore"
        className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-36"
      >
        {/* Background blur orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[160px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[140px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left column */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Zap className="w-4 h-4" />
                <span>Il Futuro dei Depositi Cauzionali</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold leading-tight tracking-tight">
                Non lasciare il tuo deposito{' '}
                <span className="gradient-text">dormiente.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg text-text-secondary max-w-lg leading-relaxed">
                CAPA trasforma i depositi cauzionali in strumenti di investimento
                sicuri e trasparenti. Gestisci, monitora e fai fruttare il tuo
                deposito con la nostra piattaforma fintech.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-neon transition-all duration-300"
                >
                  Inizia Ora
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#funzionalita"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-text-primary border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all duration-300"
                >
                  Scopri di Pi&ugrave;
                </a>
              </div>
            </div>

            {/* Right column -- Simulator */}
            <div className="flex justify-center lg:justify-end">
              <SimulatorPlaceholder />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  FEATURES                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section id="funzionalita" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4">
              Perch&eacute; scegliere{' '}
              <span className="gradient-text">CAPA</span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Una piattaforma pensata per tutti gli attori del mercato
              immobiliare italiano.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={`surface-card p-8 border-t-2 ${feature.borderColor} hover:translate-y-[-4px] transition-transform duration-300`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 ${feature.iconColor}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  HOW IT WORKS                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section id="sicurezza" className="py-24 lg:py-32 bg-bg-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4">
              Come funziona
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Tre semplici passaggi per iniziare a far fruttare il tuo deposito
              cauzionale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative text-center group">
                  {/* Step number */}
                  <div className="text-6xl font-display font-extrabold text-white/5 mb-4 select-none">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 flex items-center justify-center mx-auto mb-6 group-hover:shadow-neon transition-shadow duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  <h3 className="text-lg font-display font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  CTA SECTION                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-6">
            Pronto a far fruttare il tuo deposito?
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto mb-10">
            Unisciti a centinaia di utenti che hanno gi&agrave; scelto CAPA per
            gestire i propri depositi cauzionali in modo intelligente.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-lg font-bold text-white bg-gradient-to-r from-primary to-accent hover:shadow-neon transition-all duration-300"
          >
            Inizia Ora
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  FOOTER                                                            */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-display font-extrabold text-xs text-white">
                C
              </div>
              <span className="font-display font-bold text-base tracking-tight">
                CAPA
              </span>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm text-text-secondary">
              <Link
                href="/privacy"
                className="hover:text-text-primary transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/termini"
                className="hover:text-text-primary transition-colors"
              >
                Termini
              </Link>
              <Link
                href="/contatti"
                className="hover:text-text-primary transition-colors"
              >
                Contatti
              </Link>
            </div>

            {/* Copyright */}
            <p className="text-xs text-text-secondary">
              &copy; 2026 CAPA. Tutti i diritti riservati.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
