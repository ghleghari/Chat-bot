-- Run this in Supabase SQL editor to create the pitches table
create extension if not exists "uuid-ossp";
create table if not exists public.pitches (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id),
  idea text,
  pitch text,
  created_at timestamptz default now()
);
