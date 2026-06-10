import { Plus } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, type MenuItem } from "@/data/menu";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const add = useCartStore((s) => s.add);
  return (
    <div className="group flex items-start justify-between gap-4 border-b border-primary/10 py-5">
      <div className="flex-1">
        <h4 className="font-serif text-xl text-charcoal">{item.name}</h4>
        <p className="mt-1 text-sm italic text-[#555]">{item.description}</p>
        {item.tags && item.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] uppercase tracking-wide text-primary"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="whitespace-nowrap font-semibold text-gold">
          {item.priceLabel ?? formatPrice(item.price)}
        </span>
        {item.price > 0 && (
          <button
            onClick={() => add({ id: item.id, name: item.name, price: item.price })}
            aria-label={`Ajouter ${item.name}`}
            className="rounded-full border border-primary/30 p-1.5 text-primary transition-colors hover:bg-primary hover:text-ivory"
          >
            <Plus size={16} />
          </button>
        )}
      </div>
    </div>
  );
}