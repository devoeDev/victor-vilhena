export interface ResearchArea {
  id: string;
  tag: string;
  title: string;
  description: string;
  iconName: 'microscope' | 'heart' | 'activity' | 'building';
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'endocanabinologia',
    tag: 'Pesquisa & Prescrição',
    title: 'Endocanabinologia',
    description:
      'Estudo clínico do sistema endocanabinoide, protocolos seguros de prescrição baseada em evidências e capacitação de profissionais de saúde.',
    iconName: 'microscope',
  },
  {
    id: 'atencao-primaria',
    tag: 'Cuidado Longitudinal',
    title: 'Atenção Primária e Medicina de Família',
    description:
      'Abordagem centrada na pessoa, na família e na comunidade, promovendo continuidade do cuidado, prevenção e manejo de condições crônicas.',
    iconName: 'heart',
  },
  {
    id: 'emergencias',
    tag: 'Alta Complexidade',
    title: 'Urgências e Emergências Médicas',
    description:
      'Experiência consolidada em ambiente hospitalar (HUSE), gestão de emergências (Hospital Sírio-Libanês) e instrução em suporte pré-hospitalar (PHTLS).',
    iconName: 'activity',
  },
  {
    id: 'gestao-saude',
    tag: 'Políticas & Ensino',
    title: 'Gestão em Saúde Pública',
    description:
      'Planejamento estratégico, integração ensino-serviço-comunidade e qualificação assistencial no âmbito do Sistema Único de Saúde.',
    iconName: 'building',
  },
];
