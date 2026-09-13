-- Seed enriquecimento atleta Lucas (fase G)
-- atleta id: 6c79ebf1-3adc-43dd-9026-5ba8bb86fd6c

DO $$
DECLARE
  aid uuid := '6c79ebf1-3adc-43dd-9026-5ba8bb86fd6c';
BEGIN
  UPDATE atletas SET
    nome = 'Lucas Gabriel Albuquerque da Silva',
    apelido = 'Lucas "Guerreiro" Silva',
    foto_url = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    codigo_federacao = 'FPLP-PA-2026-0847',
    cpf = '784.***.***-45',
    rg = '6.452.890 - SEGUP/PA',
    data_nascimento = '14/08/1996',
    genero = 'Masculino',
    ano_filiacao = 2026,
    status_filiacao = 'active',
    email = 'lucas.silva.paratleta@fplp.com.br',
    telefone = '(91) 98144-8822',
    cidade = 'Belém',
    estado = 'PA',
    endereco = 'Travessa Mauriti',
    numero = '2450',
    bairro = 'Marco',
    complemento = 'Apto 402',
    cep = '66093-180',
    instagram = '@lucassilva.bjj_para',
    clube = 'Centro de Treinamento Marajó Fight / UEPA Paradesporto',
    tecnico = 'Mestre Rodrigo "Tucunaré" Santos (Faixa Preta 4º Dan)',
    grau_academico = 'Bacharel em Educação Física (Universidade do Estado do Pará - UEPA)',
    profissao = 'Personal Trainer & Instrutor de Artes Marciais Inclusivas',
    organizacao = 'Instituto Pará Campeão & Projeto Lutar para Vencer',
    projetos_sociais = 'Coordenador do Projeto "Tatame Acessível Pará", atendendo mais de 60 jovens com deficiência física e sensorial em Belém e Região Metropolitana.',
    modalidade_principal = 'Para-Jiu-Jitsu CBJJO/SJJIF',
    faixa = 'Faixa Marrom 2º Grau',
    classe_funcional = 'F32 (Paratleta)',
    eh_paratleta = true,
    tipo_deficiencia = 'Deficiência física — membro inferior (prótese transtibial)',
    status_medico = 'regular',
    validade_atestado = '15/12/2026',
    pontos = 2850
  WHERE id = aid;

  DELETE FROM medalhas WHERE atleta_id = aid;
  DELETE FROM documentos_medicos WHERE atleta_id = aid;
  DELETE FROM atleta_modalidades WHERE atleta_id = aid;
  DELETE FROM cobrancas WHERE atleta_id = aid;
  DELETE FROM bolsas_patrocinios WHERE atleta_id = aid;
  DELETE FROM notificacoes WHERE atleta_id = aid;

  INSERT INTO atleta_modalidades (
    atleta_id, nome, eh_para, categoria, faixa_graduacao, posicao_ranking, pontos_totais,
    classe_funcional, status_classe, academia, tecnico, historico_ranking
  ) VALUES
  (
    aid, 'Para-Jiu-Jitsu', true, 'Paratleta Adulto / Leve (-76kg)', 'Faixa Marrom (2º Grau)', 1, 2850,
    'Classe PJ2 (Deficiência em Membro Inferior)', 'confirmed', 'CT Marajó Fight / Team Belém', 'Rodrigo Santos',
    $h1$[{"date":"Fev/2026","points":2850,"position":1,"event":"Belém Open Para-Jiu-Jitsu 2026"},{"date":"Dez/2025","points":2700,"position":1,"event":"Copa dos Campeões do Norte"},{"date":"Out/2025","points":2450,"position":2,"event":"Campeonato Paraense FPLP 2025"},{"date":"Ago/2025","points":2100,"position":2,"event":"Circuito Amazônico de Lutas"}]$h1$::jsonb
  ),
  (
    aid, 'Para-Karatê', true, 'Kata Sênior Masculino K30', 'Faixa Preta (1º Dan - CBK / WKF)', 3, 1920,
    'Classe K30 (Cadeirante / Mobilidade Reduzida)', 'confirmed', 'Associação Paraense de Karatê Tradicional', 'Sensei Yoshio Tanaka',
    $h2$[{"date":"Jan/2026","points":1920,"position":3,"event":"Troféu Estação das Docas de Karatê"},{"date":"Nov/2025","points":1750,"position":3,"event":"Open Norte de Para-Karatê"},{"date":"Set/2025","points":1500,"position":4,"event":"Estadual Paraense de Karatê"}]$h2$::jsonb
  ),
  (
    aid, 'Para-Wrestling / Luta Olímpica Adaptada', true, 'Estilo Livre Adaptado - Até 74kg', 'Atleta Graduado Classe A', 2, 1450,
    'Classe PW-Lower Limb', 'review', 'Clube do Remo / Lutas Olímpicas', 'Prof. Antônio Carlos Lima',
    $h3$[{"date":"Jan/2026","points":1450,"position":2,"event":"Desafio Guajará de Luta Olímpica"},{"date":"Dez/2025","points":1300,"position":2,"event":"Seletiva Norte de Wrestling"}]$h3$::jsonb
  );

  INSERT INTO medalhas (atleta_id, titulo, ano, tipo, categoria, nome_evento, modalidade, local) VALUES
  (aid, 'Campeão da Categoria Leve Faixa Marrom', '2026', 'gold', 'Para-Jiu-Jitsu / PJ2', 'Belém International Pro Para-Jiu-Jitsu 2026', 'Para-Jiu-Jitsu', 'Arena Guilherme Paraense (Mangueirinho), Belém - PA'),
  (aid, 'Medalha de Ouro - Circuito Paraense FPLP', '2025', 'gold', 'Para-Jiu-Jitsu Adulto', 'Campeonato Estadual Oficial FPLP 2025', 'Para-Jiu-Jitsu', 'Hangar Centro de Convenções, Belém - PA'),
  (aid, 'Medalha de Prata - Regional Norte', '2025', 'silver', 'Kata Individual K30', 'Copa Norte-Nordeste de Para-Karatê', 'Para-Karatê', 'Ginásio do SESI, Ananindeua - PA'),
  (aid, 'Medalha de Bronze - Nacional Interclubes', '2025', 'bronze', 'Para-Wrestling 74kg', 'Campeonato Brasileiro Interfederações de Paradesporto', 'Para-Wrestling', 'São Paulo - SP'),
  (aid, 'Campeão da Copa Amazônia de Lutas', '2024', 'gold', 'Para-Jiu-Jitsu Absoluto', 'Copa Amazônia de Artes Marciais Inclusivas', 'Para-Jiu-Jitsu', 'Santarém - PA');

  INSERT INTO documentos_medicos (
    atleta_id, titulo, categoria, status, data_emissao, data_validade, crm_medico, nome_medico, tamanho_arquivo, arquivo_url
  ) VALUES
  (aid, 'Laudo de Classificação Funcional Oficial FPLP / CPB', 'Laudo de Classificação', 'approved', '15/01/2025', '15/01/2028', 'CRM/PA 8920', 'Dra. Camila Vasconcelos', '2.4 MB PDF', ''),
  (aid, 'Atestado Médico de Aptidão Física de Alto Rendimento', 'Atestado de Aptidão', 'approved', '10/01/2026', '10/01/2027', 'CRM/PA 6712', 'Dr. Fernando Siqueira', '1.1 MB PDF', ''),
  (aid, 'Eletrocardiograma & Avaliação Ergométrica Cardiológica', 'Exame Cardiológico', 'approved', '08/01/2026', '08/01/2027', 'CRM/PA 4510', 'Dr. Márcio Queiroz', '3.8 MB PDF', ''),
  (aid, 'Termo de Responsabilidade & Isenção de Risco Temporada 2026', 'Termo de Responsabilidade', 'approved', '02/01/2026', '31/12/2026', 'FPLP Secretaria Geral', 'Protocolo Digital #99281', '850 KB PDF', '');

  INSERT INTO info_emergencia (
    atleta_id, tipo_mobilidade, precisa_guia, detalhes_guia, tipo_sanguineo, alergias, medicamentos,
    contato_nome, contato_parentesco, contato_telefone, contato_secundario, plano_saude, hospital_preferencia
  ) VALUES (
    aid,
    'Uso de Prótese Esportiva Transtibial / Cadeira de Rodas Manual para locomoção longa distância',
    true,
    'Necessita de apoio de staff/guia no acesso à área de aquecimento e transporte de equipamentos entre tatames.',
    'O+',
    ARRAY['Dipirona', 'Anti-inflamatórios não esteroides (AINEs)'],
    ARRAY['Nenhum de uso contínuo (Em conformidade com regras WADA/ABCD Antidoping)'],
    'Dra. Marcela Albuquerque da Silva',
    'Esposa / Médica',
    '(91) 98877-3311',
    '(91) 3244-9988 (Residencial)',
    'Unimed Belém - Plano Nacional VIP (Matrícula: 0984712003)',
    'Hospital Porto Dias / Pronto Socorro Municipal de Belém'
  )
  ON CONFLICT (atleta_id) DO UPDATE SET
    tipo_mobilidade = EXCLUDED.tipo_mobilidade,
    precisa_guia = EXCLUDED.precisa_guia,
    detalhes_guia = EXCLUDED.detalhes_guia,
    tipo_sanguineo = EXCLUDED.tipo_sanguineo,
    alergias = EXCLUDED.alergias,
    medicamentos = EXCLUDED.medicamentos,
    contato_nome = EXCLUDED.contato_nome,
    contato_parentesco = EXCLUDED.contato_parentesco,
    contato_telefone = EXCLUDED.contato_telefone,
    contato_secundario = EXCLUDED.contato_secundario,
    plano_saude = EXCLUDED.plano_saude,
    hospital_preferencia = EXCLUDED.hospital_preferencia,
    atualizado_em = now();

  INSERT INTO perfil_profissional (
    atleta_id, grau_academico, profissao, cref, status_cref, local_trabalho, cidade_trabalho,
    regime_trabalho, anos_experiencia, resumo, hard_skills, soft_skills, idiomas, email_corporativo
  ) VALUES (
    aid,
    'Bacharel em Educação Física • Pós-Graduado em Fisiologia & Paradesporto',
    'Personal Trainer Paradesportivo, Preparador Físico & Consultor de Acessibilidade',
    'CREF 008942-G/PA',
    'active',
    'Instituto Pará Campeão & Academia BioSport Prime',
    'Belém / PA (Unidades Marco & UEPA Campus III)',
    'CLT (Coordenador) & Prestador de Serviços Especializados (Personal)',
    '7 anos de atuação profissional em paradesporto e saúde',
    'Profissional de Educação Física com especialização em treinamento esportivo de alto rendimento para atletas com deficiência física e sensorial.',
    ARRAY['Prescrição de Treino Adaptado','Avaliação Biomecânica','Classificação Funcional CPB','Suporte Básico de Vida (BLS)','Periodização de Cargas de Treino','Nutrição Esportiva Básica','Análise em Cinesiologia'],
    ARRAY['Liderança e Mentoria','Comunicação Inclusiva','Resolução de Problemas','Trabalho em Equipe Interdisciplinar','Empatia e Acolhimento','Gestão de Crises em Competições'],
    $idi$[{"language":"Português","level":"Nativo"},{"language":"LIBRAS (Língua Brasileira de Sinais)","level":"Intermediário / Comunicativo"},{"language":"Inglês Técnico Esportivo","level":"Intermediário"}]$idi$::jsonb,
    'lucas.treinador@paracampeao.org.br'
  )
  ON CONFLICT (atleta_id) DO UPDATE SET
    grau_academico = EXCLUDED.grau_academico,
    profissao = EXCLUDED.profissao,
    cref = EXCLUDED.cref,
    status_cref = EXCLUDED.status_cref,
    local_trabalho = EXCLUDED.local_trabalho,
    cidade_trabalho = EXCLUDED.cidade_trabalho,
    regime_trabalho = EXCLUDED.regime_trabalho,
    anos_experiencia = EXCLUDED.anos_experiencia,
    resumo = EXCLUDED.resumo,
    hard_skills = EXCLUDED.hard_skills,
    soft_skills = EXCLUDED.soft_skills,
    idiomas = EXCLUDED.idiomas,
    email_corporativo = EXCLUDED.email_corporativo,
    atualizado_em = now();

  INSERT INTO cobrancas (atleta_id, descricao, tipo, valor, data_referencia, data_vencimento, data_pagamento, status, codigo_recibo, codigo_pix) VALUES
  (aid, 'Anuidade Oficial de Paratleta FPLP - Temporada 2026', 'anuidade', 60.00, '05/01/2026', '10/01/2026', '08/01/2026', 'paid', 'REC-2026-FPLP-884920', NULL),
  (aid, 'Inscrição 1ª Etapa Paraense Para-Jiu-Jitsu 2026', 'inscricao', 120.00, '15/02/2026', '20/03/2026', '16/02/2026', 'paid', 'REC-2026-FPLP-910443', NULL),
  (aid, 'Taxa de Inscrição Grand Prix Amazônia de Para-Karatê', 'inscricao', 90.00, '28/02/2026', '10/04/2026', NULL, 'pending', NULL, '00020126580014BR.GOV.BCB.PIX0136fplp-pagamentos@fplp.com.br520400005303986540590.005802BR5925FEDERACAO PARAENSE LUTAS6005BELEM62070503***6304E8A2');

  INSERT INTO bolsas_patrocinios (atleta_id, nome, tipo_patrocinio, valor_mensal, periodo, status, status_relatorio, proximo_prazo_relatorio) VALUES
  (aid, 'Programa Bolsa Talento / Bolsa Atleta Estadual', 'Governamental (SEEL)', 1800.00, 'Jan/2026 - Dez/2026', 'active', 'up_to_date', '15/04/2026 (Prestação Trimestral)'),
  (aid, 'Açaí Guerreiro do Norte & Nutrição Esportiva', 'Privado', 850.00, 'Mar/2025 - Mar/2026', 'active', 'up_to_date', '30/03/2026');

  INSERT INTO notificacoes (atleta_id, titulo, mensagem, descricao, lida, tipo, url_acao) VALUES
  (aid, 'Ranking atualizado', 'Você subiu para 1º lugar no ranking estadual de Para-Jiu-Jitsu.', 'Temporada 2026 • 2850 pts', false, 'ranking', '/dashboard'),
  (aid, 'Documento aprovado', 'Seu atestado médico de aptidão foi aprovado pela secretaria médica.', 'Validade até 10/01/2027', true, 'document', '/dashboard'),
  (aid, 'Inscrição aberta', 'Grand Prix Amazônia de Para-Karatê está com inscrições abertas.', 'Prazo: 10/04/2026', false, 'event', '/competicoes'),
  (aid, 'Cobrança pendente', 'Há uma inscrição pendente de pagamento (R$ 90,00).', 'Grand Prix Amazônia', false, 'financial', '/dashboard');
END $$;
