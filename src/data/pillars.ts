export interface ClinicalPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const CLINICAL_PILLARS: ClinicalPillar[] = [
  {
    number: '01',
    title: 'Consulta',
    subtitle: 'Escuta ativa e avaliação integral',
    description:
      'Avaliação clínica aprofundada que considera o histórico médico completo, medicações em uso, exames complementares e o contexto de vida de cada paciente.',
    highlights: [
      'Anamnese detalhada e individualizada',
      'Análise de interações medicamentosas',
      'Plano de cuidado claro e transparente',
    ],
  },
  {
    number: '02',
    title: 'Prescrição',
    subtitle: 'Conduta baseada em evidências',
    description:
      'Definição terapêutica responsável e segura, fundamentada na literatura científica atualizada em Medicina de Família e Endocanabinologia clínica.',
    highlights: [
      'Protocolos atualizados e individualizados',
      'Orientação documental e regulatória (ANVISA)',
      'Clareza sobre posologia e expectativas reais',
    ],
  },
  {
    number: '03',
    title: 'Acompanhamento',
    subtitle: 'Cuidado longitudinal contínuo',
    description:
      'Monitoramento próximo da resposta clínica ao longo do tratamento, possibilitando ajustes precisos de titulação e suporte contínuo ao paciente e sua família.',
    highlights: [
      'Revisão periódica de evolução clínica',
      'Ajuste fino de condutas terapêuticas',
      'Vínculo médico contínuo e acessível',
    ],
  },
];
