import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DELIVERY_FEE, type Product } from "./sushi-data";

export type CartItem = { product: Product; qty: number };

export function cartTotals(items: CartItem[]) {
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const fee = items.length ? DELIVERY_FEE : 0;
  return { subtotal, fee, total: subtotal + fee, count: items.reduce((s, i) => s + i.qty, 0) };
}

type Ctx = {
  items: CartItem[]; open: boolean; setOpen: (o: boolean) => void;
  add: (p: Product) => void; setQty: (id: string, q: number) => void; clear: () => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem("kaizen-cart"); if (raw) setItems(JSON.parse(raw) as CartItem[]); } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem("kaizen-cart", JSON.stringify(items)); }, [items, loaded]);
  const add = (p: Product) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.product.id === p.id);
      return ex ? prev.map((i) => (i.product.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { product: p, qty: 1 }];
    });
    setOpen(true);
  };
  const setQty = (id: string, q: number) =>
    setItems((prev) => (q <= 0 ? prev.filter((i) => i.product.id !== id) : prev.map((i) => (i.product.id === id ? { ...i, qty: q } : i))));
  return <CartCtx.Provider value={{ items, open, setOpen, add, setQty, clear: () => setItems([]) }}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart fora do CartProvider");
  return c;
}
