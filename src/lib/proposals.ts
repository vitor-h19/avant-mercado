import { z } from "zod";

export const PROPOSAL_ROLES = ["sindico", "morador", "administradora"] as const;

export const ROLE_LABELS: Record<(typeof PROPOSAL_ROLES)[number], string> = {
  sindico: "Síndico(a)",
  morador: "Morador(a)",
  administradora: "Administradora",
};

export const proposalSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(8).max(30),
  condominium: z.string().trim().min(2).max(160),
  city: z.string().trim().min(2).max(120),
  units: z.number().int().min(1).max(100000).nullable(),
  role: z.enum(PROPOSAL_ROLES),
  message: z.string().trim().max(2000),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200),
});

export type ProposalInput = z.infer<typeof proposalSchema>;
