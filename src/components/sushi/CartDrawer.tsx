import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Minus, Plus, X } from "lucide-react";
import { brl } from "@/lib/sushi-data";
import { cartTotals, useCart } from "@/lib/cart";

export function CartDrawer() {
  const { items, open, setOpen, setQty, clear } = useCart();
  const { subtotal, fee, total } = cartTotals(items);
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const close = () => { setOpen(false); if (step === "done") setStep("cart"); };
  const submit = (e: FormEvent) => { e.preventDefault(); clear(); setStep("done"); };
  const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-hidden focus:border-primary";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside role="dialog" aria-label="Carrinho" className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-card"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}>
            <div className="flex items-center justify-between border-b border-border p-6">
              <h2 className="font-display text-2xl text-foreground">{step === "checkout" ? "Finalizar pedido" : "Seu pedido"}</h2>
              <button onClick={close} aria-label="Fechar" className="text-muted-foreground hover:text-foreground"><X /></button>
            </div>

            {step === "done" ? (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <CheckCircle2 className="h-16 w-16 text-primary" />
                <h3 className="mt-4 font-display text-3xl text-foreground">Pedido confirmado!</h3>
                <p className="mt-2 text-muted-foreground">Seu sushi chega em até 45 minutos.</p>
              </div>
            ) : items.length === 0 ? (
              <p className="flex flex-1 items-center justify-center text-muted-foreground">Seu carrinho está vazio.</p>
            ) : step === "cart" ? (
              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {items.map(({ product: p, qty }) => (
                  <div key={p.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                    <img src={p.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                    <div className="min-w-0"><p className="truncate font-medium text-foreground">{p.name}</p><p className="text-sm text-primary">{brl(p.price)}</p></div>
                    <div className="flex items-center gap-2 text-foreground">
                      <button onClick={() => setQty(p.id, qty - 1)} aria-label="Diminuir" className="rounded-full border border-border p-1"><Minus className="h-3 w-3" /></button>
                      <span className="w-5 text-center">{qty}</span>
                      <button onClick={() => setQty(p.id, qty + 1)} aria-label="Aumentar" className="rounded-full border border-border p-1"><Plus className="h-3 w-3" /></button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <form id="checkout" onSubmit={submit} className="flex-1 space-y-4 overflow-y-auto p-6">
                <input required placeholder="Nome" aria-label="Nome" className={input} />
                <input required placeholder="Telefone" aria-label="Telefone" type="tel" className={input} />
                <input required placeholder="Endereço completo" aria-label="Endereço" className={input} />
                <fieldset className="space-y-2">
                  <legend className="mb-2 text-sm text-muted-foreground">Pagamento</legend>
                  {["Pix", "Cartão na entrega", "Dinheiro"].map((m, i) => (
                    <label key={m} className="flex items-center gap-3 rounded-xl border border-border p-3 text-foreground">
                      <input type="radio" name="pag" defaultChecked={i === 0} className="accent-primary" /> {m}
                    </label>
                  ))}
                </fieldset>
              </form>
            )}

            {step !== "done" && items.length > 0 && (
              <div className="space-y-2 border-t border-border p-6 text-sm">
                <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>{brl(subtotal)}</span></div>
                <div className="flex justify-between text-muted-foreground"><span>Entrega</span><span>{brl(fee)}</span></div>
                <div className="flex justify-between text-lg font-semibold text-foreground"><span>Total</span><span>{brl(total)}</span></div>
                {step === "cart" ? (
                  <button onClick={() => setStep("checkout")} className="mt-3 w-full rounded-full bg-primary py-4 font-semibold text-primary-foreground">Continuar</button>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => setStep("cart")} className="rounded-full border border-border px-5 text-foreground">Voltar</button>
                    <button type="submit" form="checkout" className="flex-1 rounded-full bg-primary py-4 font-semibold text-primary-foreground">Confirmar pedido</button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
