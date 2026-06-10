import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/_public/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — BAMBOO Restaurant" },
      { name: "description", content: "Découvrez en images l'univers de BAMBOO : cuisine, cadre, terrasse et détails à Maison Mayaki, Lomé." },
      { property: "og:title", content: "Galerie — BAMBOO" },
      { property: "og:description", content: "Cuisine, cadre & terrasse, événements et détails." },
    ],
  }),
  component: GalleryPage,
});

const img = (q: string, w = 900) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&q=80`;

const photos = [
  { id: "photo-1517248135467-4c7edcad34c4", cat: "Cadre & Terrasse" },
  { id: "photo-1414235077428-338989a2e8c0", cat: "Cuisine" },
  { id: "photo-1559339352-11d035aa65de", cat: "Cuisine" },
  { id: "photo-1551218808-94e220e084d2", cat: "Détails" },
  { id: "photo-1600891964599-f61ba0e24092", cat: "Cuisine" },
  { id: "photo-1424847651672-bf20a4b0982b", cat: "Détails" },
  { id: "photo-1540541338287-41700207dee6", cat: "Cadre & Terrasse" },
  { id: "photo-1551632436-cbf8dd35adfa", cat: "Cadre & Terrasse" },
  { id: "photo-1514933651103-005eec06c04b", cat: "Évènements" },
  { id: "photo-1485962398705-ef6a13c41e8f", cat: "Évènements" },
  { id: "photo-1592861956120-e524fc739696", cat: "Détails" },
  { id: "photo-1467003909585-2f8a72700288", cat: "Cuisine" },
];

const filters = ["Tous", "Cuisine", "Cadre & Terrasse", "Évènements", "Détails"];

function GalleryPage() {
  const [filter, setFilter] = useState("Tous");
  const [active, setActive] = useState<number | null>(null);
  const shown = photos.filter((p) => filter === "Tous" || p.cat === filter);

  const nav = (dir: number) => {
    if (active === null) return;
    setActive((active + dir + shown.length) % shown.length);
  };

  return (
    <div className="bg-ivory">
      <section className="flex h-[40vh] items-center justify-center bg-primary-dark pt-20">
        <div className="text-center">
          <h1 className="font-serif text-5xl text-ivory md:text-6xl">Galerie</h1>
          <span className="mx-auto mt-3 block h-px w-16 bg-gold" />
        </div>
      </section>

      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-2 px-6 py-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
              filter === f ? "border-primary bg-primary text-ivory" : "border-primary/20 text-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-[1200px] columns-1 gap-4 px-6 pb-20 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {shown.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setActive(i)}
            className="group relative block w-full overflow-hidden rounded-[4px]"
          >
            <img src={img(p.id)} alt={p.cat} loading="lazy" className="w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100" style={{ backgroundColor: "rgba(31,59,40,0.7)" }}>
              <ZoomIn size={28} className="text-ivory" />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button className="absolute right-6 top-6 text-ivory" onClick={() => setActive(null)} aria-label="Fermer">
              <X size={32} />
            </button>
            <button className="absolute left-4 text-ivory md:left-10" onClick={(e) => { e.stopPropagation(); nav(-1); }} aria-label="Précédent">
              <ChevronLeft size={40} />
            </button>
            <motion.img
              key={shown[active].id}
              src={img(shown[active].id, 1400)}
              alt={shown[active].cat}
              className="max-h-[85vh] max-w-full rounded-[4px] object-contain"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button className="absolute right-4 text-ivory md:right-10" onClick={(e) => { e.stopPropagation(); nav(1); }} aria-label="Suivant">
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}