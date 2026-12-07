export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como funciona a primeira consulta médica?',
    answer:
      'A primeira consulta envolve uma escuta cuidadosa e avaliação clínica detalhada. São analisados os sintomas atuais, o histórico de saúde, exames recentes e medicações em uso para construir um plano terapêutico individualizado e baseado em evidências.',
  },
  {
    question: 'O que estuda a Endocanabinologia?',
    answer:
      'A Endocanabinologia é o campo da ciência médica dedicado ao estudo do sistema endocanabinoide humano — uma rede fisiológica envolvida na modulação da dor, do sono, do humor, da resposta inflamatória e da homeostase — e do uso clínico seguro de medicamentos à base de cannabis quando há indicação médica.',
  },
  {
    question: 'Como ocorre o acompanhamento após a prescrição?',
    answer:
      'Todo tratamento exige acompanhamento contínuo. Após a consulta inicial e eventual prescrição, são definidos retornos e canais de seguimento para avaliar a tolerabilidade, observar a resposta clínica e realizar ajustes precisos de conduta quando necessário.',
  },
  {
    question: 'O atendimento pode ser realizado por telemedicina?',
    answer:
      'Sim. Conforme regulamentação vigente do Conselho Federal de Medicina (CFM), as consultas podem ser realizadas por telemedicina com a mesma atenção, rigor clínico e emissão de receitas digitais válidas em todo o território nacional, além da modalidade presencial.',
  },
  {
    question: 'Como solicitar palestras, aulas ou convites acadêmicos?',
    answer:
      'Instituições de ensino, congressos médicos, simpósios e veículos de imprensa podem encaminhar convites diretamente pelo e-mail institucional ou pela equipe de atendimento via WhatsApp, informando tema, data e formato do evento.',
  },
];
