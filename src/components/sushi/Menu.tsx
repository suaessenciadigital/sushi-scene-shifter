import { useState } from "react";
import { Plus } from "lucide-react";
import { brl, categories, products } from "@/lib/sushi-data";
import { useCart } from "@/lib/cart";
import { useQuery } from "@tanstack/react-query";
import { dbProductsQuery } from "@/lib/site-data";
import fallback from "@/assets/f-maki.jpg";

export function Menu() {
  const [cat, setCat] = useState("Combos");
  const { add } = useCart();
  const { data: extra = [] } = useQuery(dbProductsQuery);
  const all = [...extra.map((p) => ({ id: p.id, name: p.name, desc: p.description, price: Number(p.price), category: p.category, image: p.image_url ?? fallback })), ...products];
  return (
    <section id="cardapio" className="bg-sumi py-28"><div className="mx-auto max-w-7xl px-6">
      <p className="text-xs uppercase tracking-[0.4em] text-primary">Cardápio</p>
      <h2 className="mt-3 font-display text-5xl text-foreground">Feito na hora, entregue fresco</h2>
      <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full border px-5 py-2 text-sm transition ${c === cat ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{c}</button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {all.filter((p) => p.category === cat).map((p) => (
          <article key={p.id} className="group overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:border-primary/50">
            <div className="aspect-square overflow-hidden bg-background">
              <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-card-foreground">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-display text-xl text-primary">{brl(p.price)}</span>
                <button onClick={() => add(p)} aria-label={`Adicionar ${p.name}`} className="rounded-full bg-primary p-2 text-primary-foreground transition hover:scale-110"><Plus className="h-4 w-4" /></button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div></section>
  );
}
