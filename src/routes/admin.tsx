import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { UtensilsCrossed, CalendarDays, ClipboardList, Settings as SettingsIcon, Trash2, Plus } from "lucide-react";
import { PinEntry } from "@/components/PinEntry";
import { BambooLogo } from "@/components/BambooLogo";
import { menu as baseMenu, formatPrice, type MenuItem } from "@/data/menu";
import { getOrders, type Order } from "@/store/ordersStore";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

interface MenuOverride { price?: number; description?: string; soldOut?: boolean; deleted?: boolean }
type Overrides = Record<string, MenuOverride>;
interface Reservation { id: string; name: string; date: string; time: string; covers: string; notes: string; status: string }

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; } catch { return fallback; }
}

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  if (!authed) return <PinEntry correctPin="9999" title="Admin" onSuccess={() => setAuthed(true)} />;
  return <Dashboard />;
}

function Dashboard() {
  const [tab, setTab] = useState<"menu" | "res" | "orders" | "settings">("menu");
  return (
    <div className="flex min-h-screen bg-charcoal text-ivory">
      <aside className="w-56 shrink-0 bg-[#1A1A1A] p-5">
        <BambooLogo size={40} />
        <nav className="mt-8 space-y-1">
          {[
            { id: "menu", label: "Menu", Icon: UtensilsCrossed },
            { id: "res", label: "Réservations", Icon: CalendarDays },
            { id: "orders", label: "Commandes", Icon: ClipboardList },
            { id: "settings", label: "Paramètres", Icon: SettingsIcon },
          ].map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id as typeof tab)}
              className={`flex w-full items-center gap-2 rounded-[4px] px-3 py-2.5 text-left text-sm ${tab === id ? "bg-primary text-ivory" : "text-ivory/70 hover:bg-white/5"}`}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="flex-1 overflow-x-hidden p-8">
        {tab === "menu" && <MenuManager />}
        {tab === "res" && <Reservations />}
        {tab === "orders" && <OrdersList />}
        {tab === "settings" && <SettingsPanel />}
      </main>
    </div>
  );
}

function MenuManager() {
  const [ov, setOv] = useState<Overrides>(() => load<Overrides>("bamboo_menu", {}));
  const [extra, setExtra] = useState<MenuItem[]>(() => load<MenuItem[]>("bamboo_menu_extra", []));
  const [form, setForm] = useState({ name: "", description: "", price: "", category: baseMenu[0].id });

  useEffect(() => { localStorage.setItem("bamboo_menu", JSON.stringify(ov)); }, [ov]);
  useEffect(() => { localStorage.setItem("bamboo_menu_extra", JSON.stringify(extra)); }, [extra]);

  const set = (id: string, patch: MenuOverride) => setOv((o) => ({ ...o, [id]: { ...o[id], ...patch } }));

  const items = [...baseMenu.flatMap((c) => c.items), ...extra];

  const addItem = () => {
    if (!form.name || !form.price) return;
    setExtra((e) => [...e, { id: `x${Date.now()}`, name: form.name, description: form.description, price: Number(form.price), category: form.category }]);
    setForm({ name: "", description: "", price: "", category: baseMenu[0].id });
  };

  return (
    <div>
      <h1 className="font-serif text-2xl">Gestion du Menu</h1>
      <div className="mt-6 space-y-2">
        {items.filter((i) => !ov[i.id]?.deleted).map((i) => {
          const o = ov[i.id] || {};
          return (
            <div key={i.id} className="flex flex-wrap items-center gap-3 rounded-[4px] bg-[#222] p-4">
              <div className="min-w-[180px] flex-1">
                <p className="text-ivory">{i.name}</p>
                <input defaultValue={o.description ?? i.description} onBlur={(e) => set(i.id, { description: e.target.value })}
                  className="mt-1 w-full rounded-[2px] bg-[#111] px-2 py-1 text-xs text-ivory/70 outline-none" />
              </div>
              <input type="number" defaultValue={o.price ?? i.price} onBlur={(e) => set(i.id, { price: Number(e.target.value) })}
                className="w-28 rounded-[2px] bg-[#111] px-2 py-1 text-sm text-gold outline-none" />
              <button onClick={() => set(i.id, { soldOut: !o.soldOut })}
                className={`rounded-[2px] px-3 py-1.5 text-xs ${o.soldOut ? "bg-[#E8973A] text-charcoal" : "bg-primary text-ivory"}`}>
                {o.soldOut ? "Épuisé" : "Disponible"}
              </button>
              <button onClick={() => set(i.id, { deleted: true })} className="text-ivory/50 hover:text-[#E8973A]"><Trash2 size={18} /></button>
            </div>
          );
        })}
      </div>

      <h2 className="mt-8 font-serif text-xl">Ajouter un plat</h2>
      <div className="mt-3 flex flex-wrap gap-3">
        <input placeholder="Nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none" />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="flex-1 rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none" />
        <input placeholder="Prix" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="w-24 rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none" />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none">
          {baseMenu.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <button onClick={addItem} className="flex items-center gap-1 rounded-[2px] bg-gold px-4 py-2 text-sm text-charcoal"><Plus size={16} /> Ajouter</button>
      </div>
    </div>
  );
}

function Reservations() {
  const [list, setList] = useState<Reservation[]>(() => load<Reservation[]>("bamboo_reservations", []));
  const [form, setForm] = useState({ name: "", date: "", time: "", covers: "2", notes: "" });
  useEffect(() => { localStorage.setItem("bamboo_reservations", JSON.stringify(list)); }, [list]);

  const add = () => {
    if (!form.name || !form.date) return;
    setList((l) => [{ id: `${Date.now()}`, ...form, status: "En attente" }, ...l]);
    setForm({ name: "", date: "", time: "", covers: "2", notes: "" });
  };
  const cycle = (id: string) => setList((l) => l.map((r) => r.id === id ? { ...r, status: r.status === "En attente" ? "Confirmé" : r.status === "Confirmé" ? "Annulé" : "En attente" } : r));

  return (
    <div>
      <h1 className="font-serif text-2xl">Réservations</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        <input placeholder="Nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none" />
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none" />
        <input placeholder="Heure" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-24 rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none" />
        <input placeholder="Couverts" value={form.covers} onChange={(e) => setForm({ ...form, covers: e.target.value })} className="w-24 rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none" />
        <button onClick={add} className="rounded-[2px] bg-gold px-4 py-2 text-sm text-charcoal">Ajouter</button>
      </div>
      <div className="mt-6 space-y-2">
        {list.map((r) => (
          <div key={r.id} className="flex items-center justify-between rounded-[4px] bg-[#222] p-4 text-sm">
            <span>{r.name} · {r.date} {r.time} · {r.covers} couverts</span>
            <button onClick={() => cycle(r.id)} className="rounded-[2px] bg-primary px-3 py-1.5 text-xs">{r.status}</button>
          </div>
        ))}
        {list.length === 0 && <p className="text-ivory/50">Aucune réservation.</p>}
      </div>
    </div>
  );
}

function OrdersList() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => { setOrders(getOrders()); }, []);
  return (
    <div>
      <h1 className="font-serif text-2xl">Commandes</h1>
      <div className="mt-6 space-y-2">
        {orders.map((o) => (
          <div key={o.id} className="rounded-[4px] bg-[#222] p-4 text-sm">
            <div className="flex justify-between"><span className="text-gold">Table {o.tableNumber} · {o.customerName}</span><span>{formatPrice(o.total)}</span></div>
            <p className="mt-1 text-ivory/70">{o.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}</p>
          </div>
        ))}
        {orders.length === 0 && <p className="text-ivory/50">Aucune commande.</p>}
      </div>
    </div>
  );
}

function SettingsPanel() {
  const [settings, setSettings] = useState(() => load("bamboo_settings", { whatsapp: "+228 XX XX XX XX", hours: "Lun–Dim · 12h00–15h00 et 19h00–23h00", tables: "20" }));
  useEffect(() => { localStorage.setItem("bamboo_settings", JSON.stringify(settings)); }, [settings]);
  const field = "w-full max-w-md rounded-[2px] bg-[#222] px-3 py-2 text-sm outline-none";
  return (
    <div>
      <h1 className="font-serif text-2xl">Paramètres</h1>
      <div className="mt-6 space-y-5">
        <div><label className="mb-1 block text-xs uppercase tracking-wide text-ivory/50">Numéro WhatsApp</label>
          <input value={settings.whatsapp} onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })} className={field} /></div>
        <div><label className="mb-1 block text-xs uppercase tracking-wide text-ivory/50">Horaires</label>
          <input value={settings.hours} onChange={(e) => setSettings({ ...settings, hours: e.target.value })} className={field} /></div>
        <div><label className="mb-1 block text-xs uppercase tracking-wide text-ivory/50">Nombre de tables</label>
          <input value={settings.tables} onChange={(e) => setSettings({ ...settings, tables: e.target.value })} className={field} /></div>
      </div>
    </div>
  );
}
