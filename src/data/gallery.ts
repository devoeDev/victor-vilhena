export type GalleryCategory = 'todos' | 'lancamentos' | 'instituto' | 'institucional';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'todos'>;
  locationOrYear: string;
  /** Ajuste fino do enquadramento (ex: 'object-center', 'object-top', 'object-[50%_20%]') */
  objectPosition?: string;
  /** Use true apenas enquanto a imagem for um recorte circular; mude para false ao colocar a foto original inteira */
  isCircular?: boolean;
}

/**
 * Para adicionar novas fotos à galeria:
 * 1. Salve a imagem na pasta public/images/ (ex: public/images/palestra-ufs.jpg)
 * 2. Adicione um novo objeto neste array abaixo.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'livro-2-edicao',
    src: '/images/dr-victor-livro.jpg',
    title: 'Cannabis Medicinal: Guia de Prescrição (2ª Edição)',
    subtitle:
      'Apresentação da 2ª edição revisada e ampliada da obra publicada pela Editora Manole.',
    category: 'lancamentos',
    locationOrYear: 'Editora Manole',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'lancamento-leitura-anandamida',
    src: '/images/instituto-anandamida-evento.jpg',
    title: 'Lançamento Literário & Instituto Anandamida',
    subtitle:
      'Encontro com leitores, sessão de autógrafos e difusão científica: "Ciência floresce. Livros também plantam futuro."',
    category: 'instituto',
    locationOrYear: 'Livraria Leitura • Instituto Anandamida',
    objectPosition: 'object-center',
  },
  {
    id: 'retrato-institucional',
    src: '/images/dr-victor-hero.jpg',
    title: 'Atuação Institucional & Clínica',
    subtitle:
      'Medicina de Família e Comunidade, docência universitária na UFS e acompanhamento terapêutico em Endocanabinologia.',
    category: 'institucional',
    locationOrYear: 'Sergipe • Brasil',
    objectPosition: 'object-top',
    isCircular: true,
  },
];
