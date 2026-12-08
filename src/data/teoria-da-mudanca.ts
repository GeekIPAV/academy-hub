/**
 * Teoria da Mudança — Escolas Ubuntu (IPAV)
 * Usado pelo módulo /teoria-da-mudanca.
 * Transcrição literal de TOC_educadores_v4.pdf e TOC_estudantes_v4.pdf.
 * Os termos NÃO devem ser alterados. **texto** = destaque a negrito no original.
 */

export type Nivel = "inputs" | "hipoteses" | "atividades" | "outputs" | "outcomes" | "impactos";

export type DimensaoId =
  | "desenvolvimento-integral"
  | "identidade"
  | "comportamental"
  | "competencias"
  | "atitudinal-afetiva"
  | "cognitiva";

export interface Enunciado {
  id: string;
  texto: string;
  dimensao: DimensaoId;
}

export interface TdM {
  id: "educadores" | "estudantes";
  publico: string;
  sujeito: string;
  inputs: string[];
  hipoteses: string[];
  atividades: string[];
  outputs: string[];
  outcomes: Enunciado[];
  impactos: Enunciado[];
  /** Nome da dimensão comportamental dos impactos, tal como aparece em cada TdM */
  dimensaoComportamentalImpactos: string;
}

export const NIVEIS: { id: Nivel; label: string }[] = [
  { id: "inputs", label: "INPUTS" },
  { id: "hipoteses", label: "HIPÓTESES" },
  { id: "atividades", label: "ATIVIDADES" },
  { id: "outputs", label: "OUTPUTS" },
  { id: "outcomes", label: "OUTCOMES" },
  { id: "impactos", label: "IMPACTOS" },
];

export const DIMENSOES_OUTCOMES: { id: DimensaoId; label: string }[] = [
  { id: "comportamental", label: "DIMENSÃO COMPORTAMENTAL" },
  { id: "identidade", label: "DIMENSÃO DA IDENTIDADE" },
  { id: "competencias", label: "DIMENSÃO DAS COMPETÊNCIAS (CAPACIDADES)" },
  { id: "atitudinal-afetiva", label: "DIMENSÃO ATITUDINAL / AFETIVA" },
  { id: "cognitiva", label: "DIMENSÃO COGNITIVA E COMPETÊNCIAS BÁSICAS" },
];

export const DIMENSOES_IMPACTOS: DimensaoId[] = ["desenvolvimento-integral", "identidade", "comportamental"];

const INPUTS = [
  "Recursos físicos",
  "Recursos financeiros",
  "Recursos humanos qualificados:\n- Equipa do IPAV\n- Bolsa de Formadores/as da Academia de Líderes Ubuntu\n- Especialistas (ex. Conselho Científico da Academia de Líderes Ubuntu)\n- Ubuntu Global Network Fellows",
  "Rede de parceiros:\n- Entidades da Ubuntu Global Network\n- Conselho de Escolas Ubuntu\n- Outras entidades (OPP, OEI, etc.)",
  "Conhecimento da metodologia Ubuntu",
  "Documentos estratégicos e literatura sobre o método",
  "Conteúdos formativos",
  "Estratégia, missão e valores do IPAV",
  "Reputação e imagem do IPAV:\n- Certificação da formação (DGERT)\n- Implementação do projeto 'Escolas Ubuntu' com a Direção Geral de Educação (2021-2023)\n- Reconhecimentos e prémios",
  "Acordos de colaboração com entidades que conferem certificação e acreditação da formação (DGERT, CCPFC, OPP)",
];

const HIPOTESES = [
  "Interesse e compromisso dos Agrupamentos de Escolas e Escolas",
  "Vontade política",
  "Disponibilidade dos/as Educadores/as",
];

export const TDM_EDUCADORES: TdM = {
  id: "educadores",
  publico: "Educadores/as",
  sujeito: "Os/as educadores/as",
  inputs: INPUTS,
  hipoteses: HIPOTESES,
  atividades: [
    "Estabelecimento da colaboração com os Agrupamentos de Escolas ou Escolas",
    "Formação de Educadores/as no método Ubuntu",
    "Apoio ao desenvolvimento das Semanas Ubuntu",
    "Acompanhamento dos Clubes Ubuntu",
    "Dinamização do Clube Ubuntu Nacional",
    "Desenvolvimento de atividades temáticas",
    "Formações avançadas",
    "Eventos para a comunidade",
  ],
  outputs: [
    "Horas de formação",
    "Materiais didáticos",
    "Manual de formação Ubuntu",
    "Certificado de formação",
    "T-shirts e cadernos",
    "Semanas Ubuntu desenvolvidas",
    "Reuniões online",
    "Newsletters",
    "Atividades temáticas",
    "Clubes Ubuntu operacionais",
    "Ações de acompanhamento",
    "Eventos organizados",
    "Comunicações enviadas",
  ],
  outcomes: [
    { id: "e-oc-01", dimensao: "comportamental", texto: "Os/as educadores/as tornam-se **promotores ativos** do conceito, do método e da metodologia **Ubuntu** na sua comunidade" },
    { id: "e-oc-02", dimensao: "comportamental", texto: "Os/as educadores/as tornam-se em **agentes de mudança** (líderes) ao serviço da sua comunidade" },
    { id: "e-oc-03", dimensao: "identidade", texto: "Os/as educadores/as sentem-se **parte** da **Comunidade Ubuntu**" },
    { id: "e-oc-04", dimensao: "identidade", texto: "Os/as educadores/as **identificam**-se com o conceito e o método **Ubuntu**" },
    { id: "e-oc-05", dimensao: "identidade", texto: "Os/as educadores/as manifestam o **compromisso** de aplicar o conceito e o método Ubuntu no seu dia a dia" },
    { id: "e-oc-06", dimensao: "competencias", texto: "Os/as educadores/as **apropriam-se** da metodologia e são **capazes de replicá-la** em autonomia" },
    { id: "e-oc-07", dimensao: "competencias", texto: "Os/as educadores/as desenvolvem as **competências técnicas** necessárias para dinamizar as Semanas Ubuntu" },
    { id: "e-oc-08", dimensao: "competencias", texto: "Os/as educadores/as desenvolvem **competências de cuidado** de si, dos outros, do seu contexto e do planeta" },
    { id: "e-oc-09", dimensao: "competencias", texto: "Os/as educadores/as melhoram as suas **competências de gestão e resolução de conflitos**" },
    { id: "e-oc-10", dimensao: "competencias", texto: "Os/as educadores/as melhoram as suas **competências** de **colaboração**" },
    { id: "e-oc-11", dimensao: "competencias", texto: "Os/as educadores/as melhoram as suas **competências** de **comunicação**" },
    { id: "e-oc-12", dimensao: "atitudinal-afetiva", texto: "Os/as educadores/as criam **laços de confiança e apoio** com o grupo com quem partilham a experiência Ubuntu" },
    { id: "e-oc-13", dimensao: "atitudinal-afetiva", texto: "Os/as educadores/as valorizam a **diversidade** como algo positivo" },
    { id: "e-oc-14", dimensao: "atitudinal-afetiva", texto: "Os/as educadores/as estão mais **sensibilizados** para os problemas sociais" },
    { id: "e-oc-15", dimensao: "atitudinal-afetiva", texto: "Os/as educadores/as valorizam as **histórias de vida**" },
    { id: "e-oc-16", dimensao: "atitudinal-afetiva", texto: "Os/as educadores/as sentem-se **inspirados** a serem melhores pessoas" },
    { id: "e-oc-17", dimensao: "cognitiva", texto: "Os/as educadores/as **conhecem ferramentas** da **educação não formal**" },
    { id: "e-oc-18", dimensao: "cognitiva", texto: "Os/as educadores/as desenvolvem uma **visão** mais positiva e empática" },
    { id: "e-oc-19", dimensao: "cognitiva", texto: "Os/as educadores/as **conhecem** o conceito e o método Ubuntu" },
    { id: "e-oc-20", dimensao: "cognitiva", texto: "Os/as educadores/as **conhecem** melhor os participantes e as suas histórias" },
    { id: "e-oc-21", dimensao: "cognitiva", texto: "Os/as educadores/as reforçam as suas **competências socioemocionais e valores**: autoconhecimento, autoconfiança, autorregulação, resiliência, empatia, serviço, escuta ativa, respeito e igualdade" },
    { id: "e-oc-22", dimensao: "cognitiva", texto: "Os/as educadores/as aprofundam os seus **conhecimentos históricos** e **biográficos** sobre movimentos" },
  ],
  impactos: [
    { id: "e-im-01", dimensao: "desenvolvimento-integral", texto: "Os/as educadores/as **melhoram continuamente a sua prática educativa** para acompanhar melhor os/as jovens" },
    { id: "e-im-02", dimensao: "desenvolvimento-integral", texto: "Os/as educadores/as melhoram o seu **bem-estar**" },
    { id: "e-im-03", dimensao: "desenvolvimento-integral", texto: "Os/as educadores/as reforçam o seu compromisso como **cidadãos responsáveis**" },
    { id: "e-im-04", dimensao: "identidade", texto: "Os/as educadores/as desenvolvem um maior sentimento de **comunidade** e de **pertença à escola**" },
    { id: "e-im-05", dimensao: "identidade", texto: "Os/as educadores/as adquirem uma **visão comum** da missão e dos objetivos da escola" },
    { id: "e-im-06", dimensao: "identidade", texto: "Os/as educadores/as redescobrem o seu **propósito** e estão **mais motivados** com o seu trabalho" },
    { id: "e-im-07", dimensao: "identidade", texto: "Os/as educadores/as integram os princípios Ubuntu na forma **como perspetivam e (re)significam a sua vida**" },
    { id: "e-im-08", dimensao: "comportamental", texto: "Os/as educadores/as **trocam práticas** e **experiências** com educadores/as Ubuntu de outras escolas" },
    { id: "e-im-09", dimensao: "comportamental", texto: "Os/as educadores/as impulsionam **projetos pedagógicos** inovadores que promovem o desenvolvimento socioemocional dos/as seus/uas estudantes, a cidadania, o diálogo, a paz e a justiça social" },
    { id: "e-im-10", dimensao: "comportamental", texto: "Os/as educadores/as adotam **práticas inovadoras nas suas aulas e atividades**" },
    { id: "e-im-11", dimensao: "comportamental", texto: "Os/as educadores/as **melhoram** a sua **relação** com os/as seus/uas **colegas**" },
    { id: "e-im-12", dimensao: "comportamental", texto: "Os/as educadores/as melhoram a sua **relação com os/as estudantes**" },
    { id: "e-im-13", dimensao: "comportamental", texto: "Os/as educadores/as **melhoram** as suas **relações pessoais** (família, amigos, vizinhos...)" },
    { id: "e-im-14", dimensao: "comportamental", texto: "Os/as educadores/as **participam** mais nas suas comunidades, propondo e liderando **ações de serviço** individualmente ou através dos Clubes Ubuntu" },
  ],
  dimensaoComportamentalImpactos: "DIMENSÃO COMPORTAMENTAL",
};

export const TDM_ESTUDANTES: TdM = {
  id: "estudantes",
  publico: "Estudantes",
  sujeito: "Os/as jovens",
  inputs: INPUTS,
  hipoteses: HIPOTESES,
  atividades: [
    "Estabelecimento da colaboração com os Agrupamentos de Escolas ou Escolas",
    "Apoio ao desenvolvimento das Semanas Ubuntu",
    "Acompanhamento dos Clubes Ubuntu",
    "Dinamização do Clube Ubuntu Nacional",
    "Desenvolvimento de atividades temáticas",
    "Eventos para a comunidade",
    "Comunicações para a comunidade",
  ],
  outputs: [
    "Experiência da Semana Ubuntu",
    "Certificado de participação",
    "T-shirts e cadernos",
    "Clubes Ubuntu operacionais",
    "Ações de acompanhamento",
    "Reuniões online",
    "Atividades temáticas",
    "Eventos organizados",
    "Comunicações enviadas",
  ],
  outcomes: [
    { id: "j-oc-01", dimensao: "comportamental", texto: "Os/as jovens tornam-se em **agentes de mudança** (líderes) ao serviço da sua comunidade" },
    { id: "j-oc-02", dimensao: "identidade", texto: "Os/as jovens sentem-se **parte** da **Comunidade Ubuntu**" },
    { id: "j-oc-03", dimensao: "identidade", texto: "Os/as jovens **identificam**-se com o conceito e o método **Ubuntu**" },
    { id: "j-oc-04", dimensao: "identidade", texto: "Os/as jovens manifestam o **compromisso** de aplicar o conceito e o método Ubuntu no seu dia a dia" },
    { id: "j-oc-05", dimensao: "competencias", texto: "Os/as jovens melhoram as suas capacidades de **organização** e implementação de **atividades**, projetos e eventos" },
    { id: "j-oc-06", dimensao: "competencias", texto: "Os/as jovens desenvolvem **competências de cuidado** de si, dos outros, do seu contexto e do planeta" },
    { id: "j-oc-07", dimensao: "competencias", texto: "Os/as jovens melhoram as suas **competências de gestão e resolução de conflitos**" },
    { id: "j-oc-08", dimensao: "competencias", texto: "Os/as jovens melhoram as suas **competências** de colaboração" },
    { id: "j-oc-09", dimensao: "competencias", texto: "Os/as jovens melhoram as suas **competências** de comunicação" },
    { id: "j-oc-10", dimensao: "atitudinal-afetiva", texto: "Os/as jovens criam **laços de confiança e apoio** com o grupo com quem partilham a experiência Ubuntu" },
    { id: "j-oc-11", dimensao: "atitudinal-afetiva", texto: "Os/as jovens valorizam a **diversidade** como algo positivo" },
    { id: "j-oc-12", dimensao: "atitudinal-afetiva", texto: "Os/as jovens estão mais **sensibilizados** para os problemas sociais" },
    { id: "j-oc-13", dimensao: "atitudinal-afetiva", texto: "Os/as jovens valorizam as **histórias de vida**" },
    { id: "j-oc-14", dimensao: "atitudinal-afetiva", texto: "Os/as jovens sentem-se **inspirados** a serem melhores pessoas" },
    { id: "j-oc-15", dimensao: "cognitiva", texto: "Os/as jovens desenvolvem uma **visão** mais positiva e empática" },
    { id: "j-oc-16", dimensao: "cognitiva", texto: "Os/as jovens **conhecem** o conceito e o método Ubuntu" },
    { id: "j-oc-17", dimensao: "cognitiva", texto: "Os/as jovens **conhecem** melhor os seus colegas e as suas histórias" },
    { id: "j-oc-18", dimensao: "cognitiva", texto: "Os/as jovens reforçam as suas **competências socioemocionais e valores**: autoconhecimento, autoconfiança, autorregulação, resiliência, empatia, serviço, escuta ativa, respeito e igualdade" },
    { id: "j-oc-19", dimensao: "cognitiva", texto: "Os/as jovens adquirem **conhecimentos históricos** e **biográficos** sobre movimentos civis e líderes Ubuntu" },
  ],
  impactos: [
    { id: "j-im-01", dimensao: "desenvolvimento-integral", texto: "Os/as jovens reforçam a sua **autonomia**" },
    { id: "j-im-02", dimensao: "desenvolvimento-integral", texto: "Os/as jovens melhoram o seu **bem-estar**" },
    { id: "j-im-03", dimensao: "desenvolvimento-integral", texto: "Os/as jovens tornam-se **cidadãos responsáveis**" },
    { id: "j-im-04", dimensao: "identidade", texto: "Os/as jovens desenvolvem um maior sentimento de **comunidade** e de **pertença à escola**" },
    { id: "j-im-05", dimensao: "identidade", texto: "Os/as jovens encontram um **propósito de vida** alinhado com o serviço para o bem comum" },
    { id: "j-im-06", dimensao: "identidade", texto: "Os/as jovens integram os princípios Ubuntu na forma como **perspetivam** e **(re)significam a sua vida**" },
    { id: "j-im-07", dimensao: "comportamental", texto: "Os/as jovens reforçam a sua **motivação para continuar a formar-se** e avançar no seu percurso educativo" },
    { id: "j-im-08", dimensao: "comportamental", texto: "Os/as jovens melhoram o seu **comportamento**" },
    { id: "j-im-09", dimensao: "comportamental", texto: "Os/as jovens **melhoram** a sua **relação** com os/as seus/uas **colegas**" },
    { id: "j-im-10", dimensao: "comportamental", texto: "Os/as jovens desenvolvem **relações** de maior confiança, proximidade e respeito mútuo com os/as seus/uas **educadores/as**" },
    { id: "j-im-11", dimensao: "comportamental", texto: "Os/as jovens **melhoram** as suas **relações pessoais** (família, amigos, vizinhos...)" },
    { id: "j-im-12", dimensao: "comportamental", texto: "Os/as jovens **participam** mais nas suas comunidades, propondo e liderando **ações de serviço** individualmente ou através dos Clubes Ubuntu" },
  ],
  dimensaoComportamentalImpactos: "DIMENSÃO COMPORTAMENTAL E RESULTADOS OBSERVÁVEIS",
};

export const LABEL_DIMENSAO: Record<DimensaoId, string> = {
  "desenvolvimento-integral": "DIMENSÃO DO DESENVOLVIMENTO INTEGRAL",
  identidade: "DIMENSÃO DA IDENTIDADE",
  comportamental: "DIMENSÃO COMPORTAMENTAL",
  competencias: "DIMENSÃO DAS COMPETÊNCIAS (CAPACIDADES)",
  "atitudinal-afetiva": "DIMENSÃO ATITUDINAL / AFETIVA",
  cognitiva: "DIMENSÃO COGNITIVA E COMPETÊNCIAS BÁSICAS",
};

/**
 * PROPOSTA de ligações entre elementos, a validar pela equipa do IPAV.
 * As TdM originais só ligam níveis inteiros (setas), não elementos individuais.
 * - atividadeOutputs[i]: outputs gerados pela atividade i (mesma ordem de `atividades`)
 * - outputOutcomes: pares [outputs, ids de outcomes]
 * - outcomeImpactos: id de outcome -> ids de impactos
 */
export interface Ligacoes {
  atividadeOutputs: string[][];
  outputOutcomes: [string[], string[]][];
  outcomeImpactos: Record<string, string[]>;
}

export const LIGACOES: Record<TdM["id"], Ligacoes> = {
  "educadores": {
    "atividadeOutputs": [
      [
        "Reuniões online",
        "Comunicações enviadas"
      ],
      [
        "Horas de formação",
        "Materiais didáticos",
        "Manual de formação Ubuntu",
        "Certificado de formação",
        "T-shirts e cadernos"
      ],
      [
        "Semanas Ubuntu desenvolvidas",
        "Materiais didáticos",
        "T-shirts e cadernos"
      ],
      [
        "Clubes Ubuntu operacionais",
        "Ações de acompanhamento",
        "Reuniões online"
      ],
      [
        "Newsletters",
        "Reuniões online",
        "Clubes Ubuntu operacionais"
      ],
      [
        "Atividades temáticas"
      ],
      [
        "Horas de formação",
        "Certificado de formação"
      ],
      [
        "Eventos organizados",
        "Comunicações enviadas"
      ]
    ],
    "outputOutcomes": [
      [
        [
          "Horas de formação",
          "Materiais didáticos",
          "Manual de formação Ubuntu",
          "Certificado de formação",
          "T-shirts e cadernos"
        ],
        [
          "e-oc-04",
          "e-oc-05",
          "e-oc-06",
          "e-oc-08",
          "e-oc-09",
          "e-oc-10",
          "e-oc-11",
          "e-oc-12",
          "e-oc-15",
          "e-oc-16",
          "e-oc-17",
          "e-oc-18",
          "e-oc-19",
          "e-oc-21",
          "e-oc-22"
        ]
      ],
      [
        [
          "Semanas Ubuntu desenvolvidas"
        ],
        [
          "e-oc-01",
          "e-oc-06",
          "e-oc-07",
          "e-oc-12",
          "e-oc-14",
          "e-oc-20"
        ]
      ],
      [
        [
          "Clubes Ubuntu operacionais",
          "Ações de acompanhamento",
          "Reuniões online",
          "Newsletters"
        ],
        [
          "e-oc-01",
          "e-oc-02",
          "e-oc-03",
          "e-oc-05",
          "e-oc-06"
        ]
      ],
      [
        [
          "Atividades temáticas"
        ],
        [
          "e-oc-13",
          "e-oc-14",
          "e-oc-18",
          "e-oc-22"
        ]
      ],
      [
        [
          "Eventos organizados",
          "Comunicações enviadas"
        ],
        [
          "e-oc-01",
          "e-oc-02",
          "e-oc-03"
        ]
      ]
    ],
    "outcomeImpactos": {
      "e-oc-01": [
        "e-im-14",
        "e-im-08"
      ],
      "e-oc-02": [
        "e-im-14",
        "e-im-09",
        "e-im-03"
      ],
      "e-oc-03": [
        "e-im-04",
        "e-im-08"
      ],
      "e-oc-04": [
        "e-im-07",
        "e-im-06"
      ],
      "e-oc-05": [
        "e-im-07",
        "e-im-10"
      ],
      "e-oc-06": [
        "e-im-10",
        "e-im-01",
        "e-im-09"
      ],
      "e-oc-07": [
        "e-im-10",
        "e-im-01"
      ],
      "e-oc-08": [
        "e-im-02",
        "e-im-13"
      ],
      "e-oc-09": [
        "e-im-11",
        "e-im-12",
        "e-im-13"
      ],
      "e-oc-10": [
        "e-im-11",
        "e-im-08",
        "e-im-05"
      ],
      "e-oc-11": [
        "e-im-12",
        "e-im-11",
        "e-im-13"
      ],
      "e-oc-12": [
        "e-im-11",
        "e-im-04"
      ],
      "e-oc-13": [
        "e-im-03",
        "e-im-12"
      ],
      "e-oc-14": [
        "e-im-14",
        "e-im-03"
      ],
      "e-oc-15": [
        "e-im-12",
        "e-im-07"
      ],
      "e-oc-16": [
        "e-im-06",
        "e-im-02"
      ],
      "e-oc-17": [
        "e-im-10",
        "e-im-01"
      ],
      "e-oc-18": [
        "e-im-12",
        "e-im-02"
      ],
      "e-oc-19": [
        "e-im-07",
        "e-im-05"
      ],
      "e-oc-20": [
        "e-im-12",
        "e-im-01"
      ],
      "e-oc-21": [
        "e-im-02",
        "e-im-13",
        "e-im-01"
      ],
      "e-oc-22": [
        "e-im-03",
        "e-im-07"
      ]
    }
  },
  "estudantes": {
    "atividadeOutputs": [
      [
        "Comunicações enviadas",
        "Reuniões online"
      ],
      [
        "Experiência da Semana Ubuntu",
        "Certificado de participação",
        "T-shirts e cadernos"
      ],
      [
        "Clubes Ubuntu operacionais",
        "Ações de acompanhamento",
        "Reuniões online"
      ],
      [
        "Reuniões online",
        "Clubes Ubuntu operacionais",
        "Eventos organizados"
      ],
      [
        "Atividades temáticas"
      ],
      [
        "Eventos organizados"
      ],
      [
        "Comunicações enviadas"
      ]
    ],
    "outputOutcomes": [
      [
        [
          "Experiência da Semana Ubuntu",
          "Certificado de participação",
          "T-shirts e cadernos"
        ],
        [
          "j-oc-03",
          "j-oc-04",
          "j-oc-06",
          "j-oc-07",
          "j-oc-08",
          "j-oc-09",
          "j-oc-10",
          "j-oc-11",
          "j-oc-13",
          "j-oc-14",
          "j-oc-15",
          "j-oc-16",
          "j-oc-17",
          "j-oc-18"
        ]
      ],
      [
        [
          "Clubes Ubuntu operacionais",
          "Ações de acompanhamento",
          "Reuniões online"
        ],
        [
          "j-oc-01",
          "j-oc-02",
          "j-oc-04",
          "j-oc-05",
          "j-oc-08"
        ]
      ],
      [
        [
          "Atividades temáticas"
        ],
        [
          "j-oc-11",
          "j-oc-12",
          "j-oc-15",
          "j-oc-19"
        ]
      ],
      [
        [
          "Eventos organizados",
          "Comunicações enviadas"
        ],
        [
          "j-oc-01",
          "j-oc-02",
          "j-oc-05"
        ]
      ]
    ],
    "outcomeImpactos": {
      "j-oc-01": [
        "j-im-12",
        "j-im-03"
      ],
      "j-oc-02": [
        "j-im-04"
      ],
      "j-oc-03": [
        "j-im-06",
        "j-im-05"
      ],
      "j-oc-04": [
        "j-im-06",
        "j-im-08"
      ],
      "j-oc-05": [
        "j-im-12",
        "j-im-01"
      ],
      "j-oc-06": [
        "j-im-02",
        "j-im-11"
      ],
      "j-oc-07": [
        "j-im-08",
        "j-im-09",
        "j-im-10"
      ],
      "j-oc-08": [
        "j-im-09",
        "j-im-04"
      ],
      "j-oc-09": [
        "j-im-10",
        "j-im-11"
      ],
      "j-oc-10": [
        "j-im-09",
        "j-im-04"
      ],
      "j-oc-11": [
        "j-im-03",
        "j-im-09"
      ],
      "j-oc-12": [
        "j-im-12",
        "j-im-03"
      ],
      "j-oc-13": [
        "j-im-05",
        "j-im-06"
      ],
      "j-oc-14": [
        "j-im-05",
        "j-im-07"
      ],
      "j-oc-15": [
        "j-im-02",
        "j-im-10"
      ],
      "j-oc-16": [
        "j-im-06"
      ],
      "j-oc-17": [
        "j-im-09"
      ],
      "j-oc-18": [
        "j-im-01",
        "j-im-02",
        "j-im-08"
      ],
      "j-oc-19": [
        "j-im-03",
        "j-im-05"
      ]
    }
  }
};

export const TDM: Record<TdM["id"], TdM> = {
  educadores: TDM_EDUCADORES,
  estudantes: TDM_ESTUDANTES,
};
