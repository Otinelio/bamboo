import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Clock, MessageCircle, Mail } from "lucide-react";
import { openWhatsApp } from "@/lib/whatsapp";

export const Route = createFileRoute("/_public/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Localisation — BAMBOO Restaurant" },
      { name: "description", content: "Contactez BAMBOO à Maison Mayaki, Adidogomé, Lomé, Togo. Horaires, adresse et message direct via WhatsApp." },
      { property: "og:title", content: "Contact — BAMBOO" },
      { property: "og:description", content: "Maison Mayaki, Adidogomé, Lomé, Togo." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Message BAMBOO Restaurant\n---\nDe: ${form.name}\nEmail: ${form.email}\n---\n${form.message}`;
    openWhatsApp(msg);
  };

  return (
    <div className="bg-ivory pt-20">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <h1 className="font-serif text-4xl text-primary md:text-5xl">Contact & Localisation</h1>
          <ul className="mt-8 space-y-5 text-charcoal">
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 text-gold" /> Maison Mayaki, Adidogomé, Lomé, Togo</li>
            <li className="flex items-start gap-3"><Clock className="mt-0.5 text-gold" /> Lundi–Dimanche · 12h00–15h00 et 19h00–23h00</li>
            <li className="flex items-start gap-3"><MessageCircle className="mt-0.5 text-gold" /> +228 XX XX XX XX</li>
            <li className="flex items-start gap-3"><Mail className="mt-0.5 text-gold" /> contact@bamboo-mayaki.com</li>
          </ul>
          <div className="mt-8 overflow-hidden rounded-[4px] border border-primary/10">
            <iframe
              title="Carte Adidogomé, Lomé"
              src="https://www.google.com/maps?q=Adidogom%C3%A9,Lom%C3%A9,Togo&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </div>

        <form onSubmit={submit} className="rounded-[4px] border border-primary/10 bg-white p-8">
          <h2 className="font-serif text-2xl text-charcoal">Écrivez-nous</h2>
          <div className="mt-6 space-y-4">
            <input
              required
              placeholder="Prénom et Nom"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-[2px] border border-primary/20 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-[2px] border border-primary/20 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
            <textarea
              required
              rows={5}
              placeholder="Votre message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-[2px] border border-primary/20 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-[2px] bg-primary py-3 text-xs uppercase tracking-[0.1em] text-ivory hover:bg-primary-dark"
            >
              <MessageCircle size={18} /> Envoyer via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}