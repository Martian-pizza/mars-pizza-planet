import { CATEGORY_LABELS, FEATURED_ITEM_IDS, MENU_ITEMS, type MenuCategory, type MenuItem } from "@/data/menu";

interface DishMarqueeProps {
  onSelect: (category: MenuCategory) => void;
}

const FEATURED = FEATURED_ITEM_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id)).filter(
  (item): item is MenuItem => Boolean(item),
);

const DishChip = ({ item, hidden, onSelect }: { item: MenuItem; hidden?: boolean; onSelect: DishMarqueeProps["onSelect"] }) => (
  <li className="shrink-0">
    <a
      href="#menu"
      onClick={() => onSelect(item.category)}
      tabIndex={hidden ? -1 : undefined}
      className="flex items-center gap-3 rounded-full border border-border bg-card py-2 pl-2 pr-5 transition-colors hover:border-primary/40 hover:bg-secondary/60"
    >
      <img
        src={item.image}
        alt=""
        className="h-16 w-16 shrink-0 rounded-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <span className="min-w-0">
        <span className="block text-xs font-medium text-muted-foreground">{CATEGORY_LABELS[item.category]}</span>
        <span className="block whitespace-nowrap text-sm font-semibold text-foreground">{item.name}</span>
        <span className="block text-xs font-semibold text-primary">from ₹{Math.min(...item.prices.map((p) => p.amount))}</span>
      </span>
    </a>
  </li>
);

// Infinite strip: the list is rendered twice and the track slides by exactly one copy (-50%),
// so the loop is seamless. Pauses on hover/focus; stops and becomes scrollable with reduced motion.
const DishMarquee = ({ onSelect }: DishMarqueeProps) => (
  <div className="marquee group/marquee relative" aria-label="Featured dishes">
    <div className="marquee-track flex w-max gap-4 py-1">
      <ul className="flex gap-4">
        {FEATURED.map((item) => (
          <DishChip key={item.id} item={item} onSelect={onSelect} />
        ))}
      </ul>
      <ul className="marquee-copy flex gap-4" aria-hidden="true">
        {FEATURED.map((item) => (
          <DishChip key={item.id} item={item} hidden onSelect={onSelect} />
        ))}
      </ul>
    </div>
  </div>
);

export default DishMarquee;
