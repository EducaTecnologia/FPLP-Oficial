-- FPLP Fase 0+1: Fundação + CMS Portal (português Brasil)
-- Escrita CMS liberada temporariamente (anon/authenticated); restringir na Fase 5 (Auth/RBAC).

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ========== ENUMS ==========
CREATE TYPE papel_sistema AS ENUM (
  'super_admin',
  'secretario_tecnico',
  'medico_avaliador',
  'ouvidor',
  'atleta'
);

CREATE TYPE status_usuario AS ENUM ('ativo', 'inativo');

CREATE TYPE status_diretor AS ENUM ('ativo', 'honorario', 'ex_membro');

CREATE TYPE categoria_transparencia AS ENUM ('Estatuto', 'Ata', 'Relatório', 'Balancete');

CREATE TYPE status_competicao AS ENUM ('upcoming', 'ongoing', 'finished');

CREATE TYPE sexo_ranking AS ENUM ('Feminino', 'Masculino');

CREATE TYPE tipo_galeria AS ENUM ('photo', 'video');

CREATE TYPE status_mensagem AS ENUM ('unread', 'in_review', 'resolved');

CREATE TYPE tipo_mensagem AS ENUM ('contact', 'ouvidoria');

CREATE TYPE prioridade_mensagem AS ENUM ('normal', 'urgent');

CREATE TYPE plataforma_rede AS ENUM (
  'instagram', 'facebook', 'youtube', 'whatsapp',
  'twitter', 'tiktok', 'linkedin', 'threads'
);

CREATE TYPE categoria_auditoria AS ENUM ('portal', 'athlete', 'financial', 'settings');

-- ========== HELPERS ==========
CREATE OR REPLACE FUNCTION fn_set_atualizado_em()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.atualizado_em = now();
  RETURN NEW;
END;
$$;

-- ========== IDENTIDADE ==========
CREATE TABLE perfis (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  nome text NOT NULL DEFAULT '',
  email text,
  cpf text,
  telefone text,
  foto_url text,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE papeis_usuario (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  perfil_id uuid NOT NULL REFERENCES perfis(id) ON DELETE CASCADE,
  papel papel_sistema NOT NULL,
  rotulo text,
  status status_usuario NOT NULL DEFAULT 'ativo',
  ultimo_acesso timestamptz,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now(),
  UNIQUE (perfil_id, papel)
);

CREATE OR REPLACE FUNCTION fn_eh_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM papeis_usuario pu
    JOIN perfis p ON p.id = pu.perfil_id
    WHERE p.id = auth.uid()
      AND pu.papel IN ('super_admin', 'secretario_tecnico', 'medico_avaliador', 'ouvidor')
      AND pu.status = 'ativo'
  );
$$;

CREATE OR REPLACE FUNCTION fn_criar_perfil_apos_signup()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO perfis (id, nome, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_perfil_apos_signup ON auth.users;
CREATE TRIGGER trg_perfil_apos_signup
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION fn_criar_perfil_apos_signup();

-- ========== CONFIGURAÇÕES ==========
CREATE TABLE configuracoes_plataforma (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  nome_federacao text NOT NULL DEFAULT 'Federação Paraense de Lutas e Paradesportos',
  razao_social text NOT NULL DEFAULT '',
  cnpj text NOT NULL DEFAULT '',
  nome_presidente text NOT NULL DEFAULT '',
  email_oficial text NOT NULL DEFAULT '',
  email_filiacao text NOT NULL DEFAULT '',
  telefone_oficial text NOT NULL DEFAULT '',
  whatsapp_oficial text NOT NULL DEFAULT '',
  endereco_sede text NOT NULL DEFAULT '',
  ano_temporada int NOT NULL DEFAULT EXTRACT(YEAR FROM now())::int,
  anuidade_padrao numeric(10,2) NOT NULL DEFAULT 0,
  anuidade_paratleta numeric(10,2) NOT NULL DEFAULT 0,
  pix_chave text NOT NULL DEFAULT '',
  pix_tipo_chave text NOT NULL DEFAULT 'CNPJ',
  pix_recebedor text NOT NULL DEFAULT '',
  pix_banco text NOT NULL DEFAULT '',
  validade_laudo_meses int NOT NULL DEFAULT 12,
  exigir_validacao_crm boolean NOT NULL DEFAULT true,
  auto_aprovar_filiacoes boolean NOT NULL DEFAULT false,
  habilitar_whatsapp_flutuante boolean NOT NULL DEFAULT true,
  whatsapp_flutuante_numero text NOT NULL DEFAULT '',
  whatsapp_flutuante_mensagem text NOT NULL DEFAULT '',
  emails_alerta text NOT NULL DEFAULT '',
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE contatos_config (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  telefone1 text NOT NULL DEFAULT '',
  telefone2 text NOT NULL DEFAULT '',
  email_contato text NOT NULL DEFAULT '',
  email_filiacao text NOT NULL DEFAULT '',
  email_ouvidoria text NOT NULL DEFAULT '',
  endereco_rua text NOT NULL DEFAULT '',
  endereco_bairro text NOT NULL DEFAULT '',
  endereco_cidade_uf_cep text NOT NULL DEFAULT '',
  horario_atendimento text NOT NULL DEFAULT '',
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE federacao_conteudo (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  historia_titulo text NOT NULL DEFAULT 'Nossa História',
  historia_texto1 text NOT NULL DEFAULT '',
  historia_texto2 text NOT NULL DEFAULT '',
  historia_imagem text NOT NULL DEFAULT '',
  etica_texto text NOT NULL DEFAULT '',
  etica_email text NOT NULL DEFAULT '',
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

-- ========== CMS ==========
CREATE TABLE diretores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  cargo text NOT NULL,
  imagem text NOT NULL DEFAULT '',
  status status_diretor NOT NULL DEFAULT 'ativo',
  bio text,
  ordem int NOT NULL DEFAULT 0,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE documentos_transparencia (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  categoria categoria_transparencia NOT NULL,
  ano int NOT NULL,
  data_documento text NOT NULL DEFAULT '',
  tamanho_arquivo text NOT NULL DEFAULT '',
  pdf_url text NOT NULL DEFAULT '',
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE modalidades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  descricao text NOT NULL DEFAULT '',
  imagem_url text NOT NULL DEFAULT '',
  eh_para boolean NOT NULL DEFAULT false,
  ordem int NOT NULL DEFAULT 0,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE competicoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  data_evento text NOT NULL DEFAULT '',
  local text NOT NULL DEFAULT '',
  modalidade text NOT NULL DEFAULT '',
  status status_competicao NOT NULL DEFAULT 'upcoming',
  imagem text,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE rankings_publicos (
  id bigserial PRIMARY KEY,
  nome text NOT NULL,
  clube text NOT NULL DEFAULT '',
  modalidade text NOT NULL DEFAULT '',
  categoria text NOT NULL DEFAULT '',
  sexo sexo_ranking NOT NULL,
  pontos int NOT NULL DEFAULT 0,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE resultados_documentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  data_documento text NOT NULL DEFAULT '',
  modalidade text NOT NULL DEFAULT '',
  pdf_url text NOT NULL DEFAULT '',
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE noticias (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  resumo text NOT NULL DEFAULT '',
  conteudo text,
  autor text,
  tempo_leitura text,
  tags text[] DEFAULT '{}',
  destaque boolean NOT NULL DEFAULT false,
  data_publicacao text NOT NULL DEFAULT '',
  categoria text NOT NULL DEFAULT '',
  imagem_url text NOT NULL DEFAULT '',
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE galeria_midia (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo tipo_galeria NOT NULL DEFAULT 'photo',
  url text NOT NULL,
  titulo text NOT NULL DEFAULT '',
  data_midia text,
  evento text,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE redes_sociais (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plataforma plataforma_rede NOT NULL,
  rotulo text NOT NULL,
  url text NOT NULL,
  handle text NOT NULL DEFAULT '',
  ativo boolean NOT NULL DEFAULT true,
  exibir_header boolean NOT NULL DEFAULT true,
  exibir_footer boolean NOT NULL DEFAULT true,
  seguidores text,
  cor text,
  ordem int NOT NULL DEFAULT 0,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE mensagens_contato (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  email text NOT NULL,
  telefone text NOT NULL DEFAULT '',
  assunto text NOT NULL DEFAULT '',
  mensagem text NOT NULL,
  data_exibicao text,
  status status_mensagem NOT NULL DEFAULT 'unread',
  tipo tipo_mensagem NOT NULL DEFAULT 'contact',
  prioridade prioridade_mensagem NOT NULL DEFAULT 'normal',
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE banners_home (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  esporte text NOT NULL DEFAULT '',
  titulo text NOT NULL,
  descricao text NOT NULL DEFAULT '',
  imagem text NOT NULL DEFAULT '',
  link text NOT NULL DEFAULT '',
  cta text NOT NULL DEFAULT '',
  ativo boolean NOT NULL DEFAULT true,
  ordem int NOT NULL DEFAULT 0,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE videos_home (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  numero text NOT NULL DEFAULT '',
  titulo text NOT NULL,
  thumb text NOT NULL DEFAULT '',
  video_url text NOT NULL DEFAULT '',
  canal text NOT NULL DEFAULT '',
  ativo boolean NOT NULL DEFAULT true,
  ordem int NOT NULL DEFAULT 0,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE parceiros (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  url_logo text NOT NULL DEFAULT '',
  categoria text NOT NULL DEFAULT 'parceiro',
  link text NOT NULL DEFAULT '',
  ativo boolean NOT NULL DEFAULT true,
  ordem int NOT NULL DEFAULT 0,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE logs_auditoria (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registrado_em timestamptz NOT NULL DEFAULT now(),
  usuario_nome text NOT NULL DEFAULT '',
  acao text NOT NULL,
  categoria categoria_auditoria NOT NULL DEFAULT 'portal',
  detalhes text NOT NULL DEFAULT ''
);

-- ========== TRIGGERS atualizado_em ==========
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'perfis','papeis_usuario','configuracoes_plataforma','contatos_config','federacao_conteudo',
    'diretores','documentos_transparencia','modalidades','competicoes','rankings_publicos',
    'resultados_documentos','noticias','galeria_midia','redes_sociais','mensagens_contato',
    'banners_home','videos_home','parceiros'
  ]
  LOOP
    EXECUTE format(
      'CREATE TRIGGER trg_%s_atualizado BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION fn_set_atualizado_em()',
      t, t
    );
  END LOOP;
END $$;

-- ========== VIEWS ==========
CREATE OR REPLACE VIEW vw_dashboard_admin AS
SELECT
  (SELECT count(*) FROM modalidades) AS total_modalidades,
  (SELECT count(*) FROM competicoes) AS total_competicoes,
  (SELECT count(*) FROM noticias) AS total_noticias,
  (SELECT count(*) FROM mensagens_contato WHERE status = 'unread') AS mensagens_nao_lidas,
  (SELECT count(*) FROM galeria_midia) AS total_galeria,
  (SELECT count(*) FROM redes_sociais WHERE ativo) AS redes_ativas;

CREATE OR REPLACE VIEW vw_home_publica AS
SELECT
  (SELECT jsonb_agg(to_jsonb(b) ORDER BY b.ordem, b.criado_em) FROM banners_home b WHERE b.ativo) AS banners,
  (SELECT jsonb_agg(to_jsonb(v) ORDER BY v.ordem, v.criado_em) FROM videos_home v WHERE v.ativo) AS videos,
  (SELECT jsonb_agg(to_jsonb(p) ORDER BY p.ordem, p.criado_em) FROM parceiros p WHERE p.ativo) AS parceiros,
  (SELECT jsonb_agg(to_jsonb(n) ORDER BY n.criado_em DESC) FROM noticias n WHERE n.destaque) AS noticias_destaque;

CREATE OR REPLACE VIEW vw_competicoes_abertas AS
SELECT * FROM competicoes
WHERE status IN ('upcoming', 'ongoing')
ORDER BY criado_em DESC;

CREATE OR REPLACE VIEW vw_rankings_temporada AS
SELECT * FROM rankings_publicos
ORDER BY pontos DESC, nome ASC;

-- ========== RLS ==========
ALTER TABLE perfis ENABLE ROW LEVEL SECURITY;
ALTER TABLE papeis_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracoes_plataforma ENABLE ROW LEVEL SECURITY;
ALTER TABLE contatos_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE federacao_conteudo ENABLE ROW LEVEL SECURITY;
ALTER TABLE diretores ENABLE ROW LEVEL SECURITY;
ALTER TABLE documentos_transparencia ENABLE ROW LEVEL SECURITY;
ALTER TABLE modalidades ENABLE ROW LEVEL SECURITY;
ALTER TABLE competicoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE rankings_publicos ENABLE ROW LEVEL SECURITY;
ALTER TABLE resultados_documentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE noticias ENABLE ROW LEVEL SECURITY;
ALTER TABLE galeria_midia ENABLE ROW LEVEL SECURITY;
ALTER TABLE redes_sociais ENABLE ROW LEVEL SECURITY;
ALTER TABLE mensagens_contato ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners_home ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos_home ENABLE ROW LEVEL SECURITY;
ALTER TABLE parceiros ENABLE ROW LEVEL SECURITY;
ALTER TABLE logs_auditoria ENABLE ROW LEVEL SECURITY;

-- Leitura pública CMS
CREATE POLICY cms_select_publico ON configuracoes_plataforma FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON contatos_config FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON federacao_conteudo FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON diretores FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON documentos_transparencia FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON modalidades FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON competicoes FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON rankings_publicos FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON resultados_documentos FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON noticias FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON galeria_midia FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON redes_sociais FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON banners_home FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON videos_home FOR SELECT USING (true);
CREATE POLICY cms_select_publico ON parceiros FOR SELECT USING (true);

-- Escrita CMS temporária (Fase 5 restringe com fn_eh_admin)
CREATE POLICY cms_escrita_temp ON configuracoes_plataforma FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON contatos_config FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON federacao_conteudo FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON diretores FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON documentos_transparencia FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON modalidades FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON competicoes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON rankings_publicos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON resultados_documentos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON noticias FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON galeria_midia FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON redes_sociais FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON banners_home FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON videos_home FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON parceiros FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY cms_escrita_temp ON logs_auditoria FOR ALL USING (true) WITH CHECK (true);

-- Mensagens: público cria; todos leem/atualizam na Fase 1 (inbox admin)
CREATE POLICY mensagens_insert_publico ON mensagens_contato FOR INSERT WITH CHECK (true);
CREATE POLICY mensagens_select_temp ON mensagens_contato FOR SELECT USING (true);
CREATE POLICY mensagens_update_temp ON mensagens_contato FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY mensagens_delete_temp ON mensagens_contato FOR DELETE USING (true);

-- Perfis
CREATE POLICY perfis_select_proprio ON perfis FOR SELECT USING (auth.uid() = id OR fn_eh_admin());
CREATE POLICY perfis_update_proprio ON perfis FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY papeis_select_proprio ON papeis_usuario FOR SELECT USING (perfil_id = auth.uid() OR fn_eh_admin());
CREATE POLICY papeis_admin_all ON papeis_usuario FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());

-- ========== STORAGE ==========
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('imagens-portal', 'imagens-portal', true),
  ('documentos-publicos', 'documentos-publicos', true),
  ('documentos-medicos', 'documentos-medicos', false),
  ('comprovantes', 'comprovantes', false),
  ('fotos-atletas', 'fotos-atletas', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY storage_imagens_publico_read ON storage.objects FOR SELECT USING (bucket_id = 'imagens-portal');
CREATE POLICY storage_imagens_publico_write ON storage.objects FOR ALL USING (bucket_id = 'imagens-portal') WITH CHECK (bucket_id = 'imagens-portal');
CREATE POLICY storage_docs_publico_read ON storage.objects FOR SELECT USING (bucket_id = 'documentos-publicos');
CREATE POLICY storage_docs_publico_write ON storage.objects FOR ALL USING (bucket_id = 'documentos-publicos') WITH CHECK (bucket_id = 'documentos-publicos');
CREATE POLICY storage_fotos_atletas_read ON storage.objects FOR SELECT USING (bucket_id = 'fotos-atletas');
CREATE POLICY storage_fotos_atletas_write ON storage.objects FOR ALL USING (bucket_id = 'fotos-atletas') WITH CHECK (bucket_id = 'fotos-atletas');

-- ========== SEED MÍNIMO ==========
INSERT INTO configuracoes_plataforma (
  id, nome_federacao, razao_social, cnpj, nome_presidente,
  email_oficial, email_filiacao, telefone_oficial, whatsapp_oficial, endereco_sede,
  ano_temporada, anuidade_padrao, anuidade_paratleta, pix_chave, pix_tipo_chave,
  pix_recebedor, pix_banco, validade_laudo_meses, exigir_validacao_crm, auto_aprovar_filiacoes,
  habilitar_whatsapp_flutuante, whatsapp_flutuante_numero, whatsapp_flutuante_mensagem, emails_alerta
) VALUES (
  1,
  'Federação Paraense de Lutas e Paradesportos',
  'Federação Paraense de Lutas e Paradesportos - FPLP',
  '04.892.311/0001-45',
  'Dr. Roberto Magalhães Santos',
  'contato@fplp.com.br',
  'filiacao@fplp.com.br',
  '(91) 3222-1234',
  '(91) 98123-4567',
  'Av. Magalhães Barata, 1234 - Nazaré, Belém - PA, CEP 66060-281',
  2026, 360, 180,
  '04.892.311/0001-45', 'CNPJ',
  'Federação Paraense de Lutas e Paradesportos',
  'Banco do Estado do Pará (Banpará) - Agência 0019',
  12, true, false, true,
  '5591981234567',
  'Olá! Gostaria de atendimento da FPLP.',
  'alerta@fplp.com.br'
);

INSERT INTO contatos_config (
  id, telefone1, telefone2, email_contato, email_filiacao, email_ouvidoria,
  endereco_rua, endereco_bairro, endereco_cidade_uf_cep, horario_atendimento
) VALUES (
  1,
  '(91) 3222-1234', '(91) 98123-4567',
  'contato@fplp.com.br', 'filiacao@fplp.com.br', 'ouvidoria@fplp.com.br',
  'Av. Magalhães Barata, 1234', 'Nazaré',
  'Belém, Pará - CEP 66060-281',
  'Segunda a Sexta, das 08h às 18h'
);

INSERT INTO federacao_conteudo (
  id, historia_titulo, historia_texto1, historia_texto2, historia_imagem, etica_texto, etica_email
) VALUES (
  1,
  'Nossa História',
  'A Federação Paraense de Lutas e Paradesportos (FPLP) é a entidade máxima de administração de modalidades de luta e atividades paradesportivas vinculadas no estado do Pará.',
  'Fundada para organizar e promover o esporte de combate, a FPLP atua na regulamentação de competições, capacitação de profissionais e representação de atletas paraenses nos cenários nacional e internacional com inclusão total.',
  'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800',
  'Canal independente para recebimento de denúncias, solicitações de compliance ou sugestões sobre a conduta ética da federação.',
  'ouvidoria@fplp.com.br'
);
