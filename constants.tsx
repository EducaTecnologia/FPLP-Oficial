
import { NavItem, NewsItem, Competition, Modality } from './types';

// Link direto para a logo colorida da FPLP
export const LOGO_URL = "https://lh3.googleusercontent.com/d/1yzWLoH_4j_wpv4UAFfEMDv1Blm19Ww9Q";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', path: '/' },
  { 
    label: 'A Federação', 
    path: '/federacao',
    children: [
      { label: 'História', path: '/federacao#historia' },
      { label: 'Diretoria', path: '/federacao#diretoria' },
      { label: 'Transparência', path: '/federacao#transparencia' },
      { label: 'Paradesporto', path: '/paradesporto' }
    ]
  },
  { 
    label: 'Modalidades', 
    path: '/modalidades'
  },
  { 
    label: 'Competições', 
    path: '/competicoes',
    children: [
      { label: 'Calendário 2026', path: '/competicoes' },
      { label: 'Rankings', path: '/competicoes#rankings' },
      { label: 'Resultados', path: '/competicoes#resultados' }
    ]
  },
  { label: 'Notícias', path: '/noticias' },
  { label: 'Galeria', path: '/galeria' },
  { label: 'Contato', path: '/contato' }
];

export const HERO_SLIDES = [
  {
    id: 1,
    sport: "Karatê",
    title: "Karatê One Premier League Belém 2026",
    description: "A elite do Karatê mundial se reúne na capital paraense para a abertura da temporada oficial da FPLP.",
    image: "https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg",
    link: "/competicoes",
    cta: "LEIA MAIS"
  },
  {
    id: 2,
    sport: "Judô",
    title: "Mundial de Judô Equipes: Desafio em Belém",
    description: "Assista aos melhores judocas em uma competição de alto nível técnico e muita emoção no Hangar.",
    image: "https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png",
    link: "/competicoes",
    cta: "VER DETALHES"
  },
  {
    id: 3,
    sport: "Jiu-Jitsu",
    title: "Grand Slam de Jiu-Jitsu 2026",
    description: "A força da arte suave paraense em um evento internacional imperdível com os melhores do estado.",
    image: "https://odia.ig.com.br/_midias/jpg/2026/07/13/1200x750/1_foto_1-39047589.jpg",
    link: "/competicoes",
    cta: "INSCREVA-SE"
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Karatê One Premier League 2026 abre temporada em Belém',
    excerpt: 'Atletas de todo o mundo se preparam para a maior competição de Karatê já vista na região Norte.',
    content: `A Federação Paraense de Lutas e Paradesportos (FPLP) confirma a realização histórica da Karatê One Premier League 2026 na Arena Guilherme Paraense (Mangueirinho), em Belém. O evento reunirá mais de 800 atletas de 32 países em disputas de alto nível técnico nas modalidades Kata e Kumite individual e por equipes.

### Estrutura Internacional de Tatames
A organização do evento contará com tatames oficiais homologados pela World Karate Federation (WKF) e transmissão ao vivo para mais de 50 países. A arena receberá atletas olímpicos e mundiais, além da forte delegação paraense que conquistou vagas na seletiva estadual.

> "Belém entra em definitivo no mapa mundial das grandes competições de artes marciais. Nossos atletas terão a chance de lutar em casa com apoio da torcida paraense e somar pontos preciosos no ranking internacional." — Diretoria Técnica da FPLP.

### Acessibilidade e Parakaratê em Destaque
Um dos momentos mais esperados será o torneio de Parakaratê, com categorias dedicadas para atletas em cadeira de rodas, deficientes visuais e atletas com deficiência intelectual. A FPLP preparou acessibilidade completa, intérpretes de Libras e suporte médico especializado.

### Retirada de Ingressos e Credenciamento
O credenciamento de técnicos e atletas inicia nesta quinta-feira na sede da FPLP. A entrada para o público geral será mediante doação de 1kg de alimento não perecível destinado a instituições sociais de Belém e Ananindeua.`,
    author: 'Assessoria de Imprensa FPLP',
    readTime: '4 min',
    tags: ['Karatê', 'PremierLeague', 'Belém', 'WKF', 'Mangueirinho'],
    featured: true,
    date: '16/01/2026',
    category: 'Karatê One Premier League',
    imageUrl: 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg'
  },
  {
    id: '2',
    title: 'FPLP realiza encontro com técnicos para temporada 2026',
    excerpt: 'Evento visa alinhar as novas diretrizes técnicas e de arbitragem para o ciclo esportivo atual.',
    content: `Com a presença de mais de 120 professores, mestres e técnicos das cinco modalidades filiadas à FPLP, foi realizado no auditório do Hangar Centro de Convenções o Congresso Técnico Anual 2026.

### Novas Regras de Arbitragem e Segurança
O encontro abordou as atualizações dos livros de regras da Confederação Brasileira de Judô (CBJ), Confederação Brasileira de Karatê (CBK) e Confederação Brasileira de Wrestling (CBW). Foram detalhados os protocolos de concussão e segurança preventiva nos combates.

> "A qualificação contínua dos nossos treinadores garante que os atletas da base até a categoria master treinem sob padrões modernos e seguros." — Coordenação de Arbitragem.

### Digitalização e Carteira do Atleta
Durante o congresso, foi lançada oficialmente a nova Área do Atleta e Paratleta Digital, que possibilita inscrições em 1 clique, validação de exames médicos e acompanhamento em tempo real do ranking estadual.`,
    author: 'Diretoria de Arbitragem',
    readTime: '3 min',
    tags: ['Capacitação', 'Congresso', 'Técnicos', 'Arbitragem'],
    featured: true,
    date: '14/01/2026',
    category: 'Institucional',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Governo do Pará recebe presidente da FPLP para novos projetos',
    excerpt: 'Parceria visa o fomento de novos centros de treinamento de lutas e paradesporto em todo o estado.',
    content: `Em audiência oficial no Palácio do Governo em Belém, o Presidente da FPLP reuniu-se com a cúpula da Secretaria de Estado de Esporte e Lazer (SEEL) para alinhar a expansão do programa "Lutas pela Cidadania".

### Centros de Treinamento Regionalizados
O projeto prevê a instalação de polos de treinamento equipados em municípios estratégicos: Marabá, Santarém, Parauapebas, Castanhal e Soure no Arquipélago do Marajó. Cada centro receberá tatames olímpicos, sacos de pancada e kits de proteção.

### Bolsa Atleta e Incentivo aos Paratletas
Também foram discutidos os novos editais do Bolsa Talento Estadual com reserva especial de vagas para praticantes de artes marciais e paratletas com classificação funcional comprovada pela junta da FPLP.`,
    author: 'Presidência FPLP',
    readTime: '3 min',
    tags: ['GovernoDoPará', 'SEEL', 'BolsaAtleta', 'Cidadania'],
    featured: false,
    date: '13/01/2026',
    category: 'Parceria',
    imageUrl: 'https://www.agenciapara.com.br/midias/2017/grandes/82175_262841.jpg'
  },
  {
    id: '4',
    title: 'Seleção Paraense de Judô se prepara para o Brasileiro',
    excerpt: 'Atletas intensificam treinos no CT da FPLP visando a conquista de medalhas no nacional.',
    content: `A equipe paraense de Judô Sub-18 e Sub-21 realizou no último fim de semana o último simulado de lutas antes do embarque para o Campeonato Brasileiro Interclubes.

### Treinamento Integrado de Força e Estratégia
Sob comando da comissão técnica da FPLP, 28 judocas paraenses participaram de sessões de randori intensivo, preparação física específica e análise de vídeo dos principais adversários dos estados de São Paulo, Rio Grande do Sul e Minas Gerais.

### Apoio Psicológico e Nutricional
A federação disponibilizou equipe multidisciplinar com nutricionistas e psicólogos esportivos para acompanhamento dos atletas durante a fase de corte de peso e concentração pré-competição.`,
    author: 'Assessoria Técnica',
    readTime: '2 min',
    tags: ['Judô', 'SeleçãoParaense', 'Brasileiro', 'AltoRendimento'],
    featured: false,
    date: '10/01/2026',
    category: 'Competição',
    imageUrl: 'https://s2-ge.glbimg.com/3ilbsPi2b5N6X3D61v0R3-4weLU=/0x0:1600x1132/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2024/d/S/UrzVwhT3aB4PGhxVbyEQ/whatsapp-image-2024-04-09-at-15.54.53.jpeg'
  }
];

export const TAB_COMPETITIONS: Record<string, Competition[]> = {
  'Ao Vivo e Próximos': [
    { id: 'c1', title: 'Karatê One-Premier League Belém 2026', date: '23 - 25 Jan 2026', location: 'Belém, Brasil', modality: 'Karatê', status: 'upcoming', image: 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg' },
    { id: 'c2', title: 'Copa Paraense de Judô Kids 2026', date: '10 - 12 Fev 2026', location: 'Ginásio do SESI', modality: 'Judô', status: 'upcoming', image: 'https://attftl.com/wp-content/uploads/2024/05/judo-kids-attftl-nova.jpg' },
    { id: 'c3', title: 'Open Pará de Jiu-Jitsu Profissional', date: '15 - 18 Mar 2026', location: 'Arena Guilherme Paraense', modality: 'Jiu-Jitsu', status: 'upcoming', image: 'https://www.agenciapara.com.br/midias/2017/grandes/488f2051-5d21-41df-a889-1d7a43b891c9.jpg' }
  ],
  'Estaduais': [
    { id: 'e1', title: 'Campeonato Paraense de Karatê - Etapa 1', date: '12 Ago 2026', location: 'Castanhal, PA', modality: 'Karatê', status: 'upcoming', image: 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg' },
    { id: 'e2', title: 'Torneio Estadual de Wrestling', date: '05 Set 2026', location: 'Belém, PA', modality: 'Wrestling', status: 'upcoming', image: 'https://images.unsplash.com/photo-1601581452178-5c62df13e8e2?q=80&w=600&auto=format&fit=crop' }
  ],
  'Karatê 1': [
    { id: 'k1', title: 'Karatê 1 Youth League - Santarém', date: '20 Out 2026', location: 'Santarém, PA', modality: 'Karatê', status: 'upcoming', image: 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=600&auto=format&fit=crop' }
  ],
  'Copas Regionais': [
    { id: 'r1', title: 'Copa Marajó de Lutas', date: '15 Nov 2026', location: 'Soure, PA', modality: 'Multimodalidades', status: 'upcoming', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600&auto=format&fit=crop' }
  ],
  'Paradesporto': [
    { id: 'p1', title: 'Festival de Parajudô e Parakaratê', date: '03 Dez 2026', location: 'Belém, PA', modality: 'Paradesporto', status: 'upcoming', image: 'https://images.unsplash.com/photo-1519766304517-87f88d8d47b7?q=80&w=600&auto=format&fit=crop' }
  ],
  'Outros': [
    { id: 'o1', title: 'Workshop Técnico de Arbitragem', date: '20 Jul 2026', location: 'FPLP Sede', modality: 'Capacitação', status: 'upcoming', image: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=600&auto=format&fit=crop' }
  ]
};

export const MOCK_COMPETITIONS: Competition[] = [
  ...TAB_COMPETITIONS['Ao Vivo e Próximos'],
  ...TAB_COMPETITIONS['Estaduais'],
  ...TAB_COMPETITIONS['Karatê 1'],
  ...TAB_COMPETITIONS['Copas Regionais'],
  ...TAB_COMPETITIONS['Paradesporto'],
  ...TAB_COMPETITIONS['Outros']
];

export const MOCK_VIDEOS = [
  { id: 'v1', num: '1', title: 'Paradesporto: Superação no Pará', thumb: 'https://agenciapara.com.br/midias/2017/grandes/aea77a87-6e6b-4391-be2c-18a26891220e.jpg' },
  { id: 'v2', num: '2', title: 'FPLP Institucional: Resiliência', thumb: 'https://images.unsplash.com/photo-1564415315949-7a0c4c73aab4?auto=format&fit=crop&w=800' },
  { id: 'v3', num: '3', title: 'Melhores Momentos: Copa Judô', thumb: 'https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png' },
  { id: 'v4', num: '4', title: 'Highlights: Karatê Premier League', thumb: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800' }
];

export const MOCK_MODALITIES: Modality[] = [
  {
    id: 'm1',
    name: 'Karatê',
    description: 'Arte marcial japonesa focada em golpes de impacto e autodefesa.',
    imageUrl: 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg',
    isPara: true
  },
  {
    id: 'm2',
    name: 'Judô',
    description: 'A arte do caminho suave, focada em projeções e controle no solo.',
    imageUrl: 'https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png',
    isPara: true
  },
  {
    id: 'm3',
    name: 'Jiu-Jitsu',
    description: 'Especializada em técnicas de solo e finalizações eficientes.',
    imageUrl: 'https://odia.ig.com.br/_midias/jpg/2026/07/13/1200x750/1_foto_1-39047589.jpg',
    isPara: true
  },
  {
    id: 'm4',
    name: 'Boxe',
    description: 'Nobre arte focada em golpes de punho, agilidade e estratégia de ringue.',
    imageUrl: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80',
    isPara: false
  },
  {
    id: 'm5',
    name: 'Wrestling',
    description: 'Luta olímpica focada em quedas explosivas, pegadas e controle corporal.',
    imageUrl: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1200&q=80',
    isPara: true
  }
];

export const MOCK_GALLERY: { id: string; type: 'photo' | 'video'; url: string; title: string }[] = [
  { id: 'g1', type: 'photo', url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200', title: 'Final Masculina Karatê' },
  { id: 'g2', type: 'photo', url: 'https://images.unsplash.com/photo-1552072047-399363238d71?auto=format&fit=crop&w=1200', title: 'Treinamento de Base em Belém' },
  { id: 'g3', type: 'photo', url: 'https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png', title: 'Pódio do Judô Feminino' },
  { id: 'g4', type: 'photo', url: 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=1200', title: 'Destaques Wrestling PA' },
  { id: 'g5', type: 'photo', url: 'https://images.unsplash.com/photo-1552072047-399363238d71?auto=format&fit=crop&w=1200', title: 'Abertura Premier League' },
  { id: 'g6', type: 'photo', url: 'https://images.unsplash.com/photo-1599058917233-3583e71f2a3c?auto=format&fit=crop&w=1200', title: 'Congresso de Técnicos 2026' },
  { id: 'g7', type: 'photo', url: 'https://images.unsplash.com/photo-1517438476312-10d79c67750d?auto=format&fit=crop&w=1200', title: 'Inauguração Novo Dojo' },
  { id: 'g8', type: 'photo', url: 'https://images.unsplash.com/photo-1564415315949-7a0c4c73aab4?auto=format&fit=crop&w=1200', title: 'Campeonato Estadual 2026' },
  { id: 'g9', type: 'photo', url: 'https://images.unsplash.com/photo-1509190153840-6949f3278250?auto=format&fit=crop&w=1200', title: 'Seletiva Regional Norte' }
];

export const PARTNER_LOGOS = [
  { name: 'Nike', url: 'https://logodownload.org/wp-content/uploads/2014/04/nike-logo-8.png', link: 'https://www.nike.com.br' },
  { name: 'Evolve', url: 'https://evolvetech.eco.br/assets/images/logo-black.png', link: 'https://evolvetech.eco.br' },
  { name: 'Hydro', url: 'https://abraceel.com.br/wp-content/uploads/2019/07/hydro_logo_vertical_black-300x212.png', link: 'https://www.hydro.com' },
  { name: 'Vale', url: 'https://logodownload.org/wp-content/uploads/2014/05/vale-logo-8.png', link: 'https://www.vale.com' },
  { name: 'Governo do Pará / SEEL', url: 'https://images.seeklogo.com/logo-png/50/2/goveno-do-para-logo-png_seeklogo-507507.png', link: 'https://www.pa.gov.br' },
  { name: 'Sesc-PA', url: 'https://www.sescpb.com.br/wp-content/uploads/2021/03/cropped-logo-sesc.png', link: 'https://sesc-pa.com.br' }
];

export const USEFUL_LINKS_LOGOS = [
  { name: 'COB', url: 'https://cbgolfe.com.br/wp-content/uploads/2021/09/Nova_logo_COB_horizontal-1-_1617112212.png', link: 'https://www.cob.org.br' },
  { name: 'WKF', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/World_Karate_Federation_logo.svg/330px-World_Karate_Federation_logo.svg.png', link: 'https://www.wkf.net' },
  { name: 'WADA', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/World_Anti-Doping_Agency_Logo_2024.svg/3840px-World_Anti-Doping_Agency_Logo_2024.svg.png', link: 'https://www.wada-ama.org' },
  { name: 'CBJJ', url: 'https://fjjgo.com.br/wp-content/uploads/2018/08/cbjj-logo-oficial.png', link: 'https://cbjj.com.br' }
];
