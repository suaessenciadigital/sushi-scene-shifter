import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export async function mediaUrl(path: string | null) {
  if (!path || !path.startsWith("media/")) return path;
  const { data, error } = await supabase.storage.from("media").createSignedUrl(path.slice(6), 3600);
  if (error) throw error;
  return data.signedUrl;
}

export const settingsQuery = queryOptions({
  queryKey: ["site_settings"], staleTime: 60000, refetchInterval: 1800000,
  queryFn: async () => {
    const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (error) throw error;
    return data ? { ...data, logo_url: await mediaUrl(data.logo_url), logo_path: data.logo_url } : null;
  },
});

export const dbProductsQuery = queryOptions({
  queryKey: ["products"], staleTime: 60000, refetchInterval: 1800000,
  queryFn: async () => {
    const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return Promise.all((data ?? []).map(async p => ({ ...p, image_url: await mediaUrl(p.image_url) })));
  },
});

export async function uploadImage(file: File) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
    throw new Error("Escolha uma imagem PNG, JPG ou WebP de até 5 MB.");
  }
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
  if (error) throw new Error("Não foi possível enviar a imagem. Tente novamente.");
  return { path: `media/${path}`, url: await mediaUrl(`media/${path}`) };
}
