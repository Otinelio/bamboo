import { createFileRoute } from "@tanstack/react-router";
import { Globe2, Wind, Leaf } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/_public/about")({
  head: () => ({
    meta: [
      { title: "Notre Histoire — BAMBOO Restaurant" },
      { name: "description", content: "L'histoire de BAMBOO à Maison Mayaki : une vision fusion réunissant l'Occident, l'Asie et l'Afrique autour d'une même table à Lomé." },
      { property: "og:title", content: "Notre Histoire — BAMBOO" },
      { property: "og:description", content: "Une cuisine qui voyage, une terrasse au bord de l'eau." },
    ],
  }),
  component: AboutPage,
});

const img = (q: string, w = 1200) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&q=80`;

const pillars = [
  { Icon: Globe2, title: "Terres d'Occident", desc: "Des classiques revisités avec finesse. Beurres montés, jus réduits et cuissons précises." },
  { Icon: Wind, title: "Saveurs d'Asie", desc: "L'équilibre du sucré-salé et des épices. Bouillons profonds et fraîcheur des herbes." },
  { Icon: Leaf, title: "Racines d'Afrique", desc: "Les produits du terroir sublimés. Attiéké, plantain et piments verts en vedette." },
];

const team = [
  { name: "Chef Kossi A.", role: "Chef Exécutif", photo: "photo-1577219491135-ce391730fb2c" },
  { name: "Élise M.", role: "Sommelière", photo: "photo-1494790108377-be9c29b29330" },
  { name: "Daniel O.", role: "Chef Pâtissier", photo: "photo-1583394838336-acd977736f90" },
];

function AboutPage() {
  return (
    <div className="bg-ivory">
      <PageHero image={img("photo-1441974231531-c6227db76b6e", 1600)} title="Notre Histoire" height="60vh" overlay={0.65} />

      <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 md:grid-cols-2">
        <Reveal>
          <div>
            <p className="text-[#555]">
              Niché au sein de Maison Mayaki, à Adidogomé, BAMBOO est né du désir de créer un lieu où la
              gastronomie devient voyage. Trois continents, une seule table.
            </p>
            <div className="my-6 border-l-[3px] border-gold bg-primary p-6">
              <p className="font-serif text-xl italic text-ivory">
                « Nous voulions une cuisine sans frontières, ancrée dans la nature et portée par
                l'élégance calme de Lomé. »
              </p>
            </div>
            <p className="text-[#555]">
              De la terrasse au bord de l'eau aux assiettes dressées avec soin, chaque détail célèbre la
              rencontre des cultures et le respect du produit.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <img src={img("photo-1517248135467-4c7edcad34c4")} alt="Salle du restaurant" loading="lazy" className="h-[460px] w-full rounded-[4px] object-cover" />
        </Reveal>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <div className="border-t-2 border-gold pt-6">
                <p.Icon size={32} className="text-primary" />
                <h3 className="mt-4 font-serif text-2xl text-charcoal">{p.title}</h3>
                <p className="mt-2 text-sm text-[#555]">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative h-[60vh] overflow-hidden">
        <img src={img("photo-1540541338287-41700207dee6", 1600)} alt="Terrasse au coucher du soleil" className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/80 to-transparent">
          <p className="mx-auto max-w-[1200px] px-6 pb-10 font-serif text-2xl italic text-ivory md:text-3xl">
            Une terrasse au bord de l'eau. Une cuisine qui voyage.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal>
            <h2 className="text-center font-serif text-4xl text-primary">En Cuisine</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.12}>
                <div className="group rounded-[4px] border border-primary/10 bg-white p-6 text-center transition-all hover:border-gold/50">
                  <img src={img(m.photo, 400)} alt={m.name} loading="lazy" className="mx-auto h-32 w-32 rounded-full object-cover" />
                  <h3 className="mt-4 font-serif text-xl text-charcoal">{m.name}</h3>
                  <p className="text-sm text-gold">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}