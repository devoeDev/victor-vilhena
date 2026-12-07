export interface InstitutionItem {
  name: string;
  /** Opcional: caminho para logo SVG monocromático em public/images/logos/ */
  logoSrc?: string;
}

export const SITE_CONFIG = {
  brandName: 'Dr. Victor Vilhena',
  fullName: 'Dr. Victor Vilhena Barroso',
  subtitle: 'Medicina de Família • Endocanabinologia',
  // ATUALIZE AQUI OS REGISTROS PROFISSIONAIS OFICIAIS (CFM)
  crm: 'CRM-SE 00000',
  rqe: 'RQE 0000',

  whatsapp: {
    phoneE164: '5511937799336',
    display: '(11) 93779-9336',
    defaultMessage:
      'Olá! Gostaria de obter informações sobre agendamento de consulta com o Dr. Victor Vilhena.',
  },

  contact: {
    // ATUALIZE AQUI COM O E-MAIL E ENDEREÇO REAIS QUANDO DEFINIDOS
    academicEmail: 'contato@drvictorvilhena.com.br',
    location: 'Aracaju / Lagarto — Sergipe',
    modalities: 'Atendimento Presencial e Telemedicina para todo o Brasil',
    scheduleStatus: 'Agenda aberta para novas consultas',
    lattesUrl: 'http://lattes.cnpq.br/',
    instagramUrl: 'https://www.instagram.com/',
    bookUrl: 'https://www.manole.com.br/',
  },

  contactForm: {
    // Opcional: cole aqui uma URL do Formspree (ex: 'https://formspree.io/f/seu-id')
    // ou um endpoint próprio (PHP/Laravel/API) que aceite POST JSON.
    endpoint: '',
  },

  // CAMINHOS DAS IMAGENS (arquivos em public/images/)
  images: {
    heroPortrait: '/images/dr-victor-hero.jpg',
    // Mude para 'arch' assim que substituir pela foto original inteira (vertical 4:5 sem recorte circular)
    heroFrameStyle: 'circle' as 'circle' | 'arch',
    bookPhoto: '/images/dr-victor-livro.jpg',
    instituteEvent: '/images/instituto-anandamida-evento.jpg',
  },

  institutions: [
    { name: 'UFS • Campus Lagarto' },
    { name: 'Hospital Sírio-Libanês' },
    { name: 'AMB' },
    { name: 'Editora Manole' },
    { name: 'Instituto Anandamida' },
  ] as InstitutionItem[],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsapp.defaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsapp.phoneE164}?text=${text}`;
}
