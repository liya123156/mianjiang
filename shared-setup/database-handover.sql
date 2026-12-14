-- Shared handover records for the 2027 owner-meeting handbook.
-- Reuses the existing authorized BP/project sessions. No new members or sessions
-- are created, and no business-workbench tables/functions are changed.
BEGIN;

CREATE SCHEMA IF NOT EXISTS handover_private;
REVOKE ALL ON SCHEMA handover_private FROM PUBLIC;
GRANT USAGE ON SCHEMA handover_private TO anon, authenticated;

CREATE TABLE IF NOT EXISTS handover_private.checks (
  project_id text NOT NULL CHECK (project_id = 'owner-meeting-2027'),
  check_id text NOT NULL CHECK (check_id ~ '^check[0-8]$'),
  completed boolean NOT NULL,
  version integer NOT NULL CHECK (version > 0),
  updated_by_email text NOT NULL,
  updated_by_name text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (project_id, check_id)
);

CREATE TABLE IF NOT EXISTS handover_private.records (
  id uuid PRIMARY KEY,
  project_id text NOT NULL CHECK (project_id = 'owner-meeting-2027'),
  kind text NOT NULL CHECK (kind IN ('question','note')),
  section text NOT NULL CHECK (char_length(section) BETWEEN 1 AND 120),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 160),
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 12000),
  resolution text NOT NULL DEFAULT '' CHECK (char_length(resolution) <= 12000),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','resolved')),
  version integer NOT NULL DEFAULT 1 CHECK (version > 0),
  request_payload jsonb NOT NULL,
  created_by_email text NOT NULL,
  created_by_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_by_email text NOT NULL,
  updated_by_name text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS handover_private.events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  project_id text NOT NULL CHECK (project_id = 'owner-meeting-2027'),
  entity_type text NOT NULL CHECK (entity_type IN ('check','record')),
  entity_id text NOT NULL,
  event_type text NOT NULL CHECK (event_type IN ('check_saved','record_created','record_updated')),
  actor_email text NOT NULL,
  actor_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  before_payload jsonb,
  after_payload jsonb NOT NULL
);

CREATE INDEX IF NOT EXISTS handover_records_updated_idx
  ON handover_private.records (project_id, updated_at DESC, id);
CREATE INDEX IF NOT EXISTS handover_events_entity_idx
  ON handover_private.events (project_id, entity_type, entity_id, id DESC);

ALTER TABLE handover_private.checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE handover_private.records ENABLE ROW LEVEL SECURITY;
ALTER TABLE handover_private.events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA handover_private FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA handover_private FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION handover_private.check_json(c handover_private.checks)
RETURNS jsonb LANGUAGE sql IMMUTABLE SECURITY INVOKER SET search_path = '' AS $$
  SELECT jsonb_build_object('id',c.check_id,'completed',c.completed,'version',c.version,
    'updatedBy',c.updated_by_name,'updatedAt',c.updated_at)
$$;

CREATE OR REPLACE FUNCTION handover_private.record_json(r handover_private.records)
RETURNS jsonb LANGUAGE sql IMMUTABLE SECURITY INVOKER SET search_path = '' AS $$
  SELECT jsonb_build_object('id',r.id,'kind',r.kind,'section',r.section,'title',r.title,
    'body',r.body,'resolution',r.resolution,'status',r.status,'version',r.version,
    'createdBy',r.created_by_name,'createdAt',r.created_at,
    'updatedBy',r.updated_by_name,'updatedAt',r.updated_at)
$$;

-- A token check is required on every call. The project already uses custom BP
-- sessions, so authorization is based on those server-owned sessions/members,
-- not a browser-provided actor or a fabricated auth.uid()/JWT identity.
CREATE OR REPLACE FUNCTION handover_private.api(p_token text,p_action text,p_args jsonb DEFAULT '{}')
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  m public.wb_members;
  c handover_private.checks;
  r handover_private.records;
  project constant text := 'owner-meeting-2027';
  actor_name text;
  cid text;
  rid uuid;
  expected integer;
  completed_value boolean;
  kind_value text;
  section_value text;
  title_value text;
  body_value text;
  resolution_value text;
  status_value text;
  requested jsonb;
  old_data jsonb;
  new_data jsonb;
  target_type text;
  target_id text;
BEGIN
  IF p_token IS NULL OR char_length(p_token) < 16 OR char_length(p_token) > 512 THEN
    RAISE EXCEPTION USING ERRCODE='28000', MESSAGE='工号会话已过期，请重新进入';
  END IF;
  SELECT mm.* INTO m
  FROM public.wb_code_sessions ss
  JOIN public.wb_members mm ON mm.email=ss.email
  WHERE ss.token_hash=md5(p_token) AND ss.expires_at>now() AND mm.enabled;
  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE='28000', MESSAGE='工号会话已过期，请重新进入';
  END IF;
  IF m.role NOT IN ('project','collaborator') THEN
    RAISE EXCEPTION USING ERRCODE='42501', MESSAGE='当前账号未获得交接记录权限';
  END IF;
  actor_name := coalesce(nullif(btrim(m.display_name),''),'已授权BP');
  IF p_args IS NULL OR jsonb_typeof(p_args)<>'object' OR octet_length(p_args::text)>150000 THEN
    RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='交接记录的参数不正确';
  END IF;

  IF p_action='load' THEN
    RETURN jsonb_build_object('projectId',project,
      'member',jsonb_build_object('name',actor_name,'role',m.role),
      'serverTime',now(),
      'checks',(SELECT jsonb_agg(CASE WHEN h.check_id IS NULL THEN
        jsonb_build_object('id','check'||n,'completed',false,'version',0,'updatedBy',NULL,'updatedAt',NULL)
        ELSE handover_private.check_json(h) END ORDER BY n)
        FROM generate_series(0,8) n
        LEFT JOIN handover_private.checks h ON h.project_id=project AND h.check_id='check'||n),
      'records',(SELECT coalesce(jsonb_agg(handover_private.record_json(v) ORDER BY v.updated_at DESC,v.id),'[]'::jsonb)
        FROM handover_private.records v WHERE v.project_id=project));

  ELSIF p_action='save-check' THEN
    cid := p_args->>'id';
    IF cid IS NULL OR cid !~ '^check[0-8]$' OR jsonb_typeof(p_args->'completed') IS DISTINCT FROM 'boolean'
       OR jsonb_typeof(p_args->'expectedVersion') IS DISTINCT FROM 'number'
       OR (p_args->>'expectedVersion') !~ '^[0-9]{1,9}$' THEN
      RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='请确认通关项目、完成状态和版本';
    END IF;
    expected := (p_args->>'expectedVersion')::integer;
    completed_value := (p_args->>'completed')::boolean;
    PERFORM pg_advisory_xact_lock(hashtext('wb-handover:'||project||':'||cid));
    SELECT h.* INTO c FROM handover_private.checks h
      WHERE h.project_id=project AND h.check_id=cid FOR UPDATE;
    IF coalesce(c.version,0)<>expected THEN
      RAISE EXCEPTION USING ERRCODE='40001', MESSAGE='此项进度已由其他人更新，请刷新后再保存';
    END IF;
    old_data := CASE WHEN c.check_id IS NULL THEN
      jsonb_build_object('id',cid,'completed',false,'version',0,'updatedBy',NULL,'updatedAt',NULL)
      ELSE handover_private.check_json(c) END;
    IF c.check_id IS NOT NULL AND c.completed=completed_value THEN
      RETURN jsonb_build_object('check',old_data);
    END IF;
    INSERT INTO handover_private.checks(project_id,check_id,completed,version,updated_by_email,updated_by_name,updated_at)
      VALUES(project,cid,completed_value,expected+1,m.email,actor_name,now())
      ON CONFLICT (project_id,check_id) DO UPDATE SET completed=EXCLUDED.completed,
        version=EXCLUDED.version,updated_by_email=EXCLUDED.updated_by_email,
        updated_by_name=EXCLUDED.updated_by_name,updated_at=EXCLUDED.updated_at
      RETURNING * INTO c;
    new_data := handover_private.check_json(c);
    INSERT INTO handover_private.events(project_id,entity_type,entity_id,event_type,actor_email,actor_name,before_payload,after_payload)
      VALUES(project,'check',cid,'check_saved',m.email,actor_name,old_data,new_data);
    RETURN jsonb_build_object('check',new_data);

  ELSIF p_action='create-record' THEN
    IF coalesce(p_args->>'requestId','') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
      RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='记录编号不正确，请重新打开记录表单';
    END IF;
    rid := (p_args->>'requestId')::uuid;
    kind_value := p_args->>'kind';
    section_value := btrim(coalesce(p_args->>'section',''));
    title_value := btrim(coalesce(p_args->>'title',''));
    body_value := btrim(coalesce(p_args->>'body',''));
    IF kind_value IS NULL OR kind_value NOT IN ('question','note')
       OR char_length(section_value) NOT BETWEEN 1 AND 120
       OR char_length(title_value) NOT BETWEEN 1 AND 160
       OR char_length(body_value) NOT BETWEEN 1 AND 12000 THEN
      RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='请填写对应章节、标题和具体内容；标题不超过160字，内容不超过12000字';
    END IF;
    requested := jsonb_build_object('kind',kind_value,'section',section_value,'title',title_value,'body',body_value);
    PERFORM pg_advisory_xact_lock(hashtext('wb-handover-record:'||rid::text));
    SELECT v.* INTO r FROM handover_private.records v WHERE v.id=rid FOR UPDATE;
    IF FOUND THEN
      IF r.project_id<>project OR r.created_by_email<>m.email OR r.request_payload<>requested THEN
        RAISE EXCEPTION USING ERRCODE='40001', MESSAGE='该记录编号已被使用，请刷新后重新提交';
      END IF;
      RETURN jsonb_build_object('record',handover_private.record_json(r));
    END IF;
    INSERT INTO handover_private.records(id,project_id,kind,section,title,body,request_payload,
      created_by_email,created_by_name,updated_by_email,updated_by_name)
      VALUES(rid,project,kind_value,section_value,title_value,body_value,requested,
        m.email,actor_name,m.email,actor_name) RETURNING * INTO r;
    new_data := handover_private.record_json(r);
    INSERT INTO handover_private.events(project_id,entity_type,entity_id,event_type,actor_email,actor_name,after_payload)
      VALUES(project,'record',rid::text,'record_created',m.email,actor_name,new_data);
    RETURN jsonb_build_object('record',new_data);

  ELSIF p_action='update-record' THEN
    IF coalesce(p_args->>'id','') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       OR jsonb_typeof(p_args->'expectedVersion') IS DISTINCT FROM 'number'
       OR (p_args->>'expectedVersion') !~ '^[0-9]{1,9}$' THEN
      RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='请确认记录编号和版本';
    END IF;
    rid := (p_args->>'id')::uuid;
    expected := (p_args->>'expectedVersion')::integer;
    SELECT v.* INTO r FROM handover_private.records v
      WHERE v.id=rid AND v.project_id=project FOR UPDATE;
    IF NOT FOUND THEN
      RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='未找到这条交接记录，请刷新';
    END IF;
    IF r.version<>expected THEN
      RAISE EXCEPTION USING ERRCODE='40001', MESSAGE='这条记录已由其他人更新，请刷新后再保存';
    END IF;
    title_value := CASE WHEN p_args ? 'title' THEN btrim(coalesce(p_args->>'title','')) ELSE r.title END;
    body_value := CASE WHEN p_args ? 'body' THEN btrim(coalesce(p_args->>'body','')) ELSE r.body END;
    resolution_value := CASE WHEN p_args ? 'resolution' THEN btrim(coalesce(p_args->>'resolution','')) ELSE r.resolution END;
    status_value := CASE WHEN p_args ? 'status' THEN p_args->>'status' ELSE r.status END;
    IF char_length(title_value) NOT BETWEEN 1 AND 160
       OR char_length(body_value) NOT BETWEEN 1 AND 12000
       OR char_length(resolution_value)>12000
       OR status_value IS NULL OR status_value NOT IN ('open','resolved') THEN
      RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='请确认标题、内容和处理状态；内容或处理结果不超过12000字';
    END IF;
    old_data := handover_private.record_json(r);
    IF (r.title,r.body,r.resolution,r.status) IS NOT DISTINCT FROM
       (title_value,body_value,resolution_value,status_value) THEN
      RETURN jsonb_build_object('record',old_data);
    END IF;
    UPDATE handover_private.records SET title=title_value,body=body_value,
      resolution=resolution_value,status=status_value,version=version+1,
      updated_by_email=m.email,updated_by_name=actor_name,updated_at=now()
      WHERE id=rid AND project_id=project RETURNING * INTO r;
    new_data := handover_private.record_json(r);
    INSERT INTO handover_private.events(project_id,entity_type,entity_id,event_type,actor_email,actor_name,before_payload,after_payload)
      VALUES(project,'record',rid::text,'record_updated',m.email,actor_name,old_data,new_data);
    RETURN jsonb_build_object('record',new_data);

  ELSIF p_action='history' THEN
    IF p_args ? 'checkId' AND NOT (p_args ? 'recordId')
       AND coalesce(p_args->>'checkId','') ~ '^check[0-8]$' THEN
      target_type := 'check'; target_id := p_args->>'checkId';
    ELSIF p_args ? 'recordId' AND NOT (p_args ? 'checkId')
       AND coalesce(p_args->>'recordId','') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN
      target_type := 'record'; target_id := ((p_args->>'recordId')::uuid)::text;
    ELSE
      RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='请选择要查看的交接记录';
    END IF;
    RETURN jsonb_build_object('events',
      (SELECT coalesce(jsonb_agg(jsonb_build_object('id',e.id,'type',e.event_type,
        'actorName',e.actor_name,'createdAt',e.created_at,'before',e.before_payload,'after',e.after_payload)
        ORDER BY e.id DESC),'[]'::jsonb)
       FROM (SELECT * FROM handover_private.events h WHERE h.project_id=project
         AND h.entity_type=target_type AND h.entity_id=target_id ORDER BY h.id DESC LIMIT 100) e));

  ELSE
    RAISE EXCEPTION USING ERRCODE='22023', MESSAGE='不支持的交接记录操作';
  END IF;
END
$$;

-- Only the wrapper is exposed to PostgREST. The private implementation checks
-- the existing server session on every read and write, including history.
CREATE OR REPLACE FUNCTION public.wb_handover_api(p_token text,p_action text,p_args jsonb DEFAULT '{}')
RETURNS jsonb LANGUAGE sql SECURITY INVOKER SET search_path = '' AS $$
  SELECT handover_private.api(p_token,p_action,p_args)
$$;

REVOKE ALL ON FUNCTION handover_private.check_json(handover_private.checks),
  handover_private.record_json(handover_private.records),
  handover_private.api(text,text,jsonb),
  public.wb_handover_api(text,text,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION handover_private.api(text,text,jsonb),
  public.wb_handover_api(text,text,jsonb) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
COMMIT;
