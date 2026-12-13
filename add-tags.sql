-- Add user-defined tags to existing diary posts without deleting any posts.
alter table public.diary_posts
add column if not exists tags text[] not null default '{}';

-- Keep the public website able to read tags and authenticated admin able to save them.
grant select on public.diary_posts to anon, authenticated;
grant insert, update, delete on public.diary_posts to authenticated;
