-- Allow explicit, unpriced expense drafts without replacing the installed RPC.
-- Patch only its existing unit-price validation; preserve scope, locks, duplicate
-- checks, proof/date checks, WeChat configuration handling, owner and privileges.
-- No existing expense or audit records are updated.
DO $patch$
DECLARE
  definition text;
  original_validation constant text := $original$   IF jsonb_typeof(p_payload->'priceCents') IS DISTINCT FROM 'number' THEN RAISE EXCEPTION '实际单价须为大于0的分币整数'; END IF;
   unit_cents:=(p_payload->>'priceCents')::numeric;
   IF unit_cents<=0 OR unit_cents<>trunc(unit_cents) OR unit_cents>9007199254740991 THEN RAISE EXCEPTION '实际单价须为大于0的有效分币整数'; END IF;$original$;
  updated_validation constant text := $updated$   -- wb_expense_price_drafts_v1
   IF p_payload->'pricePending'='true'::jsonb
     AND (NOT (p_payload ? 'priceCents') OR p_payload->'priceCents'='null'::jsonb) THEN
     unit_cents:=NULL;
     p_payload:=p_payload-'priceCents'-'amountCents';
   ELSE
     IF jsonb_typeof(p_payload->'priceCents') IS DISTINCT FROM 'number' THEN RAISE EXCEPTION '实际单价须为大于0的分币整数'; END IF;
     unit_cents:=(p_payload->>'priceCents')::numeric;
     IF unit_cents<=0 OR unit_cents<>trunc(unit_cents) OR unit_cents>9007199254740991 THEN RAISE EXCEPTION '实际单价须为大于0的有效分币整数'; END IF;
     p_payload:=p_payload-'pricePending';
   END IF;$updated$;
BEGIN
  SELECT pg_get_functiondef('public.wb_save_item(text,text,text,text,text,jsonb,timestamptz)'::regprocedure) INTO definition;
  IF position(updated_validation IN definition)>0 THEN
    RETURN;
  END IF;
  IF position('wb_expense_price_drafts_v1' IN definition)>0
     OR position(original_validation IN definition)=0
     OR length(definition)-length(replace(definition,original_validation,''))<>length(original_validation) THEN
    RAISE EXCEPTION 'Expense price validation differs from the expected source; review before changing it';
  END IF;
  EXECUTE replace(definition,original_validation,updated_validation);
END
$patch$;
