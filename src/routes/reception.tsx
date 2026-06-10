import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ListOrdered, History, BarChart3 } from "lucide-react";
import { PinEntry } from "@/components/PinEntry";
import { BambooLogo } from "@/components/BambooLogo";
import { getOrders, updateOrderStatus, type Order, type OrderStatus } from "@/store/ordersStore";
import { formatPrice } from "@/data/menu";

export const Route = createFileRoute("/reception")({
  component: ReceptionPage,
});

const statusMeta: Record<OrderStatus, { label: string; color: string }> = {
  pending: { label: "En attente", color: "#E8973A" },
  confirmed: { label: "Confirmé", color: "#3A82E8" },
  served: { label: "Servi", color: "#3AA15A" },
  cancelled: { label: "Annulé", color: "#999" },
};

function relTime(ts: number) {
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return "À l'instant";
  if (m < 60) return `Il y a ${m} min`;
  return `Il y a ${Math.floor(m / 60)} h`;
}

function ReceptionPage() {
  const [authed, setAuthed] = useState(false);
  if (!authed) return <PinEntry correctPin="9999" title="Reception" onSuccess={() => setAuthed(true)} />;
  return <Dashboard />;
}

function Dashboard() {
  const [tab, setTab] = useState<"current" | "history" | "summary">("current");
  const [orders, setOrders] = useState<Order[]>([]);
  const [now, setNow] = useState(new Date());
  const prevCount = useRef(0);

  const chime = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 440;
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch {}
  };

  useEffect(() => {
    const load = () => {
      const o = getOrders();
      setOrders(o);
      if (o.length > prevCount.current && prevCount.current !== 0) chime();
      prevCount.current = o.length;
    };
    load();
    const id = setInterval(load, 3000);
    const clock = setInterval(() => setNow(new Date()), 30000);
    return () => { clearInterval(id); clearInterval(clock); };
  }, []);

  const setStatus = (id: string, s: OrderStatus) => {
    updateOrderStatus(id, s);
    setOrders(getOrders());
  };

  const todayStart = new Date().setHours(0, 0, 0, 0);
  const today = orders.filter((o) => o.timestamp >= todayStart);
  const current = orders.filter((o) => o.status === "pending" || o.status === "confirmed");
  const revenue = today.filter((o) => o.status !== "cancelled").reduce((a, o) => a + o.total, 0);

  const itemCounts: Record<string, number> = {};
  today.forEach((o) => o.items.forEach((i) => (itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty)));
  const topItem = Object.entries(itemCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

  const list = tab === "current" ? current : today;

  return (
    <div className="flex min-h-screen bg-charcoal text-ivory">
      <aside className="w-56 shrink-0 bg-[#1A1A1A] p-5">
        <BambooLogo size={40} />
        <nav className="mt-8 space-y-1">
          {[
            { id: "current", label: "Commandes en cours", Icon: ListOrdered },
            { id: "history", label: "Historique du jour", Icon: History },
            { id: "summary", label: "Résumé", Icon: BarChart3 },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id as typeof tab)}
              className={`flex w-full items-center gap-2 rounded-[4px] px-3 py-2.5 text-left text-sm ${tab === id ? "bg-primary text-ivory" : "text-ivory/70 hover:bg-white/5"}`}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <h1 className="font-serif text-2xl">Reception · {now.toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}</h1>

        {tab === "summary" ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Stat label="Commandes du jour" value={String(today.length)} />
            <Stat label="Revenu estimé" value={formatPrice(revenue)} />
            <Stat label="Plat le plus commandé" value={topItem} />
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence>
              {list.length === 0 && <p className="text-ivory/50">Aucune commande.</p>}
              {list.map((o) => (
                <motion.div
                  key={o.id}
                  layout
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-[6px] bg-[#222] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-gold">Table {o.tableNumber}</span>
                    <span className="flex items-center gap-2 text-xs">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: statusMeta[o.status].color }} />
                      {statusMeta[o.status].label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ivory/70">{o.customerName} · {relTime(o.timestamp)}</p>
                  <p className="mt-3 text-sm text-ivory/90">{o.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}</p>
                  <p className="mt-2 text-sm text-gold">{formatPrice(o.total)}</p>
                  {o.status !== "served" && o.status !== "cancelled" && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {o.status === "pending" && <Btn onClick={() => setStatus(o.id, "confirmed")}>Confirmer</Btn>}
                      <Btn onClick={() => setStatus(o.id, "served")}>Marquer servi</Btn>
                      <Btn onClick={() => setStatus(o.id, "cancelled")} ghost>Annuler</Btn>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[6px] bg-[#222] p-6">
      <p className="text-xs uppercase tracking-wide text-ivory/50">{label}</p>
      <p className="mt-2 font-serif text-2xl text-gold">{value}</p>
    </div>
  );
}

function Btn({ children, onClick, ghost }: { children: React.ReactNode; onClick: () => void; ghost?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-[2px] px-3 py-1.5 text-xs uppercase tracking-wide ${ghost ? "border border-ivory/20 text-ivory/70" : "bg-primary text-ivory"}`}
    >
      {children}
    </button>
  );
}
