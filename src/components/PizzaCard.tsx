import { Button } from "@/components/ui/button";
import type { MenuItem } from "@/data/menu";
import { Plus } from "lucide-react";

interface PizzaCardProps {
  item: MenuItem;
  onAdd: (itemId: string) => void;
}

const CATEGORY_LABELS = {
  pizza: "Pizza",
  sides: "Side",
  dessert: "Dessert",
} as const;

const PizzaCard = ({ item, onAdd }: PizzaCardProps) => (
  <article className="group overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-md">
    <div className="relative aspect-[4/3] overflow-hidden bg-muted">
      <img
        src={item.image}
        alt={item.name}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
      />
      <span className="absolute left-3 top-3 rounded-full border border-border/80 bg-background/90 px-3 py-1 text-xs font-semibold text-foreground">
        {CATEGORY_LABELS[item.category]}
      </span>
    </div>
    <div className="flex min-h-40 flex-col p-4">
      <h3 className="text-lg font-semibold leading-snug text-card-foreground">{item.name}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
      <div className="mt-auto flex justify-end pt-4">
        <Button
          type="button"
          size="sm"
          className="rounded-full px-4"
          onClick={() => onAdd(item.id)}
          aria-label={`Add ${item.name} to cart`}
        >
          <Plus aria-hidden="true" />
          Add
        </Button>
      </div>
    </div>
  </article>
);

export default PizzaCard;
