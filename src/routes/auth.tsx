import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Entrar no painel — Kaizen Sushi" }, { name: "description", content: "Acesso ao painel do restaurante." }, { property: "og:title", content: "Entrar no painel" }, { property: "og:description", content: "Acesso ao painel do restaurante." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); const [pw, setPw] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
      if (error) setMsg("E-mail ou senha incorretos.");
      else nav({ to: "/admin" });
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: `${window.location.origin}/auth`, data: { display_name: name.trim() } } });
      if (error) setMsg(error.message);
      else if (data.session) nav({ to: "/admin" });
      else setMsg("Conta criada! Confirme pelo link enviado ao seu e-mail e depois entre.");
    }
    setBusy(false);
  };
  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-hidden focus:border-primary";
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-lg border border-border bg-card p-8">
        <h1 className="font-display text-3xl text-foreground">Painel do restaurante</h1>
        {mode === "up" && <input required aria-label="Seu nome" placeholder="Seu nome" value={name} onChange={e => setName(e.target.value)} className={input} />}
        <input type="email" required placeholder="E-mail" aria-label="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        <input type="password" required minLength={6} placeholder="Senha" aria-label="Senha" value={pw} onChange={(e) => setPw(e.target.value)} className={input} />
        {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
        <Button disabled={busy} className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-60">{mode === "in" ? "Entrar" : "Criar conta"}</Button>
        <Button variant="ghost" type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="w-full text-sm text-muted-foreground hover:text-foreground">
          {mode === "in" ? "Primeiro acesso? Criar conta" : "Já tenho conta"}
        </Button>
      <Link to="/" className="block text-center text-sm text-muted-foreground">Voltar ao cardápio</Link>
      </form>
    </div>
  );
}
