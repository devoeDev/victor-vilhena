import { motion } from 'framer-motion';
import { Check, CalendarCheck, ArrowUpRight } from 'lucide-react';
import { CLINICAL_PILLARS } from '../data/pillars';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export function ClinicalPillars() {
  return (
    <section id="atendimento" className="py-20 sm:py-28 bg-white border-y border-forest/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Cabeçalho da seção */}
        <div className="max-w-2xl mb-14">
          <span className="text-[11px] uppercase tracking-eyebrow text-botanical font-semibold">
            Como funciona o cuidado
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-ink font-medium leading-tight mt-3 mb-4">
            Três pilares para um tratamento seguro e individualizado.
          </h2>
          <p className="text-ink-muted text-base leading-relaxed">
            A condução clínica une o acolhimento da Medicina de Família ao rigor científico da
            Endocanabinologia, respeitando o tempo e as particularidades de cada paciente.
          </p>
        </div>

        {/* 3 Cards Verticais */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {CLINICAL_PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col justify-between bg-organic/60 hover:bg-mintsoft/60 border border-forest/10 rounded-2xl p-7 sm:p-8 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-serif text-3xl text-forest/40 font-medium">
                    {pillar.number}
                  </span>
                  <span className="w-8 h-[1px] bg-botanical/60" />
                </div>

                <h3 className="font-serif text-3xl text-ink font-medium mb-1">{pillar.title}</h3>
                <p className="text-xs uppercase tracking-eyebrow text-botanical font-semibold mb-4">
                  {pillar.subtitle}
                </p>
                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed mb-6">
                  {pillar.description}
                </p>
              </div>

              <ul className="space-y-2.5 pt-5 border-t border-forest/10">
                {pillar.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-botanical/15 text-forest flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Faixa sutil de agenda aberta */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 bg-mintsoft border border-forest/15 rounded-2xl px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-forest text-organic flex items-center justify-center flex-shrink-0">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-forest">{SITE_CONFIG.contact.scheduleStatus}</p>
              <p className="text-xs sm:text-sm text-ink-muted">
                Consulta, prescrição e acompanhamento • Atendimento via WhatsApp {SITE_CONFIG.whatsapp.display}
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-organic text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
          >
            Verificar Horários
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
