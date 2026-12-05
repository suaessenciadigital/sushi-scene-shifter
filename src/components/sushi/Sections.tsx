import { Link } from "@tanstack/react-router";
import { Bike, ChefHat, Clock, MapPin, Smartphone, Star } from "lucide-react";

const steps = [
  { icon: Smartphone, t: "Escolha", d: "Monte seu pedido pelo cardápio." },
  { icon: ChefHat, t: "Preparo", d: "Nossos sushimen preparam na hora." },
  { icon: Bike, t: "Entrega", d: "Chega em até 45 minutos na sua porta." },
];
const reviews = [
  { n: "Mariana S.", t: "O Premium Dourado é uma experiência. Chegou impecável." },
  { n: "Rafael T.", t: "Melhor hot philadelphia da cidade, sem exagero." },
  { n: "Camila R.", t: "Entrega rápida e o salmão derrete na boca." },
];

export function Sections() {
  return (
    <>
      <section id="como-funciona" className="border-y border-border bg-card/40 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.t}>
              <span className="font-display text-6xl text-primary/30">0{i + 1}</span>
              <s.icon className="mt-4 h-8 w-8 text-primary" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">{s.t}</h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="entrega" className="mx-auto grid max-w-7xl gap-6 px-6 py-24 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-8">
          <MapPin className="h-8 w-8 text-primary" />
          <h3 className="mt-4 font-display text-3xl text-foreground">Área de entrega</h3>
          <p className="mt-3 text-muted-foreground">Até 8 km do restaurante. Taxa fixa de R$ 8,90.</p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8">
          <Clock className="h-8 w-8 text-primary" />
          <h3 className="mt-4 font-display text-3xl text-foreground">Horários</h3>
          <p className="mt-3 text-muted-foreground">Terça a domingo, das 18h às 23h30.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="font-display text-4xl text-foreground">Quem provou, voltou</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.n} className="rounded-3xl border border-border bg-card p-6">
              <div className="flex gap-1 text-primary">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4 text-foreground">“{r.t}”</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{r.n}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">© 2026 Kaizen Sushi · Delivery de culinária japonesa · <Link to="/admin" className="hover:text-foreground">Painel</Link></footer>
    </>
  );
}
