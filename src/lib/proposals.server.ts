import { notifyOwner } from "@lovable.dev/email-js";

import { ROLE_LABELS, type ProposalInput } from "./proposals";

export async function saveProposal(data: ProposalInput): Promise<{ ok: boolean }> {
  const { trap, ...fields } = data;
  const id = crypto.randomUUID();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("proposal_requests").insert({
    id,
    name: fields.name,
    email: fields.email,
    phone: fields.phone,
    condominium: fields.condominium,
    city: fields.city,
    units: fields.units,
    role: fields.role,
    message: fields.message || null,
  });
  if (error) {
    console.error("proposal insert failed", error.message);
    return { ok: false };
  }
  if (trap) return { ok: true }; // likely a bot: stored, not emailed

  await notifyOwner(
    {
      subject: "Novo pedido de proposta pelo site",
      text: [
        `Nome: ${fields.name}`,
        `Perfil: ${ROLE_LABELS[fields.role]}`,
        `E-mail: ${fields.email}`,
        `Telefone: ${fields.phone}`,
        `Condomínio: ${fields.condominium}`,
        `Cidade: ${fields.city}`,
        `Unidades: ${fields.units ?? "não informado"}`,
        "",
        fields.message || "(sem mensagem)",
      ].join("\n"),
      replyTo: fields.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `proposal-${id}` },
  );
  return { ok: true };
}
