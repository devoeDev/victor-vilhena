import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Trajetória', href: '#trajetoria' },
  { label: 'Livro & Docência', href: '#livro' },
  { label: 'Pesquisa', href: '#pesquisa' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-organic/90 backdrop-blur-md border-b border-forest/10 py-3.5'
          : 'bg-organic/70 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 xl:gap-6">
        {/* Brand */}
        <a href="#inicio" className="group flex flex-col shrink-0">
          <span className="font-serif text-2xl xl:text-[1.65rem] font-semibold tracking-tight text-ink leading-none whitespace-nowrap">
            {SITE_CONFIG.brandName}
          </span>
          <span className="text-[9.5px] xl:text-[10.5px] uppercase tracking-[0.11em] xl:tracking-eyebrow text-ink-muted mt-1 whitespace-nowrap">
            {SITE_CONFIG.subtitle}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-4 xl:gap-7"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] xl:text-sm text-ink-muted hover:text-forest transition-colors font-medium whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-organic text-[13px] xl:text-sm font-medium px-4 xl:px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            Agendar Consulta
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg text-ink hover:bg-forest/5 transition-colors shrink-0"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-organic border-b border-forest/10"
          >
            <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base text-ink hover:text-forest py-1.5 border-b border-forest/5 font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-dark text-organic text-sm font-medium px-5 py-3 rounded-full transition-colors whitespace-nowrap"
              >
                Agendar Consulta via WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
