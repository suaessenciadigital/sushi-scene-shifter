import { ShoppingBag } from "lucide-react";
import { cartTotals, useCart } from "@/lib/cart";

export function Header() {
  const { items, setOpen } = useCart();
  const { count } = cartTotals(items);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-foreground/10 bg-background/30 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="font-display text-2xl tracking-wide text-foreground">改善 <span className="text-primary">Kaizen</span></a>
        <nav className="hidden gap-8 text-sm text-foreground/80 md:flex">
          <a href="#cardapio" className="hover:text-primary">Cardápio</a>
          <a href="#como-funciona" className="hover:text-primary">Como funciona</a>
          <a href="#entrega" className="hover:text-primary">Entrega</a>
        </nav>
        <button onClick={() => setOpen(true)} aria-label="Abrir carrinho" className="relative rounded-full bg-primary p-3 text-primary-foreground">
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1 text-xs font-bold text-background">{count}</span>}
        </button>
      </div>
    </header>
  );
}
