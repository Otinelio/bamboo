import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { openWhatsApp } from "@/lib/whatsapp";

export const Route = createFileRoute("/_public/reserve")({
  head: () => ({
    meta: [
      { title: "Réserver une Table — BAMBOO Restaurant" },
      { name: "description", content: "Réservez votre table chez BAMBOO à Maison Mayaki, Lomé. Confirmation rapide via WhatsApp." },
      { property: "og:title", content: "Réservez Votre Table — BAMBOO" },
      { property: "og:description", content: "Dîner romantique, affaires ou célébration — réservez en quelques secondes." },
    ],
  }),
  component: ReservePage,
});

const times: string[] = [];
for (let h = 12; h <= 14; h++) for (const m of [0, 30]) { if (h === 14 && m > 30) break; times.push(`${h}h${m === 0 ? "00" : "30"}`); }
for (let h = 19; h <= 22; h++) for (const m of [0, 30]) { times.push(`${h}h${m === 0 ? "00" : "30"}`); }

const occasions = ["Dîner romantique", "Affaires", "Anniversaire", "Soirée entre amis", "Autre"];

function ReservePage() {
  const [sent, setSent] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", covers: "2", occasion: occasions[0], notes: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Demande de réservation — BAMBOO Restaurant\n---\nNom: ${form.name}\nTéléphone: ${form.phone}\nDate: ${form.date}\nHeure: ${form.time}\nCouverts: ${form.covers}\nOccasion: ${form.occasion}\nDemandes spéciales: ${form.notes || "—"}\n---\nMerci de confirmer cette réservation.`;
    openWhatsApp(msg);
    setSent(true);
  };

  const field = "w-full rounded-[2px] border border-primary/20 px-3 py-2.5 text-sm outline-none focus:border-gold bg-white";

  if (sent) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 pt-20 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-primary"
        >
          <Check size={48} className="text-ivory" />
        </motion.div>
        <h1 className="mt-8 font-serif text-3xl text-primary">Demande envoyée</h1>
        <p className="mt-3 max-w-md text-[#555]">
          Votre demande a été envoyée. Nous vous confirmons très vite.
        </p>
        <button onClick={() => setSent(false)} className="mt-8 text-xs uppercase tracking-[0.1em] text-primary underline-offset-4 hover:underline">
          Nouvelle réservation
        </button>
      </div>
    );
  }

  return (
    <div className="bg-ivory">
      <PageHero image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80" title="Réservez Votre Table" subtitle="Maison Mayaki · Lomé" overlay={0.65} />
      <div className="mx-auto max-w-2xl px-6 py-16">
        <form onSubmit={submit} className="space-y-4 rounded-[4px] border border-primary/10 bg-white p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required placeholder="Prénom et Nom" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
            <input required placeholder="Téléphone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={field} />
            <input required type="date" min={today} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={field} />
            <select required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={field}>
              <option value="">Heure</option>
              {times.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select value={form.covers} onChange={(e) => setForm({ ...form, covers: e.target.value })} className={field}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} couvert{n > 1 ? "s" : ""}</option>)}
            </select>
            <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} className={field}>
              {occasions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <textarea rows={4} placeholder="Demandes spéciales (optionnel)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={field} />
          <button type="submit" className="w-full rounded-[2px] bg-primary py-3 text-xs uppercase tracking-[0.1em] text-ivory hover:bg-primary-dark">
            Envoyer la demande
          </button>
        </form>
      </div>
    </div>
  );
}