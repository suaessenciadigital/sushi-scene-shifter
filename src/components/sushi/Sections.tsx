import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Bike, CheckCircle2, ChefHat, Clock, Fish, MapPin, Phone, Scissors, Smartphone, Star } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { settingsQuery } from "@/lib/site-data";
import { store } from "@/lib/sushi-data";

const steps = [
  { icon: Smartphone, t: "Escolha", d: "Monte seu pedido pelo cardápio." },
  { icon: ChefHat, t: "Preparo", d: "Nossos sushimen preparam na hora." },
  { icon: Bike, t: "Entrega", d: "Chega em até 45 minutos na sua porta." },
];
const reviews = [
  { n: "Mariana S.", k: "Apresentação", t: "O Premium Dourado é uma experiência. Cada peça parece uma joia." },
  { n: "Rafael T.", k: "Qualidade", t: "Melhor hot roll da cidade, crocante e com salmão de verdade." },
  { n: "Camila R.", k: "Entrega", t: "Chegou rápido, bem embalado e o salmão derrete na boca." },
];

const Eyebrow = ({ children, className = "" }: { children: string; className?: string }) => (
  <p className={`text-xs uppercase tracking-[0.4em] ${className}`}>{children}</p>
);

const reservationSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(100),
  phone: z.string().trim().regex(/^[\d\s()+-]{8,20}$/, "Telefone inválido"),
  reserved_date: z.string().refine((d) => d >= new Date().toISOString().slice(0, 10), "Escolha uma data a partir de hoje"),
  reserved_time: z.string().regex(/^\d{2}:\d{2}$/, "Escolha um horário"),
  guests: z.coerce.number().int().min(1).max(20),
  notes: z.string().trim().max(500).optional(),
});

function ReservationForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ name: string; date: string; time: string; guests: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const input = "w-full rounded-xl border border-washi-foreground/20 bg-washi px-4 py-3 text-washi-foreground placeholder:text-washi-muted focus:border-wine focus:outline-hidden";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const parsed = reservationSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Verifique os dados");
    setBusy(true);
    const { error: err } = await supabase.from("reservations").insert({ ...parsed.data, notes: parsed.data.notes || null });
    setBusy(false);
    if (err) return setError("Não foi possível registrar a reserva. Tente novamente ou ligue para nós.");
    setDone({ name: parsed.data.name, date: parsed.data.reserved_date.split("-").reverse().join("/"), time: parsed.data.reserved_time, guests: parsed.data.guests });
  }

  if (done) return (
    <div className="flex h-full flex-col items-start justify-center rounded-3xl bg-washi p-8 text-washi-foreground">
      <CheckCircle2 className="h-12 w-12 text-wine" />
      <h3 className="mt-4 font-display text-3xl">Reserva confirmada</h3>
      <p className="mt-3 text-washi-muted">{done.name}, sua mesa para {done.guests} {done.guests === 1 ? "pessoa" : "pessoas"} está reservada em {done.date} às {done.time}.</p>
      <button onClick={() => setDone(null)} className="mt-6 text-sm underline underline-offset-4">Fazer outra reserva</button>
    </div>
  );

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-washi p-8 text-washi-foreground sm:grid-cols-2">
      <h3 className="font-display text-3xl sm:col-span-2">Reserve sua mesa</h3>
      <label className="grid gap-1 text-sm sm:col-span-2">Nome<input name="name" required maxLength={100} className={input} /></label>
      <label className="grid gap-1 text-sm">Telefone<input name="phone" type="tel" required maxLength={20} className={input} /></label>
      <label className="grid gap-1 text-sm">Pessoas<input name="guests" type="number" min={1} max={20} defaultValue={2} required className={input} /></label>
      <label className="grid gap-1 text-sm">Data<input name="reserved_date" type="date" required min={new Date().toISOString().slice(0, 10)} className={input} /></label>
      <label className="grid gap-1 text-sm">Horário<input name="reserved_time" type="time" required className={input} /></label>
      <label className="grid gap-1 text-sm sm:col-span-2">Observações<textarea name="notes" maxLength={500} rows={2} className={input} /></label>
      {error && <p role="alert" className="text-sm text-wine sm:col-span-2">{error}</p>}
      <button disabled={busy} className="rounded-full bg-wine px-7 py-4 font-semibold text-wine-foreground transition hover:opacity-90 disabled:opacity-60 sm:col-span-2">{busy ? "Enviando…" : "Confirmar reserva"}</button>
    </form>
  );
}

export function Sections() {
  const { data: settings } = useQuery(settingsQuery);
  const brand = settings?.brand_name ?? "Kaizen Sushi";
  return (
    <>
      <section id="sobre" className="bg-washi py-28 text-washi-foreground">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Eyebrow className="text-wine">Sobre o restaurante</Eyebrow>
            <h2 className="mt-4 font-display text-5xl leading-tight md:text-6xl">A arte do Sushi &amp; Sashimi, todos os dias</h2>
            <p className="mt-6 max-w-xl text-lg text-washi-muted">Nascemos da paciência do mestre e do respeito ao ingrediente. Cada manhã selecionamos pessoalmente os peixes que chegam ao balcão — nada é guardado para o dia seguinte.</p>
            <p className="mt-4 max-w-xl text-lg text-washi-muted">Nossa filosofia é simples: frescor absoluto, arroz temperado no ponto e cortes precisos, feitos à mão com facas yanagiba afiadas antes de cada serviço.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[{ i: Fish, t: "Peixe do dia", d: "Recebido e cortado na mesma manhã." }, { i: Scissors, t: "Corte preciso", d: "Espessura e ângulo certos para cada peça." }, { i: ChefHat, t: "Mãos de mestre", d: "Sushimen com mais de 15 anos de balcão." }, { i: Star, t: "Sem atalhos", d: "Shoyu, gari e wasabi preparados na casa." }].map((f) => (
              <div key={f.t} className="rounded-3xl border border-washi-foreground/10 p-6">
                <f.i className="h-7 w-7 text-wine" />
                <h3 className="mt-4 font-semibold">{f.t}</h3>
                <p className="mt-1 text-sm text-washi-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="bg-wine py-24 text-wine-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.t}>
              <span className="font-display text-6xl text-gold/40">0{i + 1}</span>
              <s.icon className="mt-4 h-8 w-8 text-gold" />
              <h3 className="mt-4 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 opacity-75">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="avaliacoes" className="bg-washi py-24 text-washi-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[auto_1fr] lg:items-center">
          <div className="text-center lg:text-left">
            <Eyebrow className="text-wine">Avaliações</Eyebrow>
            <p className="mt-4 font-display text-8xl leading-none">4,9</p>
            <div className="mt-3 flex justify-center gap-1 text-wine lg:justify-start">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
            <p className="mt-2 text-sm text-washi-muted">Média de 1.280 avaliações</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.n} className="rounded-3xl bg-washi-foreground/5 p-6">
                <Eyebrow className="text-wine">{r.k}</Eyebrow>
                <blockquote className="mt-4 font-display text-xl leading-snug">“{r.t}”</blockquote>
                <figcaption className="mt-4 text-sm text-washi-muted">{r.n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="reserva" className="bg-sumi py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">
          <div id="entrega" className="flex flex-col gap-6">
            <div>
              <Eyebrow className="text-gold">Reserva &amp; informações</Eyebrow>
              <h2 className="mt-4 font-display text-5xl text-foreground">Venha nos visitar</h2>
            </div>
            <ul className="grid gap-4 text-foreground/85">
              <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-gold" />{store.address}</li>
              <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-gold" /><a href={store.phoneHref} className="hover:text-gold">{store.phone}</a></li>
              <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-gold" />Delivery até 8 km · taxa fixa de R$ 8,90</li>
            </ul>
            <iframe title="Mapa do restaurante" loading="lazy" className="h-64 w-full rounded-3xl border border-border grayscale" src={`https://www.google.com/maps?q=${encodeURIComponent(store.address)}&output=embed`} />
          </div>
          <ReservationForm />
        </div>
      </section>

      <footer className="border-t border-gold/20 bg-background pt-20 pb-8 text-sm text-muted-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
          <div>
            {settings?.logo_url ? <img src={settings.logo_url} alt={brand} className="h-12 w-auto max-w-40 object-contain" /> : <span className="font-display text-4xl text-gold">改善</span>}
            <p className="mt-3 font-display text-xl text-foreground">{brand}</p>
            <p className="mt-3">{store.address}</p>
            <p className="mt-1">{store.phone}</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Horários</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              {store.hours.map(([d, h]) => <div key={d} className="contents"><dt className="text-foreground">{d}</dt><dd>{h}</dd></div>)}
            </dl>
          </div>
          <nav className="grid content-start gap-2">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Navegação</p>
            {[["#inicio", "Início"], ["#cardapio", "Cardápio"], ["#sobre", "Sobre"], ["#avaliacoes", "Avaliações"], ["#reserva", "Reservas"]].map(([h, l]) => <a key={h} href={h} className="hover:text-foreground">{l}</a>)}
          </nav>
        </div>
        <div className="mx-auto mt-14 flex max-w-7xl justify-between border-t border-border px-6 pt-6 text-xs">
          <span>© 2026 {brand}</span>
          <Link to="/admin" className="opacity-50 hover:opacity-100">Área restrita</Link>
        </div>
      </footer>
    </>
  );
}
