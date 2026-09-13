-- Fase 7: admins podem ler/atualizar qualquer perfil
CREATE POLICY perfis_admin_update ON perfis
  FOR UPDATE
  USING (fn_eh_admin())
  WITH CHECK (fn_eh_admin());

CREATE POLICY perfis_admin_select_all ON perfis
  FOR SELECT
  USING (fn_eh_admin());
