import { motion } from 'framer-motion';
import { Microscope, HeartHandshake, Activity, Building2 } from 'lucide-react';
import { RESEARCH_AREAS, ResearchArea } from '../data/researchAreas';

const ICON_MAP: Record<ResearchArea['iconName'], typeof Microscope> = {
  microscope: Microscope,
  heart: HeartHandshake,
  activity: Activity,
  building: Building2,
};

export function ResearchAreas() {
  return (
    <section id="pesquisa" className="py-20 sm:py-28 bg-white border-b border-forest/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-eyebrow text-plum font-semibold">
              Pesquisa, Docência & Palestras
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-ink font-medium leading-tight mt-3">
              Áreas de interesse acadêmico e atuação científica.
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
            Frentes desenvolvidas na universidade, na produção bibliográfica e na formação
            continuada de médicos e equipes de saúde.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {RESEARCH_AREAS.map((area, index) => {
            const Icon = ICON_MAP[area.iconName];
            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group bg-organic/50 hover:bg-mintsoft/60 border border-forest/10 rounded-2xl p-7 sm:p-8 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-white border border-forest/10 text-forest flex items-center justify-center group-hover:bg-forest group-hover:text-organic transition-colors">
                    <Icon className="w-5 h-5 stroke-[1.6]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-eyebrow text-ink-muted border border-forest/15 px-3 py-1 rounded-full">
                    {area.tag}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-ink font-medium mb-3">
                  {area.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
