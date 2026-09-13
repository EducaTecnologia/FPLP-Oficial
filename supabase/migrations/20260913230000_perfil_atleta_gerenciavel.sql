-- Perfil do atleta gerenciável: vínculo auth + RLS docs + storage médico

CREATE OR REPLACE FUNCTION public.fn_vincular_atleta_sessao()
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  uid uuid := auth.uid();
  aid uuid;
  uemail text;
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Não autenticado';
  END IF;

  SELECT id INTO aid FROM atletas WHERE usuario_id = uid LIMIT 1;
  IF aid IS NOT NULL THEN
    RETURN aid;
  END IF;

  SELECT email INTO uemail FROM auth.users WHERE id = uid;

  IF uemail IS NULL OR length(trim(uemail)) = 0 THEN
    RETURN NULL;
  END IF;

  UPDATE atletas
  SET usuario_id = uid
  WHERE usuario_id IS NULL
    AND lower(email) = lower(uemail)
  RETURNING id INTO aid;

  RETURN aid;
END;
$$;

REVOKE ALL ON FUNCTION public.fn_vincular_atleta_sessao() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.fn_vincular_atleta_sessao() TO authenticated;

DROP POLICY IF EXISTS docs_medicos_insert_proprio ON documentos_medicos;
CREATE POLICY docs_medicos_insert_proprio ON documentos_medicos FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

DROP POLICY IF EXISTS docs_medicos_update_proprio ON documentos_medicos;
CREATE POLICY docs_medicos_update_proprio ON documentos_medicos FOR UPDATE
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

DROP POLICY IF EXISTS docs_medicos_delete_proprio ON documentos_medicos;
CREATE POLICY docs_medicos_delete_proprio ON documentos_medicos FOR DELETE
  USING (EXISTS (SELECT 1 FROM atletas a WHERE a.id = atleta_id AND a.usuario_id = auth.uid()));

DROP POLICY IF EXISTS storage_docs_medicos_select ON storage.objects;
CREATE POLICY storage_docs_medicos_select ON storage.objects FOR SELECT
  USING (
    bucket_id = 'documentos-medicos'
    AND (
      public.fn_eh_admin()
      OR (storage.foldername(name))[1] IN (
        SELECT a.id::text FROM atletas a WHERE a.usuario_id = auth.uid()
      )
    )
  );

DROP POLICY IF EXISTS storage_docs_medicos_insert ON storage.objects;
CREATE POLICY storage_docs_medicos_insert ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'documentos-medicos'
    AND (
      public.fn_eh_admin()
      OR (storage.foldername(name))[1] IN (
        SELECT a.id::text FROM atletas a WHERE a.usuario_id = auth.uid()
      )
    )
  );

DROP POLICY IF EXISTS storage_docs_medicos_update ON storage.objects;
CREATE POLICY storage_docs_medicos_update ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'documentos-medicos'
    AND (
      public.fn_eh_admin()
      OR (storage.foldername(name))[1] IN (
        SELECT a.id::text FROM atletas a WHERE a.usuario_id = auth.uid()
      )
    )
  )
  WITH CHECK (
    bucket_id = 'documentos-medicos'
    AND (
      public.fn_eh_admin()
      OR (storage.foldername(name))[1] IN (
        SELECT a.id::text FROM atletas a WHERE a.usuario_id = auth.uid()
      )
    )
  );

DROP POLICY IF EXISTS storage_docs_medicos_delete ON storage.objects;
CREATE POLICY storage_docs_medicos_delete ON storage.objects FOR DELETE
  USING (
    bucket_id = 'documentos-medicos'
    AND (
      public.fn_eh_admin()
      OR (storage.foldername(name))[1] IN (
        SELECT a.id::text FROM atletas a WHERE a.usuario_id = auth.uid()
      )
    )
  );
