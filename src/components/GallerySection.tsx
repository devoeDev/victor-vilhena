import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand, Camera } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/gallery';

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os Registros' },
  { id: 'lancamentos', label: 'Livro & Lançamentos' },
  { id: 'instituto', label: 'Instituto Anandamida' },
  { id: 'institucional', label: 'Institucional' },
];

const CATEGORY_BADGES: Record<Exclude<GalleryCategory, 'todos'>, string> = {
  lancamentos: 'Publicação',
  instituto: 'Instituto Anandamida',
  institucional: 'Institucional',
};

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    activeCategory === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <section
      id="galeria"
      className="bg-paper-texture py-20 sm:py-28 bg-organic border-b border-forest/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Cabeçalho */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-eyebrow text-botanical font-semibold">
              <Camera className="w-3.5 h-3.5" />
              Galeria & Registros
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-ink font-medium leading-tight mt-3">
              Eventos, lançamentos e atuação institucional.
            </h2>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar galeria">
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors border ${
                    isActive
                      ? 'bg-forest text-organic border-forest'
                      : 'bg-white text-ink-muted border-forest/15 hover:border-forest/40 hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Uniforme e Alinhado */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col bg-white border border-forest/10 rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(27,67,35,0.04)] hover:border-forest/30 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative aspect-[4/3] w-full overflow-hidden bg-mintsoft text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                    item.isCircular ? 'flex items-center justify-center p-4' : ''
                  }`}
                  aria-label={`Ampliar foto: ${item.title}`}
                >
                  {item.isCircular ? (
                    <div className="h-full aspect-square rounded-full overflow-hidden border border-forest/15 shadow-sm">
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        item.objectPosition || 'object-center'
                      } transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-graphite/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                    <span className="text-[11px] uppercase tracking-eyebrow text-white font-medium">
                      Ampliar imagem
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/90 text-forest flex items-center justify-center">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] uppercase tracking-eyebrow font-semibold text-forest bg-mintsoft px-2.5 py-1 rounded-full">
                        {CATEGORY_BADGES[item.category]}
                      </span>
                      <span className="text-xs text-ink-muted truncate">{item.locationOrYear}</span>
                    </div>

                    <h3 className="font-serif text-2xl text-ink font-medium leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{item.subtitle}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-graphite/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-graphite border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-graphite/80 hover:bg-white text-white hover:text-graphite border border-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Foto anterior"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-graphite/75 hover:bg-white text-white hover:text-graphite border border-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Próxima foto"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-graphite/75 hover:bg-white text-white hover:text-graphite border border-white/20 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="bg-black/40 flex items-center justify-center max-h-[70vh] overflow-hidden p-4">
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className={`max-h-[66vh] w-auto object-contain ${
                    activeItem.isCircular ? 'rounded-full' : 'rounded-lg'
                  }`}
                />
              </div>

              <div className="p-5 sm:p-6 bg-graphite border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] uppercase tracking-eyebrow text-sage font-semibold">
                    {CATEGORY_BADGES[activeItem.category]} • {activeItem.locationOrYear}
                  </span>
                  <span className="text-xs text-organic/50">
                    {(selectedIndex ?? 0) + 1} / {visibleItems.length}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-white font-medium">{activeItem.title}</h3>
                <p className="text-sm text-organic/75 mt-1 leading-relaxed">
                  {activeItem.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
