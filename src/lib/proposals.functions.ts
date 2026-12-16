import { createServerFn } from "@tanstack/react-start";

import { proposalSchema } from "./proposals";
import { saveProposal } from "./proposals.server";

export const submitProposal = createServerFn({ method: "POST" })
  .inputValidator((d) => proposalSchema.parse(d))
  .handler(async ({ data }) => saveProposal(data));
