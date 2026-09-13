import { 
  SportModalityItem, 
  MedalAchievement, 
  MedicalDocument, 
  EmergencyInfo, 
  CompetitionEvent, 
  FinancialTransaction, 
  SponsorshipGrant, 
  AthleteNotification, 
  SupportChatMessage,
  AthleteStats,
  AthleteRankingEntry,
  ProfessionalProfile
} from '../types';

export interface AthleteData {
  id: string;
  name: string;
  nickname?: string;
  photoUrl: string;
  federationCode: string;
  cpf: string;
  rg?: string;
  birthDate?: string;
  gender?: string;
  affiliationYear?: number;
  affiliationStatus: 'active' | 'pending' | 'suspended';
  email: string;
  phone: string;
  city?: string;
  state?: string;
  address: string;
  addressNumber?: string;
  neighborhood?: string;
  complement?: string;
  cep?: string;
  instagram?: string;
  strava?: string;
  club: string;
  coach: string;
  academicDegree?: string;
  profession?: string;
  organization?: string;
  socialProjects?: string;
  modalities: SportModalityItem[];
  medals: MedalAchievement[];
  documents: MedicalDocument[];
  emergencyInfo: EmergencyInfo;
  events: CompetitionEvent[];
  transactions: FinancialTransaction[];
  sponsorships: SponsorshipGrant[];
  notifications: AthleteNotification[];
  stats?: AthleteStats;
  rankings?: AthleteRankingEntry[];
  professionalProfile?: ProfessionalProfile;

  // Admin and alias fields
  userId?: string;
  registrationNumber?: string;
  modality?: string;
  belt?: string;
  functionalClassification?: string;
  functionalClass?: string;
  isParathlete?: boolean;
  disabilityType?: string;
  medicalStatus?: string;
  medicalDocuments?: any[];
  validUntil?: string;
  avatarUrl?: string;
  avatar?: string;
  points?: number;
  status?: 'active' | 'pending' | 'suspended';
  medicalCertificateExpiry?: string;
  bloodType?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelation?: string;
}

export const MOCK_ATHLETE: AthleteData = {
  id: 'fplp-atleta-2026-0847',
  name: 'Lucas Gabriel Albuquerque da Silva',
  nickname: 'Lucas "Guerreiro" Silva',
  photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  federationCode: 'FPLP-PA-2026-0847',
  registrationNumber: 'FPLP-PA-2026-0847',
  modality: 'Para-Jiu-Jitsu CBJJO/SJJIF',
  belt: 'Faixa Marrom 2º Grau',
  functionalClassification: 'F32 (Paratleta)',
  status: 'active',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  medicalCertificateExpiry: '15/12/2026',
  bloodType: 'O+',
  emergencyContactName: 'Dona Maria de Lourdes',
  emergencyContactPhone: '(91) 98822-1100',
  emergencyContactRelation: 'Mãe',
  cpf: '784.***.***-45',
  rg: '6.452.890 - SEGUP/PA',
  birthDate: '14/08/1996 (29 anos)',
  gender: 'Masculino',
  affiliationYear: 2026,
  affiliationStatus: 'active',
  email: 'lucas.silva.paratleta@fplp.com.br',
  phone: '(91) 98144-8822',
  city: 'Belém',
  state: 'PA',
  address: 'Travessa Mauriti',
  addressNumber: '2450',
  neighborhood: 'Marco',
  complement: 'Apto 402',
  cep: '66093-180',
  instagram: '@lucassilva.bjj_para',
  club: 'Centro de Treinamento Marajó Fight / UEPA Paradesporto',
  coach: 'Mestre Rodrigo "Tucunaré" Santos (Faixa Preta 4º Dan)',
  academicDegree: 'Bacharel em Educação Física (Universidade do Estado do Pará - UEPA)',
  profession: 'Personal Trainer & Instrutor de Artes Marciais Inclusivas',
  organization: 'Instituto Pará Campeão & Projeto Lutar para Vencer',
  socialProjects: 'Coordenador do Projeto "Tatame Acessível Pará", atendendo mais de 60 jovens com deficiência física e sensorial em Belém e Região Metropolitana.',

  professionalProfile: {
    academicDegree: 'Bacharel em Educação Física • Pós-Graduado em Fisiologia & Paradesporto',
    profession: 'Personal Trainer Paradesportivo, Preparador Físico & Consultor de Acessibilidade',
    crefNumber: 'CREF 008942-G/PA',
    crefStatus: 'active',
    workplace: 'Instituto Pará Campeão & Academia BioSport Prime',
    workLocation: 'Belém / PA (Unidades Marco & UEPA Campus III)',
    workRegime: 'CLT (Coordenador) & Prestador de Serviços Especializados (Personal)',
    yearsOfExperience: '7 anos de atuação profissional em paradesporto e saúde',
    summary: 'Profissional de Educação Física com especialização em treinamento esportivo de alto rendimento para atletas com deficiência física e sensorial. Experiência de 7 anos combinando vivência prática como paratleta de elite da FPLP e fundamentação científica na prescrição de treinos adaptados, biomecânica e inclusão social.',
    corporateEmail: 'lucas.treinador@paracampeao.org.br',
    linkedinUrl: 'https://linkedin.com/in/lucas-silva-educacaofisica',
    lattesUrl: 'http://lattes.cnpq.br/4820194820194820',
    specialties: [
      'Prescrição de Treinamento Funcional Adaptado',
      'Biomecânica Aplicada a Próteses Esportivas',
      'Periodização para Lutas e Artes Marciais',
      'Reabilitação e Condicionamento Neuromuscular',
      'Classificação Funcional Paradesportiva',
      'Consultoria de Acessibilidade em Academias e Dojôs'
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'Mestrado em Ciências do Movimento Humano & Inclusão',
        field: 'Educação Física & Paradesporto',
        institution: 'Universidade do Estado do Pará (UEPA)',
        period: '2025 - 2027 (Em Andamento)',
        status: 'in_progress',
        description: 'Pesquisa focada em biomarcadores de fadiga e adaptação neuromuscular em atletas de Para-Jiu-Jitsu de alto rendimento.'
      },
      {
        id: 'edu-2',
        degree: 'Especialização / Pós-Graduação em Fisiologia do Exercício & Paradesporto',
        field: 'Ciências da Saúde & Esporte',
        institution: 'Faculdade Estácio de Belém em convênio com CPB',
        period: '2021 - 2022',
        status: 'concluded',
        honors: 'Aprovado com Nota Máxima (10.0)',
        description: 'Monografia: "Estratégias de treinamento de força para paratletas com amputação transtibial unilateral em modalidades de combate".'
      },
      {
        id: 'edu-3',
        degree: 'Bacharelado em Educação Física',
        field: 'Ciências da Atividade Física',
        institution: 'Universidade do Estado do Pará (UEPA)',
        period: '2015 - 2019',
        status: 'concluded',
        honors: 'Láurea Acadêmica de Desempenho',
        description: 'Formação com ênfase em biomecânica, anatomia funcional, esportes adaptados e primeiros socorros.'
      }
    ],
    certifications: [
      {
        id: 'cert-1',
        title: 'Certificação Internacional de Classificação Funcional Paradesportiva',
        institution: 'Comitê Paralímpico Brasileiro (CPB) & IPC',
        workload: '120 horas',
        year: '2024',
        credentialCode: 'CPB-CF-2024-8849',
        validUntil: 'Dez/2028',
        category: 'sports'
      },
      {
        id: 'cert-2',
        title: 'Suporte Básico de Vida (BLS) & Primeiros Socorros no Esporte',
        institution: 'Cruz Vermelha Brasileira & American Heart Association',
        workload: '40 horas',
        year: '2025',
        credentialCode: 'AHA-BLS-PA-9941',
        validUntil: 'Fev/2027',
        category: 'health'
      },
      {
        id: 'cert-3',
        title: 'Gestão, Arbitragem & Regras de Lutas Adaptadas',
        institution: 'Federação Paraense de Lutas (FPLP) & CBJJD',
        workload: '60 horas',
        year: '2023',
        credentialCode: 'FPLP-ARB-2023-042',
        category: 'management'
      },
      {
        id: 'cert-4',
        title: 'Acessibilidade, Tecnologias Assistivas e Ergonomia no Treinamento',
        institution: 'Secretaria de Estado de Esporte e Lazer (SEEL/PA)',
        workload: '80 horas',
        year: '2024',
        credentialCode: 'SEEL-ACES-2024-118',
        category: 'accessibility'
      },
      {
        id: 'cert-5',
        title: 'Metodologia do Ensino de Lutas e Inclusão para PCDs',
        institution: 'Conselho Regional de Educação Física (CREF8/PA)',
        workload: '45 horas',
        year: '2023',
        category: 'sports'
      },
      {
        id: 'cert-6',
        title: 'Nutrição Esportiva e Periodização de Suplementação no Paradesporto',
        institution: 'Instituto Brasileiro de Nutrição e Esporte (IBNE)',
        workload: '50 horas',
        year: '2024',
        category: 'health'
      }
    ],
    experience: [
      {
        id: 'exp-1',
        role: 'Coordenador Técnico de Paradesporto',
        company: 'Instituto Pará Campeão',
        location: 'Belém / PA',
        period: '2022 - Atual (4 anos)',
        current: true,
        employmentType: 'Contrato CLT',
        description: 'Coordenação técnica de projetos paradesportivos estaduais em parceria com a SEEL e federações esportivas.',
        responsibilities: [
          'Supervisão da equipe técnica de preparadores físicos e fisioterapeutas',
          'Elaboração de programas de captação e desenvolvimento de novos talentos paratletas',
          'Gestão de laudos de classificação funcional e documentação técnica para editais de fomento'
        ]
      },
      {
        id: 'exp-2',
        role: 'Personal Trainer & Especialista em Treinamento Funcional',
        company: 'Academia BioSport Prime',
        location: 'Belém / PA (Marco)',
        period: '2020 - Atual (6 anos)',
        current: true,
        employmentType: 'Prestação de Serviços Autônomos',
        description: 'Atendimento personalizado a alunos com e sem deficiência, atletas amadores e pessoas em processo de reabilitação física.',
        responsibilities: [
          'Avaliação física completa com bioimpedância e análise postural',
          'Planejamento de treinos hipertróficos, funcionais e corretivos',
          'Acompanhamento postural e mobilidade específica para usuários de próteses e órteses'
        ]
      },
      {
        id: 'exp-3',
        role: 'Preparador Físico de Judô e Jiu-Jitsu Adaptado',
        company: 'UEPA Paradesporto / Centro de Treinamento Marajó Fight',
        location: 'Belém / PA',
        period: '2019 - 2022 (3 anos)',
        current: false,
        employmentType: 'Contrato Institucional',
        description: 'Preparação física de paratletas para competições regionais e nacionais da FPLP e CPB.',
        responsibilities: [
          'Periodização anual de condicionamento metabólico e de potência muscular',
          'Prevenção de lesões articulares e acompanhamento pré-pesagem'
        ]
      }
    ],
    socialInitiatives: [
      {
        title: 'Tatame Acessível Pará',
        role: 'Fundador & Coordenador Geral',
        organization: 'Associação Paradesportiva da Amazônia & FPLP',
        beneficiaries: '+60 crianças e jovens com deficiência atendidos semanalmente',
        description: 'Aulas gratuitas de Jiu-Jitsu e Karatê adaptado, promovendo inclusão social, desenvolvimento motor, autoestima e cidadania nas periferias de Belém.'
      },
      {
        title: 'Ciclo de Palestras: "Superação & Alta Performance"',
        role: 'Palestrante Voluntário',
        organization: 'Escolas Públicas do Estado do Pará (SEDUC/SEEL)',
        beneficiaries: '+1.500 estudantes impactados em 2024/2025',
        description: 'Palestras educativas demonstrando o potencial transformador do paradesporto e conscientização contra o preconceito capacitista.'
      }
    ],
    hardSkills: [
      'Prescrição de Treino Adaptado',
      'Avaliação Biomecânica',
      'Classificação Funcional CPB',
      'Suporte Básico de Vida (BLS)',
      'Periodização de Cargas de Treino',
      'Nutrição Esportiva Básica',
      'Análise em Cinesiologia'
    ],
    softSkills: [
      'Liderança e Mentoria',
      'Comunicação Inclusiva',
      'Resolução de Problemas',
      'Trabalho em Equipe Interdisciplinar',
      'Empatia e Acolhimento',
      'Gestão de Crises em Competições'
    ],
    languages: [
      { language: 'Português', level: 'Nativo' },
      { language: 'LIBRAS (Língua Brasileira de Sinais)', level: 'Intermediário / Comunicativo' },
      { language: 'Inglês Técnico Esportivo', level: 'Intermediário' }
    ]
  },
  
  stats: {
    totalFights: 32,
    victories: 28,
    losses: 4,
    winRate: '87.5%',
    goldMedals: 6,
    silverMedals: 2,
    bronzeMedals: 1
  },

  rankings: [
    {
      id: 'rk-1',
      modality: 'Para-Jiu-Jitsu',
      division: 'Faixa Marrom / Adulto Leve (-76kg) • Classe PJ2',
      position: 1,
      points: 2850,
      season: 'Temporada 2026 • 4 Etapas Computadas'
    },
    {
      id: 'rk-2',
      modality: 'Para-Karatê',
      division: 'Kata Sênior Masculino • Classe K30',
      position: 3,
      points: 1920,
      season: 'Temporada 2026 • 3 Etapas Computadas'
    },
    {
      id: 'rk-3',
      modality: 'Para-Wrestling',
      division: 'Estilo Livre Adaptado - Até 74kg • Classe PW',
      position: 2,
      points: 1450,
      season: 'Temporada 2026 • 2 Etapas Computadas'
    }
  ],
  
  modalities: [
    {
      id: 'mod-1',
      name: 'Para-Jiu-Jitsu',
      isPara: true,
      category: 'Paratleta Adulto / Leve (-76kg)',
      beltOrGrade: 'Faixa Marrom (2º Grau)',
      rankPosition: 1,
      totalPoints: 2850,
      functionalClass: 'Classe PJ2 (Deficiência em Membro Inferior)',
      classStatus: 'confirmed',
      academy: 'CT Marajó Fight / Team Belém',
      coach: 'Rodrigo Santos',
      rankingHistory: [
        { date: 'Fev/2026', points: 2850, position: 1, event: 'Belém Open Para-Jiu-Jitsu 2026' },
        { date: 'Dez/2025', points: 2700, position: 1, event: 'Copa dos Campeões do Norte' },
        { date: 'Out/2025', points: 2450, position: 2, event: 'Campeonato Paraense FPLP 2025' },
        { date: 'Ago/2025', points: 2100, position: 2, event: 'Circuito Amazônico de Lutas' },
      ]
    },
    {
      id: 'mod-2',
      name: 'Para-Karatê',
      isPara: true,
      category: 'Kata Sênior Masculino K30',
      beltOrGrade: 'Faixa Preta (1º Dan - CBK / WKF)',
      rankPosition: 3,
      totalPoints: 1920,
      functionalClass: 'Classe K30 (Cadeirante / Mobilidade Reduzida)',
      classStatus: 'confirmed',
      academy: 'Associação Paraense de Karatê Tradicional',
      coach: 'Sensei Yoshio Tanaka',
      rankingHistory: [
        { date: 'Jan/2026', points: 1920, position: 3, event: 'Troféu Estação das Docas de Karatê' },
        { date: 'Nov/2025', points: 1750, position: 3, event: 'Open Norte de Para-Karatê' },
        { date: 'Set/2025', points: 1500, position: 4, event: 'Estadual Paraense de Karatê' },
      ]
    },
    {
      id: 'mod-3',
      name: 'Para-Wrestling / Luta Olímpica Adaptada',
      isPara: true,
      category: 'Estilo Livre Adaptado - Até 74kg',
      beltOrGrade: 'Atleta Graduado Classe A',
      rankPosition: 2,
      totalPoints: 1450,
      functionalClass: 'Classe PW-Lower Limb',
      classStatus: 'review',
      academy: 'Clube do Remo / Lutas Olímpicas',
      coach: 'Prof. Antônio Carlos Lima',
      rankingHistory: [
        { date: 'Jan/2026', points: 1450, position: 2, event: 'Desafio Guajará de Luta Olímpica' },
        { date: 'Dez/2025', points: 1300, position: 2, event: 'Seletiva Norte de Wrestling' },
      ]
    }
  ],

  medals: [
    {
      id: 'm-1',
      title: 'Campeão da Categoria Leve Faixa Marrom',
      year: '2026',
      type: 'gold',
      category: 'Para-Jiu-Jitsu / PJ2',
      eventName: 'Belém International Pro Para-Jiu-Jitsu 2026',
      modality: 'Para-Jiu-Jitsu',
      location: 'Arena Guilherme Paraense (Mangueirinho), Belém - PA'
    },
    {
      id: 'm-2',
      title: 'Medalha de Ouro - Circuito Paraense FPLP',
      year: '2025',
      type: 'gold',
      category: 'Para-Jiu-Jitsu Adulto',
      eventName: 'Campeonato Estadual Oficial FPLP 2025',
      modality: 'Para-Jiu-Jitsu',
      location: 'Hangar Centro de Convenções, Belém - PA'
    },
    {
      id: 'm-3',
      title: 'Medalha de Prata - Regional Norte',
      year: '2025',
      type: 'silver',
      category: 'Kata Individual K30',
      eventName: 'Copa Norte-Nordeste de Para-Karatê',
      modality: 'Para-Karatê',
      location: 'Ginásio do SESI, Ananindeua - PA'
    },
    {
      id: 'm-4',
      title: 'Medalha de Bronze - Nacional Interclubes',
      year: '2025',
      type: 'bronze',
      category: 'Para-Wrestling 74kg',
      eventName: 'Campeonato Brasileiro Interfederações de Paradesporto',
      modality: 'Para-Wrestling',
      location: 'São Paulo - SP'
    },
    {
      id: 'm-5',
      title: 'Campeão da Copa Amazônia de Lutas',
      year: '2024',
      type: 'gold',
      category: 'Para-Jiu-Jitsu Absoluto',
      eventName: 'Copa Amazônia de Artes Marciais Inclusivas',
      modality: 'Para-Jiu-Jitsu',
      location: 'Santarém - PA'
    }
  ],

  documents: [
    {
      id: 'doc-1',
      title: 'Laudo de Classificação Funcional Oficial FPLP / CPB',
      category: 'Laudo de Classificação',
      status: 'approved',
      issueDate: '15/01/2025',
      expiryDate: '15/01/2028 (Permanente)',
      crmOrDoctor: 'Dra. Camila Vasconcelos - CRM/PA 8920 (Classificadora CPB)',
      fileSize: '2.4 MB PDF'
    },
    {
      id: 'doc-2',
      title: 'Atestado Médico de Aptidão Física de Alto Rendimento',
      category: 'Atestado de Aptidão',
      status: 'approved',
      issueDate: '10/01/2026',
      expiryDate: '10/01/2027',
      crmOrDoctor: 'Dr. Fernando Siqueira - CRM/PA 6712 (Médico do Esporte)',
      fileSize: '1.1 MB PDF'
    },
    {
      id: 'doc-3',
      title: 'Eletrocardiograma & Avaliação Ergométrica Cardiológica',
      category: 'Exame Cardiológico',
      status: 'approved',
      issueDate: '08/01/2026',
      expiryDate: '08/01/2027',
      crmOrDoctor: 'Cardiocentro Belém - Dr. Márcio Queiroz CRM/PA 4510',
      fileSize: '3.8 MB PDF'
    },
    {
      id: 'doc-4',
      title: 'Termo de Responsabilidade & Isenção de Risco Temporada 2026',
      category: 'Termo de Responsabilidade',
      status: 'approved',
      issueDate: '02/01/2026',
      expiryDate: '31/12/2026',
      crmOrDoctor: 'FPLP Secretaria Geral - Protocolo Digital #99281',
      fileSize: '850 KB PDF'
    }
  ],

  emergencyInfo: {
    mobilityType: 'Uso de Prótese Esportiva Transtibial / Cadeira de Rodas Manual para locomoção longa distância',
    requiresGuideOrStaff: true,
    guideDetails: 'Necessita de apoio de staff/guia no acesso à área de aquecimento e transporte de equipamentos entre tatames.',
    bloodType: 'O+ (Positivo)',
    allergies: ['Dipirona', 'Anti-inflamatórios não esteroides (AINEs)'],
    medications: ['Nenhum de uso contínuo (Em conformidade com regras WADA/ABCD Antidoping)'],
    emergencyContactName: 'Dra. Marcela Albuquerque da Silva',
    emergencyContactRelation: 'Esposa / Médica',
    emergencyContactPhone: '(91) 98877-3311',
    secondaryContactPhone: '(91) 3244-9988 (Residencial)',
    healthInsurance: 'Unimed Belém - Plano Nacional VIP (Matrícula: 0984712003)',
    hospitalPreference: 'Hospital Porto Dias / Pronto Socorro Municipal de Belém'
  },

  events: [
    {
      id: 'ev-1',
      title: '1ª Etapa do Campeonato Paraense de Para-Jiu-Jitsu 2026',
      date: '28 de Março de 2026',
      registrationDeadline: '20 de Março de 2026',
      location: 'Arena Guilherme Paraense (Mangueirinho), Belém - PA',
      modality: 'Para-Jiu-Jitsu',
      category: 'Faixa Marrom / Adulto Leve (-76kg)',
      status: 'registered',
      entryFee: 120.00,
      rankingPointsWeight: 1000,
      result: 'Inscrição Confirmada • Chave 01'
    },
    {
      id: 'ev-2',
      title: 'Grand Prix Amazônia de Para-Karatê & Paradesporto FPLP',
      date: '18 de Abril de 2026',
      registrationDeadline: '10 de Abril de 2026',
      location: 'Hangar Centro de Convenções da Amazônia, Belém - PA',
      modality: 'Para-Karatê',
      category: 'Kata K30 Masculino',
      status: 'open',
      entryFee: 90.00,
      rankingPointsWeight: 800
    },
    {
      id: 'ev-3',
      title: 'Desafio Guajará de Lutas Olímpicas & Para-Wrestling',
      date: '23 de Maio de 2026',
      registrationDeadline: '15 de Maio de 2026',
      location: 'Ginásio da UEPA - Campus III (Educação Física), Belém - PA',
      modality: 'Para-Wrestling',
      category: 'Estilo Livre Adaptado 74kg',
      status: 'open',
      entryFee: 100.00,
      rankingPointsWeight: 600
    },
    {
      id: 'ev-4',
      title: 'Belém International Pro Para-Jiu-Jitsu 2026',
      date: '14 de Fevereiro de 2026',
      registrationDeadline: '05 de Fevereiro de 2026',
      location: 'Arena Guilherme Paraense, Belém - PA',
      modality: 'Para-Jiu-Jitsu',
      category: 'Faixa Marrom / Leve',
      status: 'finished',
      entryFee: 150.00,
      rankingPointsWeight: 1000,
      result: '1º Lugar (Campeão)',
      medalWon: 'gold',
      earnedPoints: 1000
    }
  ],

  transactions: [
    {
      id: 'tx-1',
      description: 'Anuidade Oficial de Paratleta FPLP - Temporada 2026',
      type: 'anuidade',
      amount: 180.00,
      date: '05/01/2026',
      dueDate: '10/01/2026',
      status: 'paid',
      receiptCode: 'REC-2026-FPLP-884920'
    },
    {
      id: 'tx-2',
      description: 'Inscrição 1ª Etapa Paraense Para-Jiu-Jitsu 2026',
      type: 'inscricao',
      amount: 120.00,
      date: '15/02/2026',
      dueDate: '20/03/2026',
      status: 'paid',
      receiptCode: 'REC-2026-FPLP-910443'
    },
    {
      id: 'tx-3',
      description: 'Taxa de Inscrição Grand Prix Amazônia de Para-Karatê',
      type: 'inscricao',
      amount: 90.00,
      date: '28/02/2026',
      dueDate: '10/04/2026',
      status: 'pending',
      pixQrCode: '00020126580014BR.GOV.BCB.PIX0136fplp-pagamentos@fplp.com.br520400005303986540590.005802BR5925FEDERACAO PARAENSE LUTAS6005BELEM62070503***6304E8A2'
    }
  ],

  sponsorships: [
    {
      id: 'sp-1',
      name: 'Programa Bolsa Talento / Bolsa Atleta Estadual',
      sponsorType: 'Governamental (SEEL)',
      monthlyAmount: 1800.00,
      period: 'Jan/2026 - Dez/2026',
      status: 'active',
      reportingStatus: 'up_to_date',
      nextReportDeadline: '15/04/2026 (Prestação Trimestral)'
    },
    {
      id: 'sp-2',
      name: 'Açaí Guerreiro do Norte & Nutrição Esportiva',
      sponsorType: 'Privado',
      monthlyAmount: 850.00,
      period: 'Mar/2025 - Mar/2026',
      status: 'active',
      reportingStatus: 'up_to_date',
      nextReportDeadline: '30/03/2026'
    }
  ],

  notifications: [
    {
      id: 'notif-1',
      title: 'Liderança Mantida no Ranking Estadual FPLP!',
      message: 'Parabéns! Com a vitória no Belém International Pro, você consolidou a 1ª posição com 2.850 pontos no Para-Jiu-Jitsu.',
      timestamp: 'Há 2 horas',
      read: false,
      type: 'ranking'
    },
    {
      id: 'notif-2',
      title: 'Inscrição Confirmada: 1ª Etapa Paraense 2026',
      message: 'Sua inscrição na categoria Faixa Marrom Leve foi validada com sucesso. Atestado médico checado e aprovado.',
      timestamp: 'Ontem às 16:40',
      read: false,
      type: 'event'
    },
    {
      id: 'notif-3',
      title: 'Convocação para Treino Integrado de Seleção Paraense',
      message: 'Você foi convocado pela coordenação técnica para o treinamento de campo preparatório no Ginásio da UEPA no dia 15/03.',
      timestamp: '2 dias atrás',
      read: true,
      type: 'system'
    },
    {
      id: 'notif-4',
      title: 'Documento Validado pelo Departamento Médico',
      message: 'Seu Atestado Médico de Alto Rendimento 2026 foi aprovado pelo Dr. Fernando Siqueira (CRM/PA).',
      timestamp: '5 dias atrás',
      read: true,
      type: 'document'
    }
  ]
};

export const MOCK_SUPPORT_MESSAGES: SupportChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'Coordenação de Classificação Funcional FPLP',
    senderRole: 'Dra. Camila Vasconcelos',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    text: 'Olá, Lucas! Informamos que seu laudo de classificação funcional para a classe PJ2 foi renovado no sistema nacional do CPB e está vigente de forma definitiva.',
    timestamp: 'Hoje às 09:15',
    isAthlete: false,
    department: 'Depto. Médico e Classificação'
  },
  {
    id: 'msg-2',
    sender: 'Lucas Gabriel da Silva',
    senderRole: 'Paratleta Filiado #0847',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    text: 'Excelente notícia, Dra. Camila! Muito obrigado pela agilidade. Já consigo emitir a declaração oficial pela carteira digital para a pesagem do próximo evento?',
    timestamp: 'Hoje às 09:22',
    isAthlete: true,
    department: 'Depto. Médico e Classificação'
  },
  {
    id: 'msg-3',
    sender: 'Coordenação de Classificação Funcional FPLP',
    senderRole: 'Dra. Camila Vasconcelos',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    text: 'Sim, Lucas! O QR Code da sua Carteira Digital já sincronizou com a nossa base de dados oficial. Qualquer mesário ou árbitro da FPLP pode escanear no ato da pesagem para checagem imediata.',
    timestamp: 'Hoje às 09:30',
    isAthlete: false,
    department: 'Depto. Médico e Classificação'
  }
];
