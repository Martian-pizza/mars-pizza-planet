import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MenuItem } from "@/data/menu";

interface PizzaCardProps {
  item: MenuItem;
  onAdd: (itemId: string) => void;
}

// Combo and offer photos are wide banners from the printed menu.
const BANNER_ASPECT: Partial<Record<MenuItem["category"], string>> = {
  combos: "aspect-[3/1]",
  offers: "aspect-[13/6]",
};
const isWide = (item: MenuItem) => item.category in BANNER_ASPECT;

const PizzaCard = ({ item, onAdd }: PizzaCardProps) => (
  <article
    className={`group flex gap-4 rounded-lg border border-border bg-card p-3 transition-shadow hover:shadow-md ${isWide(item) ? "flex-col gap-3" : ""}`}
  >
    <div
      className={`relative shrink-0 overflow-hidden rounded-md bg-muted ${isWide(item) ? `${BANNER_ASPECT[item.category]} w-full` : "h-24 w-24"}`}
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        loading="lazy"
        decoding="async"
      />
      {item.isNew && (
        <span className="absolute left-1.5 top-1.5 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase text-primary-foreground">
          New
        </span>
      )}
    </div>

    <div className="flex min-w-0 flex-1 flex-col">
      <h4 className="font-semibold leading-snug text-card-foreground">{item.name}</h4>
      {item.description && (
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">{item.description}</p>
      )}
      <div className="mt-auto flex items-end justify-between gap-2 pt-2">
        <p className="flex flex-wrap gap-x-2 gap-y-0.5 text-sm font-semibold text-primary">
          {item.priceNote && <span className="text-xs font-semibold uppercase tracking-wide">{item.priceNote}</span>}
          {item.prices.map((price) => (
            <span key={price.label ?? "price"} className="whitespace-nowrap">
              {price.label && <span className="mr-1 text-xs font-medium text-muted-foreground">{price.label}</span>}
              ₹{price.amount}
            </span>
          ))}
        </p>
        {item.prices.length > 0 && (
          <Button
            type="button"
            size="icon"
            className="h-8 w-8 shrink-0 rounded-full"
            onClick={() => onAdd(item.id)}
            aria-label={`Add ${item.name} to cart`}
            title="Add to cart"
          >
            <Plus aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  </article>
);

export default PizzaCard;
