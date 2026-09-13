-- Fase 5: RLS restrito (admin / dono) — espelho do remoto

DO $$
DECLARE r record;
BEGIN
  FOR r IN
    SELECT schemaname, tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND policyname LIKE '%_temp'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I', r.policyname, r.schemaname, r.tablename);
  END LOOP;
END $$;

-- CMS admin write (mantém policies de SELECT públicas existentes)
CREATE POLICY cms_admin_all ON configuracoes_plataforma FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON contatos_config FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON federacao_conteudo FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON diretores FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON documentos_transparencia FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON modalidades FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON competicoes FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON rankings_publicos FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON resultados_documentos FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON noticias FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON galeria_midia FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON redes_sociais FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON banners_home FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON videos_home FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON parceiros FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cms_admin_all ON logs_auditoria FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());

CREATE POLICY mensagens_admin_select ON mensagens_contato FOR SELECT USING (fn_eh_admin());
CREATE POLICY mensagens_admin_update ON mensagens_contato FOR UPDATE USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY mensagens_admin_delete ON mensagens_contato FOR DELETE USING (fn_eh_admin());

CREATE POLICY atletas_admin_all ON atletas FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY atletas_select_proprio ON atletas FOR SELECT USING (usuario_id = auth.uid());
CREATE POLICY atletas_update_proprio ON atletas FOR UPDATE USING (usuario_id = auth.uid()) WITH CHECK (usuario_id = auth.uid());

CREATE POLICY atleta_modalidades_admin_all ON atleta_modalidades FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY atleta_modalidades_select_proprio ON atleta_modalidades FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY medalhas_admin_all ON medalhas FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY medalhas_select_proprio ON medalhas FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY estatisticas_admin_all ON estatisticas_atleta FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY estatisticas_select_proprio ON estatisticas_atleta FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY emergencia_admin_all ON info_emergencia FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY emergencia_select_proprio ON info_emergencia FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY emergencia_upsert_proprio ON info_emergencia FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY emergencia_update_proprio ON info_emergencia FOR UPDATE
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY docs_medicos_admin_all ON documentos_medicos FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY docs_medicos_select_proprio ON documentos_medicos FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY perfil_prof_admin_all ON perfil_profissional FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY perfil_prof_select_proprio ON perfil_profissional FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY perfil_prof_upsert_proprio ON perfil_profissional FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY perfil_prof_update_proprio ON perfil_profissional FOR UPDATE
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY inscricoes_admin_all ON inscricoes_competicao FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY inscricoes_select_proprio ON inscricoes_competicao FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY inscricoes_insert_proprio ON inscricoes_competicao FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY cobrancas_admin_all ON cobrancas FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY cobrancas_select_proprio ON cobrancas FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY bolsas_admin_all ON bolsas_patrocinios FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY bolsas_select_proprio ON bolsas_patrocinios FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY notificacoes_admin_all ON notificacoes FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY notificacoes_select_proprio ON notificacoes FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY notificacoes_update_proprio ON notificacoes FOR UPDATE
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

CREATE POLICY tickets_admin_all ON tickets_suporte FOR ALL USING (fn_eh_admin()) WITH CHECK (fn_eh_admin());
CREATE POLICY tickets_select_proprio ON tickets_suporte FOR SELECT
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY tickets_insert_proprio ON tickets_suporte FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
CREATE POLICY tickets_update_proprio ON tickets_suporte FOR UPDATE
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));
