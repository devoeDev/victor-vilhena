export type TimelineCategory = 'todos' | 'formacao' | 'docencia' | 'clinica';

export interface TimelineItem {
  year: string;
  title: string;
  institution: string;
  detail?: string;
  category: Exclude<TimelineCategory, 'todos'>;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    year: '2023',
    title: 'Autor e Editor do Livro "Cannabis Medicinal: Guia de Prescrição"',
    institution: 'Editora Manole',
    detail: 'Obra de referência nacional para médicos prescritores, já em sua 2ª edição.',
    category: 'docencia',
  },
  {
    year: '2021',
    title: 'Professor do Curso de Prescrição e Acompanhamento Terapêutico em Cannabis Medicinal',
    institution: 'Editora Manole',
    detail: 'Formação continuada de médicos e profissionais de saúde em Endocanabinologia.',
    category: 'docencia',
  },
  {
    year: '2019',
    title: 'Título de Especialista em Medicina de Família e Comunidade',
    institution: 'Associação Médica Brasileira (AMB)',
    category: 'formacao',
  },
  {
    year: '2017 — Atual',
    title: 'Professor Efetivo AUX-II do Departamento de Medicina',
    institution: 'Universidade Federal de Sergipe (UFS) — Campus Lagarto',
    detail: 'Atuação em ensino, pesquisa e extensão na formação médica universitária.',
    category: 'docencia',
  },
  {
    year: '2015 — 2017',
    title: 'Professor Substituto do Departamento de Medicina',
    institution: 'Universidade Federal de Sergipe (UFS) — Campus Lagarto',
    detail: 'Ministrante da disciplina de Práticas de Ensino na Comunidade (PEC).',
    category: 'docencia',
  },
  {
    year: '2014',
    title: 'Especialista em Gestão de Emergências',
    institution: 'Hospital Sírio-Libanês (HSL)',
    detail: 'No mesmo ano, atuou como Instrutor do curso PreHospital Trauma Life Support (PHTLS).',
    category: 'formacao',
  },
  {
    year: '2012 — 2016',
    title: 'Médico Plantonista Clínico',
    institution: 'Hospital de Urgências de Sergipe (HUSE)',
    detail: 'Atuação em urgências e emergências clínicas de alta complexidade.',
    category: 'clinica',
  },
  {
    year: '2010',
    title: 'Especialista em Gestão em Saúde Pública e Medicina de Família',
    institution: 'Universidade Tiradentes (UNIT)',
    category: 'formacao',
  },
  {
    year: '2009–2010 • 2013–2014',
    title: 'Médico de Família e Comunidade',
    institution: 'Rede Municipal de Aracaju, Sergipe',
    detail: 'Cuidado longitudinal na Atenção Primária à Saúde junto a famílias e comunidades.',
    category: 'clinica',
  },
  {
    year: '2008',
    title: 'Revalidação de Diploma Superior em Medicina',
    institution: 'Universidade Federal de Alagoas (UFAL)',
    category: 'formacao',
  },
  {
    year: '2007',
    title: 'Graduação em Medicina',
    institution: 'Escola Latino-americana de Medicina (ELAM)',
    category: 'formacao',
  },
];
