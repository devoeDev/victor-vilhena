import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, BookOpen, Stethoscope, Layers } from 'lucide-react';
import { TIMELINE_ITEMS, TimelineCategory } from '../data/timeline';
import { SITE_CONFIG } from '../config/siteConfig';

const TABS: { id: TimelineCategory; label: string; icon: typeof Layers }[] = [
  { id: 'todos', label: 'Completa', icon: Layers },
  { id: 'formacao', label: 'Formação', icon: GraduationCap },
  { id: 'docencia', label: 'Docência & Obra', icon: BookOpen },
  { id: 'clinica', label: 'Clínica', icon: Stethoscope },
];

const CATEGORY_LABELS: Record<Exclude<TimelineCategory, 'todos'>, string> = {
  formacao: 'Formação',
  docencia: 'Docência & Publicação',
  clinica: 'Prática Clínica',
};

export function AboutTimeline() {
  const [activeTab, setActiveTab] = useState<TimelineCategory>('todos');

  const filteredItems =
    activeTab === 'todos'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="trajetoria" className="py-20 sm:py-28 bg-organic">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Coluna Esquerda: Biografia */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-[11px] uppercase tracking-eyebrow text-botanical font-semibold">
              Sobre o Médico
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-ink font-medium leading-tight mt-3 mb-6">
              Formação sólida, prática clínica e compromisso com o ensino.
            </h2>

            <div className="space-y-4 text-ink-muted text-[15px] leading-relaxed">
              <p>
                Com quase duas décadas de dedicação à medicina,{' '}
                <strong className="text-ink font-medium">{SITE_CONFIG.fullName}</strong> construiu
                sua trajetória na interseção entre a Atenção Primária à Saúde, as Urgências e
                Emergências Médicas e a docência universitária.
              </p>
              <p>
                Especialista em Medicina de Família e Comunidade titulado pela Associação Médica
                Brasileira (AMB) e Professor Efetivo do Departamento de Medicina da Universidade
                Federal de Sergipe (UFS — Campus Lagarto), dedica-se também à pesquisa, ao ensino e
                à prescrição responsável em Endocanabinologia.
              </p>
              <p>
                Sua prática clínica parte do princípio de que ciência rigorosa e escuta humana não
                são opostos — são a base para um cuidado ético, seguro e transformador.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-forest/15 grid grid-cols-2 gap-6">
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-forest font-medium">2007</p>
                <p className="text-xs text-ink-muted mt-1">
                  Graduação em Medicina (ELAM) e revalidação pela UFAL
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-forest font-medium">UFS</p>
                <p className="text-xs text-ink-muted mt-1">
                  Professor Efetivo AUX-II do Departamento de Medicina
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Linha do Tempo Interativa */}
          <div className="lg:col-span-7">
            {/* Abas de filtro */}
            <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filtrar trajetória">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                      isActive
                        ? 'bg-forest text-organic border-forest'
                        : 'bg-white text-ink-muted border-forest/15 hover:border-forest/40 hover:text-ink'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Lista cronológica */}
            <div className="relative pl-6 sm:pl-8 border-l border-forest/20 space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.div
                    key={`${item.year}-${item.title}`}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="relative bg-white border border-forest/10 rounded-xl p-5 sm:p-6 shadow-[0_1px_2px_rgba(27,67,35,0.03)]"
                  >
                    {/* Marcador na linha */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full bg-organic border-2 border-botanical"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold tracking-wider text-forest bg-mintsoft px-2.5 py-1 rounded-md">
                        {item.year}
                      </span>
                      <span className="text-[10px] uppercase tracking-eyebrow text-ink-muted">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-ink font-medium leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-forest mt-1">{item.institution}</p>
                    {item.detail && (
                      <p className="text-sm text-ink-muted mt-2 leading-relaxed">{item.detail}</p>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
