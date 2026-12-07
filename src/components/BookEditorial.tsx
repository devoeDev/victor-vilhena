import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, ExternalLink, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const BOOK_SPECS = [
  { label: 'Publicação', value: 'Editora Manole' },
  { label: 'Edição Atual', value: '2ª Edição' },
  { label: 'Área Clínica', value: 'Endocanabinologia' },
];

export function BookEditorial() {
  const [bookImgError, setBookImgError] = useState(false);
  const [eventImgError, setEventImgError] = useState(false);

  return (
    <section
      id="livro"
      className="bg-dark-texture py-20 sm:py-28 bg-graphite text-organic relative overflow-hidden"
    >
      {/* Ornamento linear minimalista no fundo escuro */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 360"
        fill="none"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] text-white/[0.04] z-0"
      >
        <circle cx="180" cy="180" r="165" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="180" cy="180" r="115" stroke="currentColor" strokeWidth="0.7" />
        <path d="M180 15V345M15 180H345" stroke="currentColor" strokeWidth="0.6" />
      </svg>

      {/* Luz ambiente muito sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sage/[0.07] blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full bg-plum/[0.12] blur-3xl z-0"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Esquerda: Texto Editorial & Obra */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-eyebrow text-sage font-semibold mb-5">
              <BookOpen className="w-3.5 h-3.5" />
              Publicação Científica & Docência
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight mb-5">
              Cannabis Medicinal:{' '}
              <span className="italic text-sage">Guia de Prescrição</span>
            </h2>

            <p className="text-organic/80 text-base leading-relaxed mb-4">
              Editada e escrita por{' '}
              <strong className="text-white font-medium">Victor Vilhena Barroso</strong> ao lado de
              coeditores de referência, a obra consolida bases farmacológicas, critérios clínicos e
              protocolos práticos para médicos que buscam prescrever com rigor técnico e segurança.
            </p>

            <p className="text-organic/70 text-sm sm:text-base leading-relaxed mb-7">
              Além da docência universitária na UFS e no curso da Editora Manole, sua atuação
              educativa se conecta ao{' '}
              <strong className="text-white font-medium">Instituto Anandamida</strong>, fortalecendo
              a difusão científica qualificada no Brasil.
            </p>

            {/* Micro Ficha Técnica (3 colunas finas para respiro e escaneabilidade) */}
            <div className="grid grid-cols-3 border-y border-white/10 py-4 my-7">
              {BOOK_SPECS.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={idx > 0 ? 'border-l border-white/10 pl-4 sm:pl-5' : 'pr-3'}
                >
                  <p className="text-[10px] uppercase tracking-eyebrow text-organic/50">
                    {spec.label}
                  </p>
                  <p className="font-serif text-base sm:text-lg text-white font-medium mt-0.5 leading-snug">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Citação Editorial */}
            <blockquote className="border-l border-sage/60 pl-5 py-1 mb-8">
              <p className="font-serif italic text-2xl sm:text-[1.75rem] text-white/95 leading-snug">
                “Ciência floresce. Livros também plantam futuro.”
              </p>
              <footer className="text-[11px] uppercase tracking-eyebrow text-organic/55 mt-2">
                Cultive Conhecimento • Instituto Anandamida
              </footer>
            </blockquote>

            {/* CTAs refinados em off-white editorial */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.contact.bookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-organic hover:bg-white text-graphite text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm"
              >
                Conhecer a Obra
                <ExternalLink className="w-4 h-4" />
              </a>
              <span className="inline-flex items-center gap-2 text-xs text-organic/75 border border-white/15 px-3.5 py-2.5 rounded-full">
                <Award className="w-3.5 h-3.5 text-sage" />
                Revisada e Ampliada
              </span>
            </div>
          </motion.div>

          {/* Direita: Grid Bento Alinhado + Scrim suave nas bordas */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="flex flex-col gap-4">
              {/* Linha 1: Foto principal 4:3 */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-navy/40 aspect-[4/3] shadow-xl">
                {!bookImgError ? (
                  <>
                    <img
                      src={SITE_CONFIG.images.bookPhoto}
                      alt="Dr. Victor Vilhena apresentando a 2ª edição do livro Cannabis Medicinal: Guia de Prescrição"
                      onError={() => setBookImgError(true)}
                      className="w-full h-full object-cover object-[50%_22%]"
                    />
                    {/* Scrim sutil para integrar a imagem ao fundo escuro */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/55 via-transparent to-graphite/15"
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <BookOpen className="w-10 h-10 text-sage/60 mb-3" />
                    <p className="font-serif text-2xl text-white">Cannabis Medicinal</p>
                    <p className="text-xs text-organic/60 mt-1">Guia de Prescrição • Ed. Manole</p>
                  </div>
                )}
                <div className="absolute top-3.5 left-3.5 bg-graphite/80 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-[10px] uppercase tracking-eyebrow text-sage">
                  Autor & Editor
                </div>
              </div>

              {/* Linha 2: 2 cards de mesma altura */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 aspect-[4/3] sm:aspect-auto sm:min-h-[190px]">
                  {!eventImgError ? (
                    <>
                      <img
                        src={SITE_CONFIG.images.instituteEvent}
                        alt="Lançamento do livro e Instituto Anandamida — Ciência Floresce"
                        onError={() => setEventImgError(true)}
                        className="w-full h-full object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/50 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs text-organic/60">
                      Instituto Anandamida
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between">
                  <div>
                    {/* Badge roxo botânico translúcido e discreto */}
                    <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-eyebrow text-plum-soft bg-plum/20 border border-plum/40 px-2.5 py-1 rounded-full mb-3.5">
                      <Sparkles className="w-3 h-3" />
                      Formação Médica
                    </div>
                    <p className="text-sm text-organic/80 leading-relaxed">
                      Docente no Curso de Prescrição e Acompanhamento Terapêutico em Cannabis
                      Medicinal.
                    </p>
                  </div>
                  <p className="text-[11px] uppercase tracking-eyebrow text-sage mt-4 pt-3 border-t border-white/10">
                    Editora Manole • Desde 2021
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
