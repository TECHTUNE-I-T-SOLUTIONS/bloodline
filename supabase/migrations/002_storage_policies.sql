-- Storage bucket for article images and media.
insert into storage.buckets (id, name, public)
values ('bloodline-media', 'bloodline-media', true)
on conflict (id) do nothing;

create policy "bloodline_media_public_read"
  on storage.objects for select
  using (bucket_id = 'bloodline-media');

create policy "bloodline_media_insert_admin"
  on storage.objects for insert
  to authenticated
  with check (exists (select 1 from public.admin_profiles where id = auth.uid()));

create policy "bloodline_media_update_admin"
  on storage.objects for update
  to authenticated
  using (exists (select 1 from public.admin_profiles where id = auth.uid()));

create policy "bloodline_media_delete_admin"
  on storage.objects for delete
  to authenticated
  using (exists (select 1 from public.admin_profiles where id = auth.uid()));
