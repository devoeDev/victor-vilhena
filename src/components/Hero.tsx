import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const isArch = SITE_CONFIG.images.heroFrameStyle === 'arch';

  return (
    <section
      id="inicio"
      className="bg-paper-texture relative pt-10 pb-16 sm:pt-16 sm:pb-24 overflow-hidden"
    >
      {/* Ornamento botânico geométrico minimalista em traço fino */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        fill="none"
        className="pointer-events-none absolute -top-12 -right-24 w-[460px] h-[460px] text-forest/[0.06] z-0"
      >
        <circle cx="210" cy="210" r="188" stroke="currentColor" strokeWidth="0.9" />
        <circle
          cx="210"
          cy="210"
          r="138"
          stroke="currentColor"
          strokeWidth="0.7"
          strokeDasharray="4 6"
        />
        <path
          d="M210 28C236 108 236 312 210 392M28 210C108 184 312 184 392 210"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <path
          d="M84 84C144 148 276 272 336 336M336 84C276 148 144 272 84 336"
          stroke="currentColor"
          strokeWidth="0.6"
        />
      </svg>

      {/* Sutil atmosfera verde suave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[420px] h-[420px] rounded-full bg-botanical/[0.045] blur-3xl -translate-y-1/3 translate-x-1/4 z-0"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Esquerda: Conteúdo Editorial */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-eyebrow text-forest font-semibold mb-6">
              <span className="w-6 h-[1px] bg-botanical" />
              Medicina Baseada em Evidências • Endocanabinologia
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium text-ink leading-[1.08] tracking-tight mb-6">
              Cuidado clínico integral, rigor científico e{' '}
              <span className="italic text-forest">acompanhamento contínuo.</span>
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl mb-8">
              <strong className="text-ink font-medium">{SITE_CONFIG.brandName}</strong> é Médico de
              Família e Comunidade (AMB), Professor Efetivo da Universidade Federal de Sergipe (UFS)
              e Autor e Editor do livro{' '}
              <em className="text-ink">Cannabis Medicinal: Guia de Prescrição</em> (Editora Manole).
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-forest hover:bg-forest-dark text-organic text-sm font-medium px-7 py-3.5 rounded-full transition-colors shadow-sm"
              >
                Agendar Consulta via WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#trajetoria"
                className="inline-flex items-center justify-center gap-2 border border-forest/25 hover:border-forest text-ink hover:text-forest text-sm font-medium px-6 py-3.5 rounded-full transition-colors bg-white/60"
              >
                Conhecer Trajetória
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-botanical" />
                {SITE_CONFIG.crm} • {SITE_CONFIG.rqe}
              </span>
              <span className="hidden sm:inline text-forest/25">|</span>
              <span>{SITE_CONFIG.contact.modalities}</span>
            </div>
          </motion.div>

          {/* Direita: Retrato Editorial + Legenda Autoral (sem selo flutuante) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="w-full max-w-[390px]">
              <div className="relative">
                {/* Borda hairline deslocada */}
                <div
                  aria-hidden="true"
                  className={`absolute -inset-3 border border-forest/15 pointer-events-none translate-x-2 translate-y-2 ${
                    isArch ? 'rounded-t-[195px] rounded-b-2xl' : 'rounded-full'
                  }`}
                />

                {/* Container da foto */}
                <div
                  className={`relative w-full overflow-hidden bg-mintsoft border border-forest/10 shadow-sm ${
                    isArch
                      ? 'aspect-[4/5] rounded-t-[195px] rounded-b-2xl'
                      : 'aspect-square rounded-full'
                  }`}
                >
                  {!imgError ? (
                    <img
                      src={SITE_CONFIG.images.heroPortrait}
                      alt={`Retrato institucional de ${SITE_CONFIG.fullName}`}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-mintsoft to-organic">
                      <span className="font-serif text-4xl text-forest/40 mb-2">VV</span>
                      <p className="text-xs uppercase tracking-eyebrow text-ink-muted">
                        Adicione a foto em
                      </p>
                      <code className="text-xs text-forest mt-1">
                        public/images/dr-victor-hero.jpg
                      </code>
                    </div>
                  )}
                </div>
              </div>

              {/* Legenda editorial alinhada com linha 1px */}
              <div className="mt-7 pt-4 border-t border-forest/15 flex items-baseline justify-between gap-4">
                <div>
                  <p className="font-serif text-xl text-ink font-medium leading-tight">
                    {SITE_CONFIG.fullName}
                  </p>
                  <p className="text-[11px] uppercase tracking-eyebrow text-ink-muted mt-1">
                    Prof. Efetivo • UFS (Campus Lagarto)
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-eyebrow text-botanical font-semibold whitespace-nowrap">
                  Docência & Clínica
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Bar / Faixa de Autoridade Institucional */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-16 sm:mt-20 pt-8 border-t border-forest/10"
        >
          <p className="text-[10px] uppercase tracking-eyebrow text-ink-muted/80 text-center mb-6">
            Instituições e Referências Acadêmicas
          </p>
          <div className="flex flex-wrap items-center justify-center gap-y-4">
            {SITE_CONFIG.institutions.map((inst, index) => (
              <div key={inst.name} className="flex items-center">
                {inst.logoSrc ? (
                  <img
                    src={inst.logoSrc}
                    alt={inst.name}
                    className="h-7 w-auto object-contain opacity-60 hover:opacity-95 grayscale transition-opacity px-5 sm:px-7"
                  />
                ) : (
                  <span className="font-serif text-lg sm:text-[1.2rem] text-ink/65 hover:text-forest transition-colors tracking-wide px-5 sm:px-7">
                    {inst.name}
                  </span>
                )}
                {index < SITE_CONFIG.institutions.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-3.5 w-[1px] bg-forest/15"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
