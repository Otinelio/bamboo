export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in FCFA, 0 means "sur demande"
  priceLabel?: string; // override display
  tags?: string[];
  category: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export const WHATSAPP_NUMBER = "22890000000"; // +228 placeholder

export const menu: MenuCategory[] = [
  {
    id: "entrees",
    label: "Entrées",
    items: [
      { id: "e1", category: "entrees", name: "Tartare de thon, émulsion wasabi", description: "Émulsion wasabi, chips de taro", price: 6500 },
      { id: "e2", category: "entrees", name: "Nem croustillant au poulet fumé", description: "Sauce cacahuète gingembre", price: 5500 },
      { id: "e3", category: "entrees", name: "Velouté de patate douce et gingembre", description: "Crème de coco", price: 4800, tags: ["Végétarien"] },
      { id: "e4", category: "entrees", name: "Salade de papaye verte", description: "Vinaigrette citronnelle, crevettes grillées", price: 5200 },
    ],
  },
  {
    id: "plats",
    label: "Plats",
    items: [
      { id: "p1", category: "plats", name: "Filet de poulet fermier", description: "Jus au thym et beurre noisette, écrasé de plantain", price: 9800 },
      { id: "p2", category: "plats", name: "Côte de veau braisée", description: "Sauce bordelaise légère, légumes du jardin", price: 14500 },
      { id: "p3", category: "plats", name: "Pavé de poisson du jour", description: "Beurre blanc aux agrumes, riz jasmin", price: 11200 },
    ],
  },
  {
    id: "asie",
    label: "Fusion Asie",
    items: [
      { id: "a1", category: "asie", name: "Canard laqué à la sauce hoisin", description: "Galettes de riz soufflé, concombre", price: 13500 },
      { id: "a2", category: "asie", name: "Wok de crevettes au basilic thaï", description: "Riz gluant", price: 10500 },
      { id: "a3", category: "asie", name: "Ramen maison", description: "Bouillon dashi corsé, œuf mollet, champignons noirs", price: 8800 },
    ],
  },
  {
    id: "afrique",
    label: "Fusion Afrique",
    items: [
      { id: "af1", category: "afrique", name: "Tilapia grillé sauce piment vert", description: "Attiéké maison, légumes fermentés", price: 9200 },
      { id: "af2", category: "afrique", name: "Brochettes d'agneau au ras el hanout", description: "Semoule parfumée", price: 12000 },
      { id: "af3", category: "afrique", name: "Poulet yassa revisité", description: "Oignons confits, olives vertes, frites croustillantes", price: 8500 },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      { id: "d1", category: "desserts", name: "Fondant au chocolat noir 70%", description: "Glace à la vanille de Madagascar", price: 4500, tags: ["Végétarien"] },
      { id: "d2", category: "desserts", name: "Panna cotta coco-citron vert", description: "Coulis de mangue", price: 3800, tags: ["Végétarien"] },
      { id: "d3", category: "desserts", name: "Mille-feuille à la crème de baobab", description: "Caramel au beurre salé", price: 4200, tags: ["Végétarien"] },
      { id: "d4", category: "desserts", name: "Sorbet maison", description: "Mangue, passion, ou citron vert", price: 2800, tags: ["Végétarien", "Sans gluten"] },
    ],
  },
  {
    id: "boissons",
    label: "Boissons",
    items: [
      { id: "b1", category: "boissons", name: "Eau minérale (50cl / 1L)", description: "Plate ou gazeuse", price: 800, priceLabel: "800 / 1 200 FCFA" },
      { id: "b2", category: "boissons", name: "Jus frais pressés", description: "Ananas, bissap, gingembre-citron, fruit de la passion", price: 2200 },
      { id: "b3", category: "boissons", name: "Café / Thé vert / Infusions", description: "Sélection chaude", price: 1800 },
    ],
  },
  {
    id: "vins",
    label: "Vins & Cocktails",
    items: [
      { id: "v1", category: "vins", name: "Cocktail signature « Bamboo Sour »", description: "Citron vert, gingembre, basilic, gin", price: 5500 },
      { id: "v2", category: "vins", name: "Mojito de la maison", description: "Rhum, menthe fraîche, citron vert", price: 4800 },
      { id: "v3", category: "vins", name: "Sélection de vins au verre", description: "Blanc / rouge / rosé", price: 4500, priceLabel: "à partir de 4 500 FCFA" },
      { id: "v4", category: "vins", name: "Bouteille de vin importé", description: "Carte des vins disponible", price: 0, priceLabel: "sur demande" },
    ],
  },
];

export const allItems: MenuItem[] = menu.flatMap((c) => c.items);

export function formatPrice(n: number): string {
  return n.toLocaleString("fr-FR").replace(/\u00a0/g, " ") + " FCFA";
}