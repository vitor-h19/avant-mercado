import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PROPOSAL_ROLES, ROLE_LABELS, proposalSchema } from "@/lib/proposals";
import { submitProposal } from "@/lib/proposals.functions";
import { cn } from "@/lib/utils";

type Role = (typeof PROPOSAL_ROLES)[number];

export function ProposalForm() {
  const send = useServerFn(submitProposal);
  const [role, setRole] = useState<Role>("sindico");
  const [formError, setFormError] = useState<string | null>(null);
  const mutation = useMutation({ mutationFn: send });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const text = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value : "";
    };
    const unitsText = text("units").trim();
    const parsed = proposalSchema.safeParse({
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      condominium: text("condominium"),
      city: text("city"),
      units: unitsText ? Number(unitsText) : null,
      role,
      message: text("message"),
      trap: text("website"),
    });
    if (!parsed.success) {
      setFormError("Confira os campos: há algum dado faltando ou inválido.");
      return;
    }
    setFormError(null);
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.data?.ok) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-8"
      >
        <CheckCircle2 className="size-10 text-primary-glow" aria-hidden />
        <h3 className="font-display text-2xl font-bold italic">Pedido recebido!</h3>
        <p className="text-muted-foreground">
          Obrigado pelo interesse. Recebemos os dados do seu condomínio e vamos entrar em contato.
        </p>
      </div>
    );
  }

  const failed = mutation.isError || mutation.data?.ok === false;

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-5 rounded-xl border border-border bg-card p-6 sm:p-8"
      noValidate
    >
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-medium">Você é</legend>
        <div className="flex flex-wrap gap-2">
          {PROPOSAL_ROLES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={role === option}
              onClick={() => setRole(option)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                role === option
                  ? "border-primary-glow bg-primary text-primary-foreground"
                  : "border-input text-muted-foreground hover:text-foreground",
              )}
            >
              {ROLE_LABELS[option]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Seu nome</Label>
          <Input id="name" name="name" autoComplete="name" required maxLength={120} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Telefone / WhatsApp</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="condominium">Nome do condomínio</Label>
          <Input id="condominium" name="condominium" required maxLength={160} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Cidade</Label>
          <Input id="city" name="city" required maxLength={120} />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="units">Número de unidades (opcional)</Label>
        <Input id="units" name="units" type="number" inputMode="numeric" min={1} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Mensagem (opcional)</Label>
        <Textarea id="message" name="message" rows={4} maxLength={2000} />
      </div>

      <div className="hidden" aria-hidden>
        <label htmlFor="website">Site</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {formError ? (
        <p role="alert" className="text-sm text-destructive">
          {formError}
        </p>
      ) : null}
      {failed ? (
        <p role="alert" className="text-sm text-destructive">
          Não foi possível enviar seu pedido agora. Tente de novo em instantes.
        </p>
      ) : null}

      <Button type="submit" variant="brand" size="xl" disabled={mutation.isPending}>
        {mutation.isPending ? "Enviando…" : "Enviar pedido de proposta"}
      </Button>
    </form>
  );
}
