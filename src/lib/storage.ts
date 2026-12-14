import { getBrowserClient } from "./browser-client";

export async function uploadMediaFile(file: File): Promise<string> {
  const supabase = getBrowserClient();
  const path = `media/${Date.now()}-${file.name}`;
  const { data, error } = await supabase.storage.from("bloodline-media").upload(path, file);
  if (error) throw error;
  const { data: publicData } = supabase.storage.from("bloodline-media").getPublicUrl(path);
  return publicData.publicUrl;
}
