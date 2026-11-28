import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  label: string;
}

interface CategorySelectorProps {
  categories: readonly Category[];
  selected: string;
  onSelect: (id: string) => void;
}

const CategorySelector = ({ categories, selected, onSelect }: CategorySelectorProps) => (
  <div
    className="hide-scrollbar flex gap-2 overflow-x-auto pb-1"
    role="tablist"
    aria-label="Filter menu by category"
  >
    {categories.map((category) => (
      <Button
        key={category.id}
        type="button"
        role="tab"
        aria-selected={selected === category.id}
        onClick={() => onSelect(category.id)}
        variant={selected === category.id ? "default" : "outline"}
        className={cn(
          "h-10 shrink-0 rounded-full px-5 font-medium",
          selected !== category.id && "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground",
        )}
      >
        {category.label}
      </Button>
    ))}
  </div>
);

export default CategorySelector;
