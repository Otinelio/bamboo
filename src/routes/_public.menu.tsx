import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { MenuItemCard } from "@/components/MenuItemCard";
import { CartDrawer } from "@/components/CartDrawer";
import { menu } from "@/data/menu";

export const Route = createFileRoute("/_public/menu")({
  head: () => ({
    meta: [
      { title: "Notre Carte — BAMBOO Restaurant" },
      { name: "description", content: "Découvrez la carte fusion de BAMBOO : entrées, plats Occident, Asie, Afrique, desserts, vins et cocktails." },
      { property: "og:title", content: "Notre Carte — BAMBOO" },
      { property: "og:description", content: "Fusion · Occident · Asie · Afrique" },
    ],
  }),
  component: MenuPage,
});

const img = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80";

function MenuPage() {
  return (
    <div className="bg-ivory">
      <PageHero image={img} title="Notre Carte" subtitle="Fusion · Occident · Asie · Afrique" overlay={0.7} />

      <nav className="sticky top-[72px] z-30 border-y border-primary/10 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-6 py-3">
          {menu.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="whitespace-nowrap rounded-full border border-primary/20 px-4 py-1.5 text-xs uppercase tracking-wide text-primary transition-colors hover:bg-primary hover:text-ivory"
            >
              {c.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-[1200px] px-6 py-16">
        {menu.map((cat) => (
          <section key={cat.id} id={cat.id} className="mb-16 scroll-mt-40">
            <h2 className="inline-block font-serif text-3xl text-primary">
              {cat.label}
              <span className="mt-2 block h-px w-full bg-gold" />
            </h2>
            <div className="mt-6 grid gap-x-12 md:grid-cols-2">
              {cat.items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <CartDrawer />
    </div>
  );
}