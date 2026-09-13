-- Fase 6: Filiação + CMS páginas (espelho remoto)

ALTER TABLE configuracoes_plataforma
  ADD COLUMN IF NOT EXISTS anuidade_entidade numeric(10,2) NOT NULL DEFAULT 450;

DO $$ BEGIN
  CREATE TYPE status_solicitacao_filiacao AS ENUM (
    'pendente', 'em_analise', 'aprovada', 'recusada', 'cancelada'
  );
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE tipo_solicitacao_filiacao AS ENUM ('atleta', 'entidade');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS solicitacoes_filiacao (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo tipo_solicitacao_filiacao NOT NULL,
  nome text NOT NULL,
  documento text NOT NULL DEFAULT '',
  email text NOT NULL,
  whatsapp text NOT NULL DEFAULT '',
  modalidade text,
  eh_paratleta boolean NOT NULL DEFAULT false,
  valor_anuidade numeric(10,2) NOT NULL DEFAULT 0,
  ano_referencia int NOT NULL DEFAULT EXTRACT(YEAR FROM now())::int,
  status status_solicitacao_filiacao NOT NULL DEFAULT 'pendente',
  observacoes text NOT NULL DEFAULT '',
  notas_admin text NOT NULL DEFAULT '',
  comprovante_url text,
  usuario_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  atleta_id uuid REFERENCES atletas(id) ON DELETE SET NULL,
  revisado_por uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  revisado_em timestamptz,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS conteudo_paginas (
  slug text PRIMARY KEY,
  titulo text NOT NULL DEFAULT '',
  subtitulo text NOT NULL DEFAULT '',
  hero_imagem text NOT NULL DEFAULT '',
  conteudo jsonb NOT NULL DEFAULT '{}'::jsonb,
  ativo boolean NOT NULL DEFAULT true,
  criado_em timestamptz NOT NULL DEFAULT now(),
  atualizado_em timestamptz NOT NULL DEFAULT now()
);
