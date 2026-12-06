import { ShoppingBag } from "lucide-react";
import { cartTotals, useCart } from "@/lib/cart";
import { useQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/site-data";

export function Header() {
  const { items, setOpen } = useCart();
  const { count } = cartTotals(items);
  const { data: settings } = useQuery(settingsQuery);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-foreground/10 bg-background/30 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="flex items-center gap-3 font-display text-2xl tracking-wide text-foreground">
          {settings?.logo_url ? <img src={settings.logo_url} alt={settings.brand_name} className="h-10 w-auto max-w-40 object-contain" /> : <span>改善</span>}
          <span className="text-primary">{settings?.brand_name ?? "Kaizen"}</span>
        </a>
        <nav className="hidden gap-8 text-sm text-foreground/80 md:flex">
          <a href="#cardapio" className="hover:text-primary">Cardápio</a>
          <a href="#sobre" className="hover:text-primary">Sobre</a>
          <a href="#avaliacoes" className="hover:text-primary">Avaliações</a>
          <a href="#reserva" className="hover:text-primary">Reservas</a>
        </nav>
        <button onClick={() => setOpen(true)} aria-label="Abrir carrinho" className="relative rounded-full bg-primary p-3 text-primary-foreground">
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1 text-xs font-bold text-background">{count}</span>}
        </button>
      </div>
    </header>
  );
}
