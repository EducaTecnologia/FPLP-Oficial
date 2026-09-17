-- Garante cadastro de atleta no signup (trigger) e via RPC autenticada.

CREATE OR REPLACE FUNCTION public.fn_gerar_codigo_federacao()
RETURNS text
LANGUAGE plpgsql
AS $$
DECLARE
  codigo text;
  existe boolean;
BEGIN
  LOOP
    codigo := 'FPLP-PA-' || to_char(now(), 'YYYY') || '-' || lpad((floor(random()*9000)+1000)::int::text, 4, '0');
    SELECT EXISTS(SELECT 1 FROM atletas WHERE codigo_federacao = codigo) INTO existe;
    EXIT WHEN NOT existe;
  END LOOP;
  RETURN codigo;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_garantir_cadastro_atleta(
  p_usuario_id uuid,
  p_nome text DEFAULT NULL,
  p_email text DEFAULT NULL,
  p_cpf text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  aid uuid;
  v_nome text;
  v_email text;
  v_cpf text;
BEGIN
  IF p_usuario_id IS NULL THEN
    RAISE EXCEPTION 'usuario_id obrigatório';
  END IF;

  v_email := lower(trim(COALESCE(p_email, '')));
  v_nome := nullif(trim(COALESCE(p_nome, '')), '');
  v_cpf := nullif(trim(COALESCE(p_cpf, '')), '');

  IF v_nome IS NULL THEN
    SELECT nullif(trim(nome), '') INTO v_nome FROM perfis WHERE id = p_usuario_id;
  END IF;
  IF v_nome IS NULL AND v_email <> '' THEN
    v_nome := split_part(v_email, '@', 1);
  END IF;
  IF v_nome IS NULL THEN
    v_nome := 'Atleta FPLP';
  END IF;

  IF v_email = '' THEN
    SELECT lower(trim(COALESCE(email, ''))) INTO v_email FROM perfis WHERE id = p_usuario_id;
  END IF;

  INSERT INTO perfis (id, nome, email, cpf)
  VALUES (p_usuario_id, v_nome, nullif(v_email, ''), v_cpf)
  ON CONFLICT (id) DO UPDATE SET
    nome = CASE WHEN nullif(trim(EXCLUDED.nome), '') IS NOT NULL THEN EXCLUDED.nome ELSE perfis.nome END,
    email = COALESCE(nullif(trim(EXCLUDED.email), ''), perfis.email),
    cpf = COALESCE(EXCLUDED.cpf, perfis.cpf),
    atualizado_em = now();

  INSERT INTO papeis_usuario (perfil_id, papel, rotulo, status)
  VALUES (p_usuario_id, 'atleta', 'Atleta / Filiado', 'ativo')
  ON CONFLICT (perfil_id, papel) DO UPDATE SET status = 'ativo', rotulo = EXCLUDED.rotulo;

  SELECT id INTO aid FROM atletas WHERE usuario_id = p_usuario_id LIMIT 1;
  IF aid IS NOT NULL THEN
    UPDATE atletas SET
      nome = COALESCE(nullif(v_nome, ''), nome),
      email = CASE WHEN v_email <> '' THEN v_email ELSE email END,
      cpf = COALESCE(v_cpf, cpf),
      atualizado_em = now()
    WHERE id = aid;
    RETURN aid;
  END IF;

  IF v_email <> '' THEN
    UPDATE atletas
    SET usuario_id = p_usuario_id,
        nome = COALESCE(nullif(v_nome, ''), nome),
        cpf = COALESCE(v_cpf, cpf),
        atualizado_em = now()
    WHERE usuario_id IS NULL AND lower(email) = v_email
    RETURNING id INTO aid;
    IF aid IS NOT NULL THEN
      RETURN aid;
    END IF;
  END IF;

  INSERT INTO atletas (
    usuario_id, nome, email, cpf, codigo_federacao,
    status_filiacao, ano_filiacao, foto_url, telefone, endereco, clube, tecnico, pontos, eh_paratleta
  ) VALUES (
    p_usuario_id,
    v_nome,
    COALESCE(nullif(v_email, ''), ''),
    COALESCE(v_cpf, ''),
    public.fn_gerar_codigo_federacao(),
    'pending',
    EXTRACT(YEAR FROM now())::int,
    '',
    '',
    '',
    '',
    '',
    0,
    false
  )
  RETURNING id INTO aid;

  INSERT INTO info_emergencia (
    atleta_id, tipo_mobilidade, precisa_guia, tipo_sanguineo, alergias, medicamentos,
    contato_nome, contato_parentesco, contato_telefone
  )
  SELECT
    aid, 'Nenhuma', false, 'O+', ARRAY[]::text[], ARRAY[]::text[],
    'Contato de Emergência', 'Familiar', ''
  WHERE NOT EXISTS (SELECT 1 FROM info_emergencia WHERE atleta_id = aid);

  INSERT INTO estatisticas_atleta (
    atleta_id, total_lutas, vitorias, derrotas, taxa_vitoria,
    medalhas_ouro, medalhas_prata, medalhas_bronze
  )
  SELECT aid, 0, 0, 0, '0%', 0, 0, 0
  WHERE NOT EXISTS (SELECT 1 FROM estatisticas_atleta WHERE atleta_id = aid);

  RETURN aid;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_garantir_cadastro_atleta_sessao(
  p_nome text DEFAULT NULL,
  p_cpf text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  uid uuid := auth.uid();
  uemail text;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Não autenticado';
  END IF;
  SELECT email INTO uemail FROM auth.users WHERE id = uid;
  RETURN public.fn_garantir_cadastro_atleta(uid, p_nome, uemail, p_cpf);
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_criar_perfil_apos_signup()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM public.fn_garantir_cadastro_atleta(
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'name'),
    NEW.email,
    NULLIF(NEW.raw_user_meta_data->>'cpf', '')
  );
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_vincular_atleta_sessao()
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN public.fn_garantir_cadastro_atleta_sessao(NULL, NULL);
END;
$$;

REVOKE ALL ON FUNCTION public.fn_garantir_cadastro_atleta(uuid, text, text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.fn_garantir_cadastro_atleta_sessao(text, text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.fn_vincular_atleta_sessao() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.fn_garantir_cadastro_atleta_sessao(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.fn_vincular_atleta_sessao() TO authenticated;
