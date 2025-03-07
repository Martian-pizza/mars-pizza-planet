
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  label: string;
}

interface CategorySelectorProps {
  categories: Category[];
  selected: string;
  onSelect: (id: string) => void;
}

const CategorySelector = ({ categories, selected, onSelect }: CategorySelectorProps) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={cn(
            "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors",
            selected === category.id
              ? "bg-primary text-white"
              : "bg-white/10 text-white hover:bg-white/20"
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default CategorySelector;
