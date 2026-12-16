CREATE TABLE public.proposal_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  condominium text NOT NULL,
  city text NOT NULL,
  units integer,
  role text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX proposal_requests_created_at_idx ON public.proposal_requests (created_at DESC);
GRANT ALL ON public.proposal_requests TO service_role;
ALTER TABLE public.proposal_requests ENABLE ROW LEVEL SECURITY;