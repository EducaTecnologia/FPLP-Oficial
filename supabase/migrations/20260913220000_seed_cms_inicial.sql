-- Seed CMS inicial FPLP (idempotente)
-- Fonte: constants.tsx + INITIAL_* do AdminDataContext
-- Estratégia: limpa tabelas de lista e reinsere; singletons via UPDATE

-- =============================================================================
-- A) Singletons
-- =============================================================================
UPDATE configuracoes_plataforma SET
  nome_federacao = 'Federação Paraense de Lutas e Paradesportos',
  razao_social = 'Federação Paraense de Lutas e Paradesportos - FPLP',
  cnpj = '04.892.311/0001-45',
  nome_presidente = 'Dr. Roberto Magalhães Santos',
  email_oficial = 'contato@fplp.com.br',
  email_filiacao = 'filiacao@fplp.com.br',
  telefone_oficial = '(91) 3222-1234',
  whatsapp_oficial = '(91) 98123-4567',
  endereco_sede = 'Av. Magalhães Barata, 1234 - Nazaré, Belém - PA, CEP 66060-281',
  ano_temporada = 2026,
  anuidade_padrao = 120,
  anuidade_paratleta = 60,
  anuidade_entidade = 450,
  pix_chave = '04.892.311/0001-45',
  pix_tipo_chave = 'CNPJ',
  pix_recebedor = 'Federação Paraense de Lutas e Paradesportos',
  pix_banco = 'Banco do Estado do Pará (Banpará) - Agência 0019',
  validade_laudo_meses = 12,
  exigir_validacao_crm = true,
  auto_aprovar_filiacoes = false,
  habilitar_whatsapp_flutuante = true,
  whatsapp_flutuante_numero = '5591981234567',
  whatsapp_flutuante_mensagem = 'Olá! Vim pelo Portal FPLP e gostaria de informações sobre o paradesporto e competições.',
  emails_alerta = 'presidencia@fplp.com.br, secretaria@fplp.com.br'
WHERE id = 1;

UPDATE contatos_config SET
  telefone1 = '(91) 3222-1234',
  telefone2 = '(91) 98123-4567',
  email_contato = 'contato@fplp.com.br',
  email_filiacao = 'filiacao@fplp.com.br',
  email_ouvidoria = 'ouvidoria@fplp.com.br',
  endereco_rua = 'Av. Magalhães Barata, 1234',
  endereco_bairro = 'Nazaré',
  endereco_cidade_uf_cep = 'Belém, Pará - CEP 66060-281',
  horario_atendimento = 'Segunda a Sexta, das 08h às 18h'
WHERE id = 1;

UPDATE federacao_conteudo SET
  historia_titulo = 'Nossa História',
  historia_texto1 = 'A Federação Paraense de Lutas e Paradesportos (FPLP) é a entidade máxima de administração de modalidades de luta e atividades paradesportivas vinculadas no estado do Pará.',
  historia_texto2 = 'Fundada para organizar e promover o esporte de combate, a FPLP atua na regulamentação de competições, capacitação de profissionais e representação de atletas paraenses nos cenários nacional e internacional com inclusão total.',
  historia_imagem = 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800',
  etica_texto = 'Canal independente para recebimento de denúncias, solicitações de compliance ou sugestões sobre a conduta ética da federação.',
  etica_email = 'ouvidoria@fplp.com.br'
WHERE id = 1;

-- =============================================================================
-- B) Home
-- =============================================================================
DELETE FROM banners_home;
INSERT INTO banners_home (esporte, titulo, descricao, imagem, link, cta, ativo, ordem) VALUES
('Karatê', 'Karatê One Premier League Belém 2026', 'A elite do Karatê mundial se reúne na capital paraense para a abertura da temporada oficial da FPLP.', 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg', '/competicoes', 'LEIA MAIS', true, 0),
('Judô', 'Mundial de Judô Equipes: Desafio em Belém', 'Assista aos melhores judocas em uma competição de alto nível técnico e muita emoção no Hangar.', 'https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png', '/competicoes', 'VER DETALHES', true, 1),
('Jiu-Jitsu', 'Grand Slam de Jiu-Jitsu 2026', 'A força da arte suave paraense em um evento internacional imperdível com os melhores do estado.', 'https://odia.ig.com.br/_midias/jpg/2026/07/13/1200x750/1_foto_1-39047589.jpg', '/competicoes', 'INSCREVA-SE', true, 2);

DELETE FROM videos_home;
INSERT INTO videos_home (numero, titulo, thumb, video_url, canal, ativo, ordem) VALUES
('1', 'Paradesporto: Superação no Pará', 'https://agenciapara.com.br/midias/2017/grandes/aea77a87-6e6b-4391-be2c-18a26891220e.jpg', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'TV FPLP', true, 0),
('2', 'FPLP Institucional: Resiliência', 'https://images.unsplash.com/photo-1564415315949-7a0c4c73aab4?auto=format&fit=crop&w=800', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'TV FPLP', true, 1),
('3', 'Melhores Momentos: Copa Judô', 'https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'TV FPLP', true, 2),
('4', 'Highlights: Karatê Premier League', 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'TV FPLP', true, 3);

DELETE FROM parceiros;
INSERT INTO parceiros (nome, url_logo, categoria, link, ativo, ordem) VALUES
('Nike', 'https://logodownload.org/wp-content/uploads/2014/04/nike-logo-8.png', 'sponsor', 'https://www.nike.com.br', true, 0),
('Evolve', 'https://evolvetech.eco.br/assets/images/logo-black.png', 'sponsor', 'https://evolvetech.eco.br', true, 1),
('Hydro', 'https://abraceel.com.br/wp-content/uploads/2019/07/hydro_logo_vertical_black-300x212.png', 'sponsor', 'https://www.hydro.com', true, 2),
('Vale', 'https://logodownload.org/wp-content/uploads/2014/05/vale-logo-8.png', 'sponsor', 'https://www.vale.com', true, 3),
('Governo do Pará / SEEL', 'https://images.seeklogo.com/logo-png/50/2/goveno-do-para-logo-png_seeklogo-507507.png', 'sponsor', 'https://www.pa.gov.br', true, 4),
('Sesc-PA', 'https://www.sescpb.com.br/wp-content/uploads/2021/03/cropped-logo-sesc.png', 'sponsor', 'https://sesc-pa.com.br', true, 5),
('COB', 'https://cbgolfe.com.br/wp-content/uploads/2021/09/Nova_logo_COB_horizontal-1-_1617112212.png', 'useful', 'https://www.cob.org.br', true, 6),
('WKF', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/World_Karate_Federation_logo.svg/330px-World_Karate_Federation_logo.svg.png', 'useful', 'https://www.wkf.net', true, 7),
('WADA', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/World_Anti-Doping_Agency_Logo_2024.svg/3840px-World_Anti-Doping_Agency_Logo_2024.svg.png', 'useful', 'https://www.wada-ama.org', true, 8),
('CBJJ', 'https://fjjgo.com.br/wp-content/uploads/2018/08/cbjj-logo-oficial.png', 'useful', 'https://cbjj.com.br', true, 9);

-- =============================================================================
-- C) Editorial
-- =============================================================================
DELETE FROM modalidades;
INSERT INTO modalidades (nome, descricao, imagem_url, eh_para, ordem) VALUES
('Karatê', 'Arte marcial japonesa focada em golpes de impacto e autodefesa.', 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg', true, 0),
('Judô', 'A arte do caminho suave, focada em projeções e controle no solo.', 'https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png', true, 1),
('Jiu-Jitsu', 'Especializada em técnicas de solo e finalizações eficientes.', 'https://odia.ig.com.br/_midias/jpg/2026/07/13/1200x750/1_foto_1-39047589.jpg', true, 2),
('Boxe', 'Nobre arte focada em golpes de punho, agilidade e estratégia de ringue.', 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80', false, 3),
('Wrestling', 'Luta olímpica focada em quedas explosivas, pegadas e controle corporal.', 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1200&q=80', true, 4);

DELETE FROM competicoes;
INSERT INTO competicoes (titulo, data_evento, local, modalidade, status, imagem) VALUES
('Karatê One-Premier League Belém 2026', '23 - 25 Jan 2026', 'Belém, Brasil', 'Karatê', 'upcoming', 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg'),
('Copa Paraense de Judô Kids 2026', '10 - 12 Fev 2026', 'Ginásio do SESI', 'Judô', 'upcoming', 'https://attftl.com/wp-content/uploads/2024/05/judo-kids-attftl-nova.jpg'),
('Open Pará de Jiu-Jitsu Profissional', '15 - 18 Mar 2026', 'Arena Guilherme Paraense', 'Jiu-Jitsu', 'upcoming', 'https://www.agenciapara.com.br/midias/2017/grandes/488f2051-5d21-41df-a889-1d7a43b891c9.jpg'),
('Campeonato Paraense de Karatê - Etapa 1', '12 Ago 2026', 'Castanhal, PA', 'Karatê', 'upcoming', 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg'),
('Torneio Estadual de Wrestling', '05 Set 2026', 'Belém, PA', 'Wrestling', 'upcoming', 'https://images.unsplash.com/photo-1601581452178-5c62df13e8e2?q=80&w=600&auto=format&fit=crop'),
('Karatê 1 Youth League - Santarém', '20 Out 2026', 'Santarém, PA', 'Karatê', 'upcoming', 'https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=600&auto=format&fit=crop'),
('Copa Marajó de Lutas', '15 Nov 2026', 'Soure, PA', 'Multimodalidades', 'upcoming', 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600&auto=format&fit=crop'),
('Festival de Parajudô e Parakaratê', '03 Dez 2026', 'Belém, PA', 'Paradesporto', 'upcoming', 'https://images.unsplash.com/photo-1519766304517-87f88d8d47b7?q=80&w=600&auto=format&fit=crop'),
('Workshop Técnico de Arbitragem', '20 Jul 2026', 'FPLP Sede', 'Capacitação', 'upcoming', 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=600&auto=format&fit=crop');

DELETE FROM noticias;
INSERT INTO noticias (titulo, resumo, conteudo, autor, tempo_leitura, tags, destaque, data_publicacao, categoria, imagem_url) VALUES
(
  'Karatê One Premier League 2026 abre temporada em Belém',
  'Atletas de todo o mundo se preparam para a maior competição de Karatê já vista na região Norte.',
  $n1$A Federação Paraense de Lutas e Paradesportos (FPLP) confirma a realização histórica da Karatê One Premier League 2026 na Arena Guilherme Paraense (Mangueirinho), em Belém. O evento reunirá mais de 800 atletas de 32 países em disputas de alto nível técnico nas modalidades Kata e Kumite individual e por equipes.

### Estrutura Internacional de Tatames
A organização do evento contará com tatames oficiais homologados pela World Karate Federation (WKF) e transmissão ao vivo para mais de 50 países.

### Acessibilidade e Parakaratê em Destaque
Um dos momentos mais esperados será o torneio de Parakaratê, com categorias dedicadas para atletas em cadeira de rodas, deficientes visuais e atletas com deficiência intelectual.$n1$,
  'Assessoria de Imprensa FPLP',
  '4 min',
  ARRAY['Karatê','PremierLeague','Belém','WKF','Mangueirinho'],
  true,
  '16/01/2026',
  'Karatê One Premier League',
  'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg'
),
(
  'FPLP realiza encontro com técnicos para temporada 2026',
  'Evento visa alinhar as novas diretrizes técnicas e de arbitragem para o ciclo esportivo atual.',
  $n2$Com a presença de mais de 120 professores, mestres e técnicos das cinco modalidades filiadas à FPLP, foi realizado no auditório do Hangar Centro de Convenções o Congresso Técnico Anual 2026.

### Novas Regras de Arbitragem e Segurança
O encontro abordou as atualizações dos livros de regras das confederações brasileiras e os protocolos de concussão.

### Digitalização e Carteira do Atleta
Durante o congresso, foi lançada oficialmente a nova Área do Atleta e Paratleta Digital.$n2$,
  'Diretoria de Arbitragem',
  '3 min',
  ARRAY['Capacitação','Congresso','Técnicos','Arbitragem'],
  true,
  '14/01/2026',
  'Institucional',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop'
),
(
  'Governo do Pará recebe presidente da FPLP para novos projetos',
  'Parceria visa o fomento de novos centros de treinamento de lutas e paradesporto em todo o estado.',
  $n3$Em audiência oficial no Palácio do Governo em Belém, o Presidente da FPLP reuniu-se com a cúpula da SEEL para alinhar a expansão do programa "Lutas pela Cidadania".

### Centros de Treinamento Regionalizados
O projeto prevê polos em Marabá, Santarém, Parauapebas, Castanhal e Soure.

### Bolsa Atleta e Incentivo aos Paratletas
Também foram discutidos os novos editais do Bolsa Talento Estadual com reserva especial para paratletas.$n3$,
  'Presidência FPLP',
  '3 min',
  ARRAY['GovernoDoPará','SEEL','BolsaAtleta','Cidadania'],
  false,
  '13/01/2026',
  'Parceria',
  'https://www.agenciapara.com.br/midias/2017/grandes/82175_262841.jpg'
),
(
  'Seleção Paraense de Judô se prepara para o Brasileiro',
  'Atletas intensificam treinos no CT da FPLP visando a conquista de medalhas no nacional.',
  $n4$A equipe paraense de Judô Sub-18 e Sub-21 realizou o último simulado de lutas antes do embarque para o Campeonato Brasileiro Interclubes.

### Treinamento Integrado
Sob comando da comissão técnica da FPLP, 28 judocas participaram de sessões de randori intensivo e análise de vídeo.

### Apoio Multidisciplinar
A federação disponibilizou nutricionistas e psicólogos esportivos para a fase de corte de peso.$n4$,
  'Assessoria Técnica',
  '2 min',
  ARRAY['Judô','SeleçãoParaense','Brasileiro','AltoRendimento'],
  false,
  '10/01/2026',
  'Competição',
  'https://s2-ge.glbimg.com/3ilbsPi2b5N6X3D61v0R3-4weLU=/0x0:1600x1132/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2024/d/S/UrzVwhT3aB4PGhxVbyEQ/whatsapp-image-2024-04-09-at-15.54.53.jpeg'
);

DELETE FROM galeria_midia;
INSERT INTO galeria_midia (tipo, url, titulo, data_midia, evento) VALUES
('photo', 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200', 'Final Masculina Karatê', '2026', 'Premier League'),
('photo', 'https://images.unsplash.com/photo-1552072047-399363238d71?auto=format&fit=crop&w=1200', 'Treinamento de Base em Belém', '2026', 'CT FPLP'),
('photo', 'https://www.olimpiadatododia.com.br/wp-content/uploads/2025/06/mundial-de-judo-equipes-brasil-x-japao.png', 'Pódio do Judô Feminino', '2026', 'Estadual'),
('photo', 'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=1200', 'Destaques Wrestling PA', '2026', 'Wrestling'),
('photo', 'https://images.unsplash.com/photo-1552072047-399363238d71?auto=format&fit=crop&w=1200', 'Abertura Premier League', '2026', 'Premier League'),
('photo', 'https://images.unsplash.com/photo-1599058917233-3583e71f2a3c?auto=format&fit=crop&w=1200', 'Congresso de Técnicos 2026', '2026', 'Congresso'),
('photo', 'https://images.unsplash.com/photo-1517438476312-10d79c67750d?auto=format&fit=crop&w=1200', 'Inauguração Novo Dojo', '2026', 'Institucional'),
('photo', 'https://images.unsplash.com/photo-1564415315949-7a0c4c73aab4?auto=format&fit=crop&w=1200', 'Campeonato Estadual 2026', '2026', 'Estadual'),
('photo', 'https://images.unsplash.com/photo-1509190153840-6949f3278250?auto=format&fit=crop&w=1200', 'Seletiva Regional Norte', '2026', 'Seletiva');

-- =============================================================================
-- D) Institucional
-- =============================================================================
DELETE FROM diretores;
INSERT INTO diretores (nome, cargo, imagem, status, bio, ordem) VALUES
('Dr. João Silva', 'Presidente', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300', 'ativo', 'Faixa Preta 5º Dan, especialista em gestão esportiva pública e paradesporto.', 0),
('Maria Santos', 'Vice-Presidente', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300', 'ativo', 'Ex-atleta da seleção brasileira de Judô e advogada desportiva.', 1),
('Ricardo Oliveira', 'Diretor Técnico', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300', 'ativo', 'Coordenador técnico das seleções paraenses de luta olímpica e artes marciais.', 2),
('Ana Pereira', 'Diretora Financeira', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300', 'ativo', 'Contadora especialista em prestação de contas governamentais e compliance.', 3);

DELETE FROM documentos_transparencia;
INSERT INTO documentos_transparencia (titulo, categoria, ano, data_documento, tamanho_arquivo, pdf_url) VALUES
('Estatuto Social Atualizado 2026', 'Estatuto', 2026, '15/01/2026', '2.4 MB', '#'),
('Ata de Assembleia Geral Ordinária 2025', 'Ata', 2025, '12/12/2025', '1.8 MB', '#'),
('Relatório Anual de Atividades 2025', 'Relatório', 2025, '20/01/2026', '4.2 MB', '#'),
('Prestação de Contas Anual e Balanço 2025', 'Balancete', 2025, '10/02/2026', '3.1 MB', '#');

DELETE FROM redes_sociais;
INSERT INTO redes_sociais (plataforma, rotulo, url, handle, ativo, exibir_header, exibir_footer, seguidores, cor, ordem) VALUES
('instagram', 'Instagram Oficial', 'https://instagram.com/fplp_para', '@fplp_para', true, true, true, '14.8k', '#E1306C', 0),
('facebook', 'Facebook Fanpage', 'https://facebook.com/fplppara', 'FPLP - Federação Paraense de Lutas', true, true, true, '8.4k', '#1877F2', 1),
('youtube', 'Canal TV FPLP', 'https://youtube.com/@fplppara', 'TV FPLP Paradesporto', true, true, true, '5.2k', '#FF0000', 2),
('whatsapp', 'WhatsApp Secretaria Geral', 'https://wa.me/5591981234567', '(91) 98123-4567', true, true, true, 'Online', '#25D366', 3),
('tiktok', 'TikTok Paradesporto', 'https://tiktok.com/@fplppara', '@fplppara', true, true, false, '19.3k', '#00F2FE', 4),
('twitter', 'X (antigo Twitter)', 'https://x.com/fplppara', '@fplppara', true, true, true, '3.1k', '#1DA1F2', 5),
('linkedin', 'LinkedIn Institucional', 'https://linkedin.com/company/fplp-para', 'Federação Paraense de Lutas e Paradesportos', true, true, true, '1.2k', '#0A66C2', 6);

-- =============================================================================
-- E) Rankings e resultados
-- =============================================================================
DELETE FROM rankings_publicos;
INSERT INTO rankings_publicos (nome, clube, modalidade, categoria, sexo, pontos) VALUES
('ANA SOUZA', 'BELÉM DO PARÁ', 'Karatê', 'Sênior', 'Feminino', 1500),
('MARIA SILVA', 'ANANINDEUA', 'Karatê', 'Sub-21', 'Feminino', 1200),
('JULIA COSTA', 'CASTANHAL', 'Judô', 'Sênior', 'Feminino', 1100),
('BEATRIZ REIS', 'MARABÁ', 'Jiu-Jitsu', 'Master', 'Feminino', 950),
('FERNANDA LIMA', 'SANTARÉM', 'Wrestling', 'Sênior', 'Feminino', 1300),
('JOÃO PEDRO', 'SANTARÉM', 'Karatê', 'Sênior', 'Masculino', 1600),
('FELIPE DUARTE', 'BELÉM', 'Judô', 'Sênior', 'Masculino', 1450),
('GABRIEL LIMA', 'TUCURUÍ', 'Jiu-Jitsu', 'Sub-21', 'Masculino', 1100),
('RODRIGO PAIVA', 'ABAETETUBA', 'Karatê', 'Master', 'Masculino', 1050),
('LUCAS MATOS', 'ALTAMIRA', 'Wrestling', 'Sênior', 'Masculino', 900);

DELETE FROM resultados_documentos;
INSERT INTO resultados_documentos (titulo, data_documento, modalidade, pdf_url) VALUES
('Resultado Final: Copa Belém de Judô 2025', '20/12/2025', 'Judô', '#'),
('Ata de Premiação: Estadual de Karatê Etapa Final 2025', '15/12/2025', 'Karatê', '#'),
('Resultados Oficiais: Open Pará de Jiu-Jitsu 2025', '28/11/2025', 'Jiu-Jitsu', '#'),
('Quadro de Medalhas: Seletiva Wrestling 2025', '10/11/2025', 'Wrestling', '#');

-- =============================================================================
-- F) Páginas CMS (reforço idempotente)
-- =============================================================================
INSERT INTO conteudo_paginas (slug, titulo, subtitulo, hero_imagem, conteudo, ativo)
VALUES (
  'filiacao',
  'Filiação',
  'Faça parte da Federação oficial e garanta seu lugar nos rankings estaduais e nacionais.',
  '',
  $jf${
    "docs": [
      {"titulo": "Documentos Pessoais", "texto": "RG, CPF e Comprovante de Residência atualizado."},
      {"titulo": "Atestado Médico", "texto": "Atestado de aptidão física assinado por cardiologista (validade de 6 meses)."},
      {"titulo": "Declaração do Clube", "texto": "Documento assinado pelo professor responsável pelo clube/academia filiada."}
    ],
    "texto_atleta": "Para atletas individuais que buscam competir oficialmente e ter seu currículo esportivo validado pela FPLP.",
    "texto_entidade": "Para entidades, academias e associações que desejam formalizar sua atuação e inscrever seus atletas em blocos.",
    "beneficios_atleta": [
      "Participação em Rankings Oficiais",
      "Acesso a Seletivas Nacionais",
      "Carteira Digital do Atleta",
      "Descontos em Workshops e Cursos",
      "Seguro Esportivo em Eventos FPLP"
    ],
    "beneficios_entidade": [
      "Selo de Qualidade FPLP",
      "Hospedagem de Eventos Oficiais",
      "Voto em Assembleias da Federação",
      "Suporte Jurídico e Administrativo",
      "Visibilidade no Mapa de Clubes do Pará"
    ]
  }$jf$::jsonb,
  true
)
ON CONFLICT (slug) DO UPDATE SET
  titulo = EXCLUDED.titulo,
  subtitulo = EXCLUDED.subtitulo,
  hero_imagem = EXCLUDED.hero_imagem,
  conteudo = EXCLUDED.conteudo,
  ativo = true,
  atualizado_em = now();

INSERT INTO conteudo_paginas (slug, titulo, subtitulo, hero_imagem, conteudo, ativo)
VALUES (
  'paradesporto',
  'O Paradesporto na FPLP',
  'Acreditamos que o esporte não conhece limites. A FPLP é pioneira no fomento das lutas adaptadas no Norte do Brasil.',
  'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=1600',
  $jp${
    "badge": "Inclusão em Foco",
    "imagens": [
      "https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&h=500",
      "https://images.unsplash.com/photo-1549444226-ee961914244a?auto=format&fit=crop&w=400&h=240"
    ],
    "recursos": [
      {"titulo": "Classificação", "texto": "Acesse os guias de classificação funcional para as modalidades de Karatê, Judô e Wrestling adaptados.", "cta": "Ver Documentos", "link": "/federacao"},
      {"titulo": "Clubes Inclusivos", "texto": "Lista de academias e clubes afiliados que possuem estrutura e professores capacitados para o paradesporto.", "cta": "Buscar Unidades", "link": "/filiacao"},
      {"titulo": "Eventos Específicos", "texto": "Confira o calendário de festivais, seletivas e torneios paradesportivos regionais.", "cta": "Ver Calendário", "link": "/competicoes"}
    ],
    "destaques": [
      {"titulo": "Acessibilidade", "texto": "Ginásios e CTs adaptados para todos."},
      {"titulo": "Classificação Funcional", "texto": "Processos justos e transparentes."}
    ],
    "pioneirismo": "Somos a primeira federação estadual a ter uma diretoria exclusiva de paradesporto.",
    "visao_texto": "O paradesporto na FPLP não é uma seção à parte, mas uma parte fundamental da nossa estrutura. Trabalhamos para garantir que atletas com deficiência física, visual ou intelectual tenham acesso às mesmas oportunidades de treinamento, competição e pódio que qualquer outro atleta.",
    "visao_titulo": "Nossa Visão de Inclusão"
  }$jp$::jsonb,
  true
)
ON CONFLICT (slug) DO UPDATE SET
  titulo = EXCLUDED.titulo,
  subtitulo = EXCLUDED.subtitulo,
  hero_imagem = EXCLUDED.hero_imagem,
  conteudo = EXCLUDED.conteudo,
  ativo = true,
  atualizado_em = now();
