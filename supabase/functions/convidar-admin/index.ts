import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

type Body = {
  email?: string;
  nome?: string;
  papel?: string;
  rotulo?: string;
  redirectTo?: string;
};

const ADMIN_PAPEIS = new Set([
  "super_admin",
  "secretario_tecnico",
  "medico_avaliador",
  "ouvidor",
]);

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return json({ error: "Não autenticado" }, 401);
    }

    const caller = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const admin = createClient(supabaseUrl, serviceKey);

    const { data: userData, error: userErr } = await caller.auth.getUser();
    if (userErr || !userData.user) {
      return json({ error: "Sessão inválida" }, 401);
    }

    const { data: isAdmin, error: adminErr } = await caller.rpc("fn_eh_admin");
    if (adminErr || !isAdmin) {
      const { data: roles } = await admin
        .from("papeis_usuario")
        .select("papel")
        .eq("perfil_id", userData.user.id)
        .eq("status", "ativo")
        .in("papel", [...ADMIN_PAPEIS]);
      if (!roles?.length) {
        return json({ error: "Apenas administradores podem convidar" }, 403);
      }
    }

    const body = (await req.json()) as Body;
    const email = (body.email || "").trim().toLowerCase();
    const nome = (body.nome || "").trim() || email.split("@")[0];
    const papel = (body.papel || "secretario_tecnico").trim();
    const rotulo = (body.rotulo || "Administrador").trim();
    const redirectTo = body.redirectTo || "http://localhost:5173/redefinir-senha?portal=admin";

    if (!email.includes("@")) {
      return json({ error: "E-mail inválido" }, 400);
    }
    if (!ADMIN_PAPEIS.has(papel)) {
      return json({ error: "Papel inválido" }, 400);
    }

    let userId: string | undefined;
    let invited = false;

    const { data: invitedData, error: inviteErr } = await admin.auth.admin.inviteUserByEmail(email, {
      data: { nome },
      redirectTo,
    });

    if (!inviteErr && invitedData.user) {
      userId = invitedData.user.id;
      invited = true;
    } else {
      const { data: listed, error: listErr } = await admin.auth.admin.listUsers({ perPage: 1000 });
      if (listErr) {
        return json({ error: inviteErr?.message || listErr.message }, 400);
      }
      const existing = listed.users.find((u) => (u.email || "").toLowerCase() === email);
      if (!existing) {
        return json({ error: inviteErr?.message || "Não foi possível convidar o usuário" }, 400);
      }
      userId = existing.id;
    }

    await admin.from("perfis").upsert({ id: userId, nome, email });

    const { data: papelRow, error: papelErr } = await admin
      .from("papeis_usuario")
      .upsert(
        { perfil_id: userId, papel, rotulo, status: "ativo" },
        { onConflict: "perfil_id,papel" }
      )
      .select("id, papel, rotulo, status, ultimo_acesso, perfil_id")
      .single();

    if (papelErr) {
      return json({ error: papelErr.message }, 400);
    }

    await admin.from("logs_auditoria").insert({
      usuario_nome: userData.user.email || "admin",
      acao: "Convite de administrador",
      categoria: "settings",
      detalhes: `${invited ? "Convite enviado" : "Papel concedido"}: ${papel} → ${email}`,
    });

    return json({
      ok: true,
      invited,
      existing: !invited,
      userId,
      papel: papelRow,
      message: invited
        ? "Convite enviado por e-mail e papel concedido."
        : "Conta já existia — papel administrativo concedido.",
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Erro interno";
    return json({ error: message }, 500);
  }
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
