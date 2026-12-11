-- Ejecuta este script en Supabase > SQL Editor (una sola vez).
-- Agrega las opciones "Destacado" y "Oculto" a los proyectos.

alter table public.projects add column if not exists featured boolean not null default false;
alter table public.projects add column if not exists hidden boolean not null default false;

-- Garantiza que solo un proyecto pueda estar destacado a la vez.
create unique index if not exists projects_un_solo_destacado on public.projects ((true)) where featured;
