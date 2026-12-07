import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-graphite text-organic/85 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Identificação profissional */}
          <div className="md:col-span-5">
            <p className="font-serif text-3xl text-white font-medium">{SITE_CONFIG.brandName}</p>
            <p className="text-xs uppercase tracking-eyebrow text-botanical-soft mt-1.5">
              {SITE_CONFIG.subtitle}
            </p>
            <p className="text-sm text-organic/75 mt-4">
              {SITE_CONFIG.fullName}
              <br />
              {SITE_CONFIG.crm} • {SITE_CONFIG.rqe}
            </p>
          </div>

          {/* Navegação */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-eyebrow text-white/60 mb-4">Navegação</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#atendimento" className="hover:text-white transition-colors">
                  Atendimento Clínico
                </a>
              </li>
              <li>
                <a href="#trajetoria" className="hover:text-white transition-colors">
                  Trajetória Acadêmica
                </a>
              </li>
              <li>
                <a href="#livro" className="hover:text-white transition-colors">
                  Livro & Docência
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-white transition-colors">
                  Galeria & Eventos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Contato & Agendamento
                </a>
              </li>
            </ul>
          </div>

          {/* Links Institucionais */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-eyebrow text-white/60 mb-4">
              Referências & Canais
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.contact.lattesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  Currículo Lattes (CNPq)
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.bookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  Cannabis Medicinal: Guia de Prescrição (Manole)
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  Instagram Profissional
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Nota ética CFM & Copyright */}
        <div className="pt-8 flex flex-col gap-3 text-xs text-organic/55 leading-relaxed">
          <p>
            Este site possui caráter exclusivamente informativo e educativo, em conformidade com as
            normas de publicidade médica do Conselho Federal de Medicina (CFM). As informações aqui
            apresentadas não substituem a consulta médica presencial ou por telemedicina e não
            representam garantia de resultados terapêuticos.
          </p>
          <p className="text-organic/45">
            © {currentYear} {SITE_CONFIG.fullName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
