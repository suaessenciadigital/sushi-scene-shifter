import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { dbProductsQuery, uploadImage, settingsQuery } from "@/lib/site-data";
import { brl, categories } from "@/lib/sushi-data";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Painel — Kaizen Sushi" }, { name: "description", content: "Painel do restaurante." }, { property: "og:title", content: "Painel" }, { property: "og:description", content: "Painel do restaurante." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-hidden focus:border-primary";
const card = "border-b border-border py-6";

function Admin() {
  const qc = useQueryClient(); const nav = useNavigate();
  const isAdmin = useQuery({
    queryKey: ["is_admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", u.user?.id ?? "").eq("role", "admin");
      return (data?.length ?? 0) > 0;
    },
  });
  const signOut = async () => { await qc.cancelQueries(); qc.clear(); await supabase.auth.signOut(); nav({ to: "/auth", replace: true }); };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <h1 className="font-display text-2xl text-foreground">Painel</h1>
          <div className="flex gap-4 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground">Ver site</Link>
            <Button onClick={signOut} className="text-muted-foreground hover:text-foreground">Sair</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-8 px-6 py-10">
        {isAdmin.isPending ? <p className="text-muted-foreground">Carregando…</p> : !isAdmin.data ? (
          <p className={card + " text-foreground"}>Sua conta não tem permissão de administrador.</p>
        ) : (<><ProfileForm /><BrandForm /><ProductForm /><ProductList /></>)}
      </main>
    </div>
  );
}

function BrandForm() {
  const qc = useQueryClient();
  const { data } = useQuery(settingsQuery);
  const [name, setName] = useState<string | null>(null);
  const [logo, setLogo] = useState<string | null | undefined>(undefined);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const save = useMutation({
    mutationFn: async () => {
      const patch: { brand_name?: string; logo_url?: string | null; updated_at: string } = { updated_at: new Date().toISOString() };
      if (name !== null) patch.brand_name = name;
      if (logo !== undefined) patch.logo_url = logo;
      const { error } = await supabase.from("site_settings").update(patch).eq("id", 1).select("id").single();
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["site_settings"] }); setSaved(true); },
  });
  const shownLogo = logo === undefined ? data?.logo_url : preview;
  return (
    <section className={card}>
      <h2 className="text-xl font-semibold text-foreground">Logomarca</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
        <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background">
          {shownLogo ? <img src={shownLogo} alt="Logo atual" className="h-full w-full object-contain" /> : <span className="text-xs text-muted-foreground">Sem logo</span>}
        </div>
        <div className="space-y-3">
          <input aria-label="Nome do restaurante" placeholder="Nome do restaurante" value={name ?? data?.brand_name ?? ""} onChange={(e) => { setName(e.target.value); setSaved(false); }} className={input} />
          <div className="flex flex-wrap items-center gap-3">
            <label className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm text-foreground hover:border-primary">
              Escolher imagem
              <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Enviar logomarca" disabled={uploading} className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; setUploading(true); setUploadError(""); try { const uploaded = await uploadImage(f); setLogo(uploaded.path); setPreview(uploaded.url); setSaved(false); } catch (error) { setUploadError(error instanceof Error ? error.message : "Não foi possível enviar a imagem."); } finally { setUploading(false); } }} />
            </label>
            {shownLogo && <Button onClick={() => { setLogo(null); setPreview(null); setSaved(false); }} className="text-sm text-muted-foreground hover:text-foreground">Remover logo</Button>}
            <Button onClick={() => save.mutate()} disabled={save.isPending || uploading} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Salvar</Button>
            {uploading && <span className="text-sm text-muted-foreground">Enviando imagem…</span>}
            {uploadError && <span role="alert" className="text-sm text-destructive">{uploadError}</span>}
            {saved && <span className="text-sm text-primary">Salvo!</span>}
            {save.isError && <span className="text-sm text-destructive">Não foi possível salvar.</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductForm() {
  const qc = useQueryClient();
  const [form, setForm] = useState({ name: "", description: "", price: "", category: categories[1] ?? "Sashimi" });
  const [image, setImage] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const add = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("products").insert({ name: form.name.trim(), description: form.description, price: Number(form.price.replace(",", ".")), category: form.category, image_url: image });
      if (error) throw error;
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["products"] }); setForm({ ...form, name: "", description: "", price: "" }); setImage(null); setPreview(null); },
  });
  const submit = (e: FormEvent) => { e.preventDefault(); add.mutate(); };
  return (
    <form onSubmit={submit} className={card + " space-y-3"}>
      <h2 className="text-xl font-semibold text-foreground">Novo produto</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input required aria-label="Nome do produto" placeholder="Nome do produto" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
        <input required aria-label="Preço" placeholder="Preço (ex.: 29,90)" inputMode="decimal" pattern="[0-9]+([,.][0-9]{1,2})?" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={input} />
        <select aria-label="Categoria" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-input px-4 py-2 text-sm text-foreground">
          {preview ? <img src={preview} alt="" className="h-8 w-8 rounded object-cover" /> : null}
          {image ? "Trocar foto" : "Escolher foto"}
          <input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Enviar foto do produto" disabled={uploading} className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; setUploading(true); setUploadError(""); try { const uploaded = await uploadImage(f); setImage(uploaded.path); setPreview(uploaded.url); } catch (error) { setUploadError(error instanceof Error ? error.message : "Não foi possível enviar a imagem."); } finally { setUploading(false); } }} />
        </label>
      </div>
      <textarea aria-label="Descrição" placeholder="Descrição" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={input} rows={2} />
      <Button disabled={add.isPending || uploading} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Adicionar ao cardápio</Button>
      {uploadError && <p role="alert" className="text-sm text-destructive">{uploadError}</p>}
      {uploading && <p className="text-sm text-muted-foreground">Enviando foto…</p>}
      {add.isSuccess && <p className="text-sm text-primary">Produto cadastrado.</p>}
      {add.isError && <p className="text-sm text-destructive">Não foi possível salvar o produto.</p>}
    </form>
  );
}

function ProductList() {
  const qc = useQueryClient();
  const { data = [] } = useQuery(dbProductsQuery);
  const del = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("products").delete().eq("id", id); if (error) throw error; },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
  return (
    <section className={card}>
      <h2 className="text-xl font-semibold text-foreground">Produtos cadastrados</h2>
      {del.isError && <p role="alert" className="mt-2 text-sm text-destructive">Não foi possível excluir o produto.</p>}
      {data.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">Nenhum produto cadastrado ainda.</p> : (
        <ul className="mt-4 divide-y divide-border">
          {data.map((p) => (
            <li key={p.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3">
              <div className="h-12 w-12 overflow-hidden rounded-xl bg-background">{p.image_url && <img src={p.image_url} alt="" className="h-full w-full object-cover" />}</div>
              <div className="min-w-0"><p className="truncate text-foreground">{p.name}</p><p className="text-sm text-muted-foreground">{p.category} · {brl(Number(p.price))}</p></div>
              <Button variant="ghost" size="icon" disabled={del.isPending} onClick={() => { if (window.confirm(`Excluir ${p.name}?`)) del.mutate(p.id); }} aria-label={`Excluir ${p.name}`} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ProfileForm() {
  const qc = useQueryClient();
  const [name, setName] = useState<string | null>(null);
  const profile = useQuery({ queryKey: ["profile"], queryFn: async () => {
    const { data: auth, error: authError } = await supabase.auth.getUser();
    if (authError || !auth.user) throw new Error("Entre novamente.");
    const { data, error } = await supabase.from("profiles").select("id,display_name").eq("id", auth.user.id).single();
    if (error) throw error;
    return data;
  }});
  const save = useMutation({mutationFn: async () => {
    if (!profile.data) throw new Error("Perfil indisponível.");
    const { error } = await supabase.from("profiles").update({ display_name: name ?? profile.data.display_name }).eq("id",profile.data.id).select("id").single();
    if (error) throw error;
  }, onSuccess: () => qc.invalidateQueries({queryKey:["profile"]})});
  return <section className={card}>
    <h2 className="text-xl font-semibold text-foreground">Meu perfil</h2>
    <div className="mt-4 flex flex-wrap gap-3">
      <input aria-label="Nome do perfil" placeholder="Seu nome" value={name ?? profile.data?.display_name ?? ""} onChange={e => setName(e.target.value)} className={input + " max-w-sm"}/>
      <Button disabled={!profile.data || save.isPending} onClick={() => save.mutate()}>Salvar perfil</Button>
    </div>
    {save.isSuccess && <p className="mt-2 text-sm text-primary">Perfil salvo.</p>}
    {(save.isError || profile.isError) && <p role="alert" className="mt-2 text-sm text-destructive">Não foi possível carregar ou salvar seu perfil.</p>}
  </section>;
}
