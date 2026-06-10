import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Utensils, Leaf, Globe, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { formatPrice } from "@/data/menu";

export const Route = createFileRoute("/_public/")({
  head: () => ({
    meta: [
      { title: "BAMBOO — Cuisine Fusion à Maison Mayaki, Lomé" },
      { name: "description", content: "BAMBOO, restaurant gastronomique fusion à Maison Mayaki, Adidogomé, Lomé. Occident, Asie et Afrique réunis autour d'une même table." },
      { property: "og:title", content: "BAMBOO — Une Table au Cœur de la Nature" },
      { property: "og:description", content: "Cuisine fusion · Occident · Asie · Afrique. Réservez votre table à Maison Mayaki, Lomé." },
    ],
  }),
  component: HomePage,
});

const img = (q: string, w = 1200) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&q=80`;

const signatures = [
  { name: "Canard laqué hoisin", desc: "Galettes de riz soufflé, concombre", price: 13500, photo: "photo-1604908176997-125f25cc6f3d" },
  { name: "Tartare de thon, wasabi", desc: "Émulsion wasabi, chips de taro", price: 6500, photo: "photo-1553621042-f6e147245754" },
  { name: "Tilapia sauce piment vert", desc: "Attiéké maison, légumes fermentés", price: 9200, photo: "photo-1467003909585-2f8a72700288" },
];

const gallery = [
  "photo-1517248135467-4c7edcad34c4",
  "photo-1414235077428-338989a2e8c0",
  "photo-1559339352-11d035aa65de",
  "photo-1551218808-94e220e084d2",
  "photo-1600891964599-f61ba0e24092",
  "photo-1424847651672-bf20a4b0982b",
];

const testimonials = [
  { quote: "Une expérience sensorielle rare à Lomé. Le cadre et la cuisine subliment chaque instant.", name: "Aïcha D." },
  { quote: "La fusion des saveurs est maîtrisée à la perfection. Notre nouvelle adresse favorite.", name: "Marc L." },
  { quote: "Service impeccable, terrasse magnifique. Un véritable voyage culinaire.", name: "Fatou K." },
];

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-screen items-center justify-center overflow-hidden">
        <img
          src={img("photo-1551632436-cbf8dd35adfa", 1920)}
          alt="Terrasse élégante du restaurant BAMBOO"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(31,59,40,0.6)" }} />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-sm uppercase tracking-[0.3em] text-gold"
          >
            Cuisine fusion · Occident · Asie · Afrique
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-6 font-serif text-5xl leading-tight tracking-[0.04em] text-ivory md:text-7xl"
          >
            Une Table au Cœur de la Nature
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/menu"
              className="rounded-[2px] border border-ivory px-8 py-3 text-xs uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-ivory hover:text-charcoal"
            >
              Voir le Menu
            </Link>
            <Link
              to="/reserve"
              className="rounded-[2px] border border-gold bg-primary px-8 py-3 text-xs uppercase tracking-[0.1em] text-ivory transition-colors hover:bg-primary-dark"
            >
              Réserver une Table
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 h-12 w-px -translate-x-1/2 bg-ivory/60" style={{ animation: "scroll-pulse 2s ease-in-out infinite" }} />
      </section>

      {/* Signature strip */}
      <section className="bg-primary py-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 text-center md:grid-cols-3">
          {[
            { Icon: Utensils, label: "Cuisine Gastronomique" },
            { Icon: Leaf, label: "Produits Naturels & Frais" },
            { Icon: Globe, label: "Fusion 3 Continents" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <Icon size={36} className="text-gold" />
              <span className="font-caps text-lg uppercase tracking-[0.12em] text-ivory">{label}</span>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center font-caps text-sm uppercase tracking-[0.3em] text-gold">
          3 continents · 1 table
        </p>
      </section>

      {/* Featured dishes */}
      <section className="bg-primary-dark py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal>
            <h2 className="text-center font-serif text-4xl text-ivory md:text-5xl">Nos Signatures</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {signatures.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.12}>
                <div className="group overflow-hidden rounded-[4px] bg-charcoal/40 transition-transform duration-300 hover:-translate-y-1.5">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={img(d.photo)}
                      alt={d.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl text-ivory">{d.name}</h3>
                    <p className="mt-1 text-sm text-ivory/70">{d.desc}</p>
                    <p className="mt-3 font-semibold text-gold">{formatPrice(d.price)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 md:grid-cols-2">
          <Reveal>
            <img
              src={img("photo-1592861956120-e524fc739696")}
              alt="Intérieur élégant du restaurant"
              loading="lazy"
              className="h-[480px] w-full rounded-[4px] object-cover"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <div>
              <p className="font-serif text-2xl italic leading-relaxed text-charcoal">
                « BAMBOO est né d'une vision simple — réunir trois cultures culinaires autour d'une même
                table, dans un cadre où la nature dicte l'élégance. »
              </p>
              <div className="my-6 h-px w-10 bg-gold" />
              <p className="text-[#555]">
                Au sein de Maison Mayaki, notre cuisine célèbre la rencontre de l'Occident, de l'Asie et de
                l'Afrique. Chaque plat raconte un voyage, porté par des produits frais et une élégance
                discrète.
              </p>
              <Link
                to="/about"
                className="mt-6 inline-block text-xs uppercase tracking-[0.1em] text-primary underline-offset-4 hover:underline"
              >
                Notre histoire
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reservation banner */}
      <section className="bg-charcoal py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-4xl text-ivory md:text-5xl">Votre Table Vous Attend</h2>
          <p className="mt-4 text-gold">Réservez en quelques secondes via WhatsApp</p>
          <Link
            to="/reserve"
            className="btn-shimmer mt-8 inline-block rounded-[2px] px-10 py-4 text-xs uppercase tracking-[0.1em] text-charcoal"
          >
            Réserver Maintenant
          </Link>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="bg-primary-dark py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal>
            <h2 className="text-center font-serif text-4xl text-ivory">Galerie</h2>
          </Reveal>
          <div className="mt-10 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
            {gallery.map((g, i) => (
              <Link
                to="/gallery"
                key={g}
                className="group relative block overflow-hidden rounded-[4px]"
              >
                <img
                  src={img(g, 800)}
                  alt="Galerie BAMBOO"
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${i % 2 ? "h-72" : "h-56"}`}
                />
                <span className="absolute inset-0 flex items-center justify-center bg-primary-dark/0 text-ivory opacity-0 transition-all duration-300 group-hover:bg-primary-dark/60 group-hover:opacity-100">
                  Voir la Galerie
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.12}>
                <div className="h-full rounded-[4px] bg-primary-dark p-8" style={{ border: "1px solid rgba(200,169,106,0.2)" }}>
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={16} fill="#C8A96A" />
                    ))}
                  </div>
                  <p className="mt-4 font-serif text-lg italic text-ivory">« {t.quote} »</p>
                  <p className="mt-4 text-sm text-ivory/60">{t.name} · Dîner au BAMBOO</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}