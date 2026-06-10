import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, X, LayoutGrid, ChevronDown } from "lucide-react";
import { BambooLogo } from "@/components/BambooLogo";
import { menu, formatPrice } from "@/data/menu";
import { addOrder } from "@/store/ordersStore";
import { openWhatsApp } from "@/lib/whatsapp";

export const Route = createFileRoute("/table/$tableNumber")({
  component: TablePage,
});

function TablePage() {
  const { tableNumber } = Route.useParams();
  const [qty, setQty] = useState<Record<string, number>>({});
  const [openCat, setOpenCat] = useState<string | null>(menu[0].id);
  const [drawer, setDrawer] = useState(false);
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);

  const lines = useMemo(
    () =>
      menu
        .flatMap((c) => c.items)
        .filter((i) => qty[i.id] > 0)
        .map((i) => ({ id: i.id, name: i.name, price: i.price, qty: qty[i.id] })),
    [qty],
  );
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const total = lines.reduce((a, l) => a + l.qty * l.price, 0);

  const change = (id: string, d: number) => setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] || 0) + d) }));

  const send = () => {
    if (lines.length === 0) return;
    addOrder({
      id: `${Date.now()}`,
      tableNumber,
      customerName: name || "Client",
      items: lines,
      total,
      timestamp: Date.now(),
      status: "pending",
    });
    const list = lines.map((l) => `${l.qty}x ${l.name}`).join("\n");
    openWhatsApp(`Nouvelle commande — BAMBOO Restaurant\nTable: ${tableNumber}\n---\n${list}\n---\nTotal estimé: ${formatPrice(total)}\n---\nMerci de confirmer la commande.`);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-primary-dark px-6 text-center">
        <svg width="60" height="120" viewBox="0 0 60 120">
          <motion.line x1="30" y1="120" x2="30" y2="10" stroke="#C8A96A" strokeWidth="4" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} />
          {[35, 65, 95].map((y) => (
            <motion.line key={y} x1="20" y1={y} x2="40" y2={y} stroke="#C8A96A" strokeWidth="3" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.6 }} />
          ))}
        </svg>
        <h1 className="mt-8 font-serif text-3xl text-ivory">Commande envoyée</h1>
        <p className="mt-3 max-w-xs text-ivory/70">Notre équipe vous rejoint dans quelques instants.</p>
        <p className="mt-2 text-gold">Table {tableNumber}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-dark pb-28">
      <header className="flex flex-col items-center gap-2 py-8">
        <BambooLogo size={56} />
        <div className="flex items-center gap-2 text-ivory">
          <LayoutGrid size={18} className="text-gold" />
          <span className="font-serif text-xl">Table {tableNumber}</span>
        </div>
        <p className="mt-2 px-6 text-center font-serif text-lg text-ivory/80">
          Bonsoir. Commandez directement depuis votre table.
        </p>
      </header>

      <div className="mx-auto max-w-xl px-4">
        {menu.map((cat) => (
          <div key={cat.id} className="mb-3 overflow-hidden rounded-[4px] bg-charcoal/40">
            <button
              onClick={() => setOpenCat(openCat === cat.id ? null : cat.id)}
              className="flex w-full items-center justify-between px-5 py-4 font-serif text-lg text-ivory"
            >
              {cat.label}
              <ChevronDown size={20} className={`transition-transform ${openCat === cat.id ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {openCat === cat.id && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                  {cat.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 border-t border-ivory/10 px-5 py-3">
                      <div className="flex-1">
                        <p className="text-ivory">{item.name}</p>
                        <p className="text-xs text-ivory/50">{item.description}</p>
                        <p className="text-xs text-gold">{item.priceLabel ?? formatPrice(item.price)}</p>
                      </div>
                      {item.price > 0 && (
                        <div className="flex items-center gap-2">
                          {qty[item.id] > 0 && (
                            <>
                              <button onClick={() => change(item.id, -1)} className="rounded-full border border-ivory/30 p-1 text-ivory"><Minus size={14} /></button>
                              <span className="w-5 text-center text-ivory">{qty[item.id]}</span>
                            </>
                          )}
                          <button onClick={() => change(item.id, 1)} className="rounded-full border border-gold p-1 text-gold"><Plus size={14} /></button>
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {count > 0 && (
        <button
          onClick={() => setDrawer(true)}
          className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-wide text-charcoal shadow-lg"
        >
          Voir ma commande ({count} article{count > 1 ? "s" : ""})
        </button>
      )}

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.div
              className="fixed bottom-0 left-0 right-0 z-50 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-ivory p-6"
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "tween", duration: 0.3 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-serif text-2xl text-charcoal">Votre commande</h3>
                <button onClick={() => setDrawer(false)}><X size={24} className="text-charcoal" /></button>
              </div>
              <ul className="space-y-3">
                {lines.map((l) => (
                  <li key={l.id} className="flex items-center justify-between">
                    <span className="text-charcoal">{l.qty}x {l.name}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => change(l.id, -1)} className="rounded-full border border-primary/30 p-1 text-primary"><Minus size={14} /></button>
                      <button onClick={() => change(l.id, 1)} className="rounded-full border border-primary/30 p-1 text-primary"><Plus size={14} /></button>
                    </div>
                  </li>
                ))}
              </ul>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom à table" className="mt-5 w-full rounded-[2px] border border-primary/20 px-3 py-2.5 text-sm outline-none focus:border-gold" />
              <div className="mt-4 flex justify-between font-serif text-lg text-charcoal">
                <span>Total</span><span className="text-gold">{formatPrice(total)}</span>
              </div>
              <button onClick={send} className="mt-4 w-full rounded-[2px] bg-primary py-3 text-xs uppercase tracking-[0.1em] text-ivory">Envoyer la commande</button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}