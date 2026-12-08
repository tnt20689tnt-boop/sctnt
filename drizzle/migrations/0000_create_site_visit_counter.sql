CREATE TABLE public.site_visit_totals (
  id TEXT PRIMARY KEY,
  total BIGINT NOT NULL DEFAULT 0 CHECK (total >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.site_visit_totals (id, total)
VALUES ('website', 404);

GRANT SELECT ON public.site_visit_totals TO anon;
GRANT SELECT ON public.site_visit_totals TO authenticated;
GRANT ALL ON public.site_visit_totals TO service_role;

ALTER TABLE public.site_visit_totals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read the website visit total"
ON public.site_visit_totals
FOR SELECT
TO anon, authenticated
USING (id = 'website');

CREATE OR REPLACE FUNCTION public.record_site_visit()
RETURNS BIGINT
LANGUAGE SQL
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.site_visit_totals
  SET total = total + 1,
      updated_at = now()
  WHERE id = 'website'
  RETURNING total;
$$;

REVOKE ALL ON FUNCTION public.record_site_visit() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_site_visit() TO anon, authenticated, service_role;