import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Plus, Minus, X, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/data/menu";
import { openWhatsApp } from "@/lib/whatsapp";

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { lines, setQty, remove, tableNumber, setTableNumber, total, count, clear } = useCartStore();
  const itemCount = count();

  const sendOrder = () => {
    if (lines.length === 0) return;
    const list = lines.map((l) => `${l.qty}x ${l.name} — ${formatPrice(l.price * l.qty)}`).join("\n");
    const msg = `Nouvelle commande — BAMBOO Restaurant\nTable: ${tableNumber || "—"}\n---\n${list}\n---\nTotal estimé: ${formatPrice(total())}\n---\nMerci de confirmer la commande.`;
    openWhatsApp(msg);
    clear();
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-4 text-ivory shadow-elevated"
        style={{ boxShadow: "var(--shadow-elevated)" }}
        aria-label="Voir le panier"
      >
        <ShoppingBag size={22} />
        {itemCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-charcoal">
            {itemCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-ivory"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <div className="flex items-center justify-between border-b border-primary/10 p-6">
                <h3 className="font-serif text-2xl text-charcoal">Ma commande</h3>
                <button onClick={() => setOpen(false)} aria-label="Fermer">
                  <X size={24} className="text-charcoal" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {lines.length === 0 ? (
                  <p className="text-center text-sm text-[#666]">Votre panier est vide.</p>
                ) : (
                  <ul className="space-y-4">
                    {lines.map((l) => (
                      <li key={l.id} className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <p className="font-serif text-charcoal">{l.name}</p>
                          <p className="text-xs text-gold">{formatPrice(l.price)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setQty(l.id, l.qty - 1)} className="rounded-full border border-primary/30 p-1 text-primary">
                            <Minus size={14} />
                          </button>
                          <span className="w-5 text-center text-sm">{l.qty}</span>
                          <button onClick={() => setQty(l.id, l.qty + 1)} className="rounded-full border border-primary/30 p-1 text-primary">
                            <Plus size={14} />
                          </button>
                          <button onClick={() => remove(l.id)} className="ml-1 text-[#999] hover:text-primary">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="border-t border-primary/10 p-6">
                <label className="mb-1 block text-xs uppercase tracking-wide text-[#666]">Numéro de table</label>
                <input
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  placeholder="Ex. 5"
                  className="mb-4 w-full rounded-[2px] border border-primary/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
                />
                <div className="mb-4 flex items-center justify-between font-serif text-lg text-charcoal">
                  <span>Total estimé</span>
                  <span className="text-gold">{formatPrice(total())}</span>
                </div>
                <button
                  onClick={sendOrder}
                  disabled={lines.length === 0}
                  className="w-full rounded-[2px] bg-primary py-3 text-xs uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-primary-dark disabled:opacity-40"
                >
                  Envoyer la commande
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}