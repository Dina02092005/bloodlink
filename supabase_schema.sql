-- Create Donors Table
create table public.donors (
  id uuid references auth.users not null primary key,
  name text not null,
  email text,
  phone text not null,
  blood_group text not null,
  city text not null,
  availability boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Requests Table
create table public.requests (
  id uuid default gen_random_uuid() primary key,
  patient_name text not null,
  blood_group text not null,
  units int not null,
  hospital text not null,
  city text not null,
  urgency text not null,
  contact_number text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.donors enable row level security;
alter table public.requests enable row level security;

-- Create Policies (Simple for demo)
-- Allow public insert to requests (anyone can request)
create policy "Enable insert for all" on "public"."requests"
as PERMISSIVE for INSERT
to public
with check (true);

-- Allow public read of requests
create policy "Enable read for all" on "public"."requests"
as PERMISSIVE for SELECT
to public
using (true);

-- Allow authenticated users to insert donors (or public if you want open registration without auth flow strictness)
-- For this app, we used supabase.auth.signUp so user is authenticated when inserting into donors if we use the returned session.
-- However, our API route uses the SERVICE_ROLE key or ANON key.
-- If using Anon key, we need public insert if RLS is on.
create policy "Enable insert for all" on "public"."donors"
as PERMISSIVE for INSERT
to public
with check (true);

-- Allow read for finding donors
create policy "Enable read for all" on "public"."donors"
as PERMISSIVE for SELECT
to public
using (true);
