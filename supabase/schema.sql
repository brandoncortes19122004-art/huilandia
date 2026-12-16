-- =====================================================================
--  HUILANDIA PARAPENTE · Base de datos de reservas (Supabase / PostgreSQL)
--  Ejecutar completo en: Supabase > SQL Editor > New query > Run
--  Se puede ejecutar más de una vez sin romper nada.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Estados posibles de una solicitud ----------
do $$ begin
  create type public.reserva_estado as enum ('pendiente','aprobada','rechazada','cancelada');
exception when duplicate_object then null; end $$;

-- ---------- Tabla principal ----------
create table if not exists public.reservas (
  id              uuid primary key default gen_random_uuid(),
  creada_en       timestamptz not null default now(),
  actualizada_en  timestamptz not null default now(),
  paquete         text not null check (paquete in ('vuelo','aventura','cumple','pedida')),
  nombre          text not null check (char_length(nombre) between 3 and 80),
  telefono        text not null check (telefono ~ '^\+?[0-9]{7,15}$'),
  email           text not null check (char_length(email) <= 120 and email ~* '^[^@\s]+@[^@\s]+\.[a-z]{2,}$'),
  fecha_deseada   date not null,
  pasajeros       smallint not null check (pasajeros between 1 and 10),
  jornada         text not null default 'sin_preferencia'
                  check (jornada in ('sin_preferencia','manana','mediodia','tarde')),
  observaciones   text check (observaciones is null or char_length(observaciones) <= 500),
  idioma          text not null default 'es' check (idioma in ('es','en')),
  estado          public.reserva_estado not null default 'pendiente',
  nota_admin      text check (nota_admin is null or char_length(nota_admin) <= 500)
);

create index if not exists reservas_fecha_idx  on public.reservas (fecha_deseada);
create index if not exists reservas_estado_idx on public.reservas (estado);

-- Evita solicitudes duplicadas activas: mismo teléfono + misma fecha + mismo paquete
create unique index if not exists reservas_sin_duplicados
  on public.reservas (telefono, fecha_deseada, paquete)
  where estado in ('pendiente','aprobada');

-- ---------- Historial de cambios de estado ----------
create table if not exists public.reservas_historial (
  id              bigint generated always as identity primary key,
  reserva_id      uuid not null references public.reservas(id) on delete cascade,
  estado_anterior public.reserva_estado,
  estado_nuevo    public.reserva_estado not null,
  nota            text,
  cambiado_por    uuid,
  cambiado_en     timestamptz not null default now()
);
create index if not exists historial_reserva_idx on public.reservas_historial (reserva_id);

-- ---------- Administradores autorizados ----------
create table if not exists public.administradores (
  user_id   uuid primary key,
  email     text,
  creado_en timestamptz not null default now()
);

create or replace function public.es_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.administradores where user_id = auth.uid());
$$;

-- ---------- Validación en servidor (se ejecuta en cada solicitud nueva) ----------
create or replace function public.validar_reserva()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  hoy date := (now() at time zone 'America/Bogota')::date;
  recientes int;
begin
  -- Limpieza y normalización
  new.nombre        := regexp_replace(btrim(new.nombre), '\s+', ' ', 'g');
  new.email         := lower(btrim(new.email));
  new.telefono      := regexp_replace(new.telefono, '[^0-9+]', '', 'g');
  -- Formato colombiano unificado: 3XXXXXXXXX -> +573XXXXXXXXX
  if new.telefono ~ '^3[0-9]{9}$' then new.telefono := '+57' || new.telefono;
  elsif new.telefono ~ '^57[0-9]{10}$' then new.telefono := '+' || new.telefono;
  end if;
  new.observaciones := nullif(btrim(coalesce(new.observaciones,'')), '');

  -- Una solicitud nueva SIEMPRE queda pendiente: nunca se confirma automáticamente
  new.estado         := 'pendiente';
  new.nota_admin     := null;
  new.creada_en      := now();
  new.actualizada_en := now();

  if new.fecha_deseada < hoy then
    raise exception 'FECHA_PASADA' using errcode = 'P0001';
  end if;
  if new.fecha_deseada > hoy + 365 then
    raise exception 'FECHA_LEJANA' using errcode = 'P0001';
  end if;
  if new.paquete = 'pedida' then
    new.pasajeros := 2;
  end if;

  -- Freno anti-spam: máximo 3 solicitudes por teléfono cada 10 minutos
  select count(*) into recientes from public.reservas
   where telefono = new.telefono and creada_en > now() - interval '10 minutes';
  if recientes >= 3 then
    raise exception 'DEMASIADAS_SOLICITUDES' using errcode = 'P0001';
  end if;

  return new;
end $$;

drop trigger if exists reservas_validar on public.reservas;
create trigger reservas_validar before insert on public.reservas
  for each row execute function public.validar_reserva();

-- ---------- Registro automático del historial ----------
create or replace function public.registrar_cambio_estado()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.actualizada_en := now();
  if new.estado is distinct from old.estado then
    insert into public.reservas_historial (reserva_id, estado_anterior, estado_nuevo, nota, cambiado_por)
    values (new.id, old.estado, new.estado, new.nota_admin, auth.uid());
  end if;
  return new;
end $$;

drop trigger if exists reservas_historial_trg on public.reservas;
create trigger reservas_historial_trg before update on public.reservas
  for each row execute function public.registrar_cambio_estado();

-- Registra también la creación en el historial
create or replace function public.registrar_creacion()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.reservas_historial (reserva_id, estado_anterior, estado_nuevo, nota)
  values (new.id, null, new.estado, 'Solicitud recibida desde la página web');
  return new;
end $$;

drop trigger if exists reservas_creacion_trg on public.reservas;
create trigger reservas_creacion_trg after insert on public.reservas
  for each row execute function public.registrar_creacion();

-- ---------- Seguridad: Row Level Security ----------
alter table public.reservas           enable row level security;
alter table public.reservas_historial enable row level security;
alter table public.administradores    enable row level security;

-- Permisos de columnas: el público solo puede INSERTAR; los admins solo cambian estado y nota
revoke all on public.reservas           from anon, authenticated;
revoke all on public.reservas_historial from anon, authenticated;
revoke all on public.administradores    from anon, authenticated;

grant insert (paquete, nombre, telefono, email, fecha_deseada, pasajeros, jornada, observaciones, idioma)
  on public.reservas to anon, authenticated;
grant select on public.reservas to authenticated;
grant update (estado, nota_admin) on public.reservas to authenticated;
grant select on public.reservas_historial to authenticated;
grant select on public.administradores to authenticated;

drop policy if exists "publico_crea_solicitudes" on public.reservas;
create policy "publico_crea_solicitudes" on public.reservas
  for insert to anon, authenticated
  with check (estado = 'pendiente');

drop policy if exists "admin_lee_reservas" on public.reservas;
create policy "admin_lee_reservas" on public.reservas
  for select to authenticated using (public.es_admin());

drop policy if exists "admin_actualiza_reservas" on public.reservas;
create policy "admin_actualiza_reservas" on public.reservas
  for update to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "admin_lee_historial" on public.reservas_historial;
create policy "admin_lee_historial" on public.reservas_historial
  for select to authenticated using (public.es_admin());

drop policy if exists "admin_se_ve" on public.administradores;
create policy "admin_se_ve" on public.administradores
  for select to authenticated using (user_id = auth.uid());

-- ---------- Señal de actividad (evita que el plan gratuito pause el proyecto) ----------
-- La usa la tarea automática .github/workflows/mantener-activo.yml. No expone datos.
create or replace function public.ping()
returns text language sql stable as $$ select 'ok'::text $$;
revoke all on function public.ping() from public;
grant execute on function public.ping() to anon, authenticated;

-- =====================================================================
--  DESPUÉS de crear tu usuario administrador en Authentication > Users,
--  ejecuta esta línea cambiando el correo por el tuyo:
--
--  insert into public.administradores (user_id, email)
--  select id, email from auth.users where email = 'TU_CORREO@ejemplo.com';
-- =====================================================================
