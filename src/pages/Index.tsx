import { useMemo, useState } from "react";
import { ArrowRight, Download, Minus, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import PizzaCard from "@/components/PizzaCard";
import Navbar from "@/components/Navbar";
import CategorySelector from "@/components/CategorySelector";
import OrderDialog from "@/components/OrderDialog";
import DishMarquee from "@/components/DishMarquee";
import {
  CATEGORY_LABELS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MENU_PDF,
  MENU_SECTIONS,
  PIZZA_UPGRADES,
  formatPrices,
  type MenuCategory,
} from "@/data/menu";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        item.name.toLowerCase().includes(query) ||
        (item.description?.toLowerCase().includes(query) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const visibleSections = MENU_SECTIONS.map((section) => ({
    section,
    items: filteredItems.filter((item) => item.section === section.id),
  })).filter(({ items }) => items.length > 0);

  const showPizzaUpgrades =
    searchQuery.trim().length === 0 && (selectedCategory === "all" || selectedCategory === "pizza");

  const showCategory = (category: MenuCategory) => {
    setSelectedCategory(category);
    setSearchQuery("");
  };

  const cartCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0);
  const cartRows = MENU_ITEMS.filter((item) => (cartItems[item.id] ?? 0) > 0);

  // The cart only pre-fills the WhatsApp message; nothing is stored or sent by the site.
  const whatsappMessage =
    cartRows.length > 0
      ? [
          "Hi Martian Pizza! I'd like to order:",
          ...cartRows.map(
            (item) => `• ${cartItems[item.id]} × ${item.name}${item.category === "pizza" ? " (size: S / M)" : ""}`,
          ),
          "",
          "Delivery address: ",
        ].join("\n")
      : undefined;

  const addItem = (itemId: string) => {
    setCartItems((current) => ({ ...current, [itemId]: (current[itemId] ?? 0) + 1 }));
  };

  const changeQuantity = (itemId: string, change: number) => {
    setCartItems((current) => {
      const nextQuantity = (current[itemId] ?? 0) + change;
      if (nextQuantity <= 0) {
        const nextItems = { ...current };
        delete nextItems[itemId];
        return nextItems;
      }
      return { ...current, [itemId]: nextQuantity };
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />

      <main>
        <section id="home" className="scroll-mt-24 px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div className="max-w-2xl">
                <p className="mb-5 text-xs font-bold uppercase text-primary sm:text-sm">
                  Martian Pizza · Pizza, sides & sweet bites
                </p>
                <h1 className="font-outfit text-5xl font-bold leading-[1.04] text-foreground sm:text-6xl">
                  A little magic,
                  <br />
                  a lot of pizza.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                  Out of this world flavors, delivered to your dome.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button type="button" size="lg" className="rounded-full px-6" onClick={() => setIsOrderOpen(true)}>
                    Order now
                    <ArrowRight aria-hidden="true" />
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-full border-primary/25 px-6">
                    <a href="#menu">Explore the menu</a>
                  </Button>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[460px]">
                <div className="absolute -inset-3 rounded-full border border-primary/20 sm:-inset-5" aria-hidden="true" />
                <div className="relative aspect-square overflow-hidden rounded-full bg-secondary">
                  <img
                    src="/images/magic-mushroom.webp"
                    alt="Magic Mushroom pizza with vegetables, mushrooms, and olives"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                </div>
                <div className="absolute bottom-4 left-4 rounded-full border border-border/70 bg-background/95 px-4 py-2 text-sm font-semibold text-foreground sm:bottom-7 sm:left-7">
                  Magic Mushroom
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-border pt-6">
              <DishMarquee onSelect={showCategory} />
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-24 border-y border-border bg-card px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-3 text-xs font-bold uppercase text-primary sm:text-sm">The menu</p>
              <h2 className="font-outfit text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                Good food, no gravity.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                Hand tossed pizzas, wraps, pastas, sides, combos, and something sweet.
              </p>
              <a
                href={MENU_PDF.href}
                download={MENU_PDF.fileName}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download full menu (PDF, {MENU_PDF.size})
              </a>
            </div>

            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <CategorySelector
                categories={MENU_CATEGORIES}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
              <div className="relative w-full lg:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search the menu"
                  aria-label="Search menu items"
                  className="h-11 rounded-full border-border bg-background pl-10"
                />
              </div>
            </div>

            {visibleSections.length > 0 ? (
              <div className="space-y-12">
                {visibleSections.map(({ section, items }) => (
                  <section key={section.id} aria-labelledby={`menu-${section.id}`}>
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-3">
                      <h3 id={`menu-${section.id}`} className="font-outfit text-2xl font-bold text-foreground">
                        {section.title}
                      </h3>
                      {section.note && <p className="text-sm font-medium text-muted-foreground">{section.note}</p>}
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {items.map((item) => (
                        <PizzaCard key={item.id} item={item} onAdd={addItem} />
                      ))}
                    </div>

                    {section.id === "indian-special" && showPizzaUpgrades && (
                      <div className="mt-8 grid gap-6 rounded-lg border border-primary/20 bg-secondary/50 p-5 sm:grid-cols-[1fr_1fr] sm:p-6">
                        <div>
                          <h4 className="font-outfit text-lg font-bold text-foreground">Upgrade your pizza</h4>
                          <dl className="mt-3 space-y-1.5 text-sm">
                            {[...PIZZA_UPGRADES.crusts, ...PIZZA_UPGRADES.extras].map((upgrade) => (
                              <div key={upgrade.name} className="flex justify-between gap-4">
                                <dt className="text-muted-foreground">{upgrade.name}</dt>
                                <dd className="font-semibold text-foreground">{upgrade.price}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                        <div>
                          <h4 className="font-outfit text-lg font-bold text-foreground">Veg toppings</h4>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">{PIZZA_UPGRADES.toppings}.</p>
                        </div>
                      </div>
                    )}
                  </section>
                ))}
                <p className="text-center text-xs text-muted-foreground">
                  Prices in ₹, 5% GST extra. Prices on Zomato and Swiggy may differ.
                </p>
              </div>
            ) : (
              <div className="border-y border-border py-12 text-center">
                <p className="font-outfit text-xl font-semibold text-foreground">Nothing found in this orbit.</p>
                <p className="mt-2 text-sm text-muted-foreground">Try another search or choose a different category.</p>
              </div>
            )}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-md bg-secondary">
              <img
                src="/images/paneer-tikka.webp"
                alt="Paneer Tikka pizza on a wooden board"
                className="aspect-[4/3] h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-bold uppercase text-primary sm:text-sm">A little Martian magic</p>
              <h2 className="font-outfit text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                Bring a little flavor to your orbit.
              </h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
                From a loaded pizza to the last sweet bite, build a meal around whatever sounds good right now.
              </p>
              <Button asChild className="mt-7 rounded-full px-6">
                <a href="#menu">
                  Find your order
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-secondary/60 px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-bold uppercase text-primary sm:text-sm">Your next favorite is waiting</p>
              <h2 className="font-outfit text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                Ready for a tasty trip?
              </h2>
            </div>
            <Button asChild size="lg" className="rounded-full px-6">
              <a href="#menu">
                Browse the menu
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="px-4 py-7 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <a href="#home" className="flex items-center gap-2">
            <img
              src="/images/martian-logo.webp"
              alt=""
              className="h-9 w-9 object-contain"
            />
            <span className="font-outfit font-bold text-primary">Martian Pizza</span>
          </a>
          <p className="text-sm text-muted-foreground">Out of this world flavors, delivered to your dome.</p>
          <a href="#menu" className="text-sm font-semibold text-primary hover:underline">Menu</a>
        </div>
      </footer>

      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="flex h-full w-full flex-col bg-background p-6 sm:w-[420px] sm:max-w-none">
          <SheetHeader className="border-b border-border pb-5 pr-8 text-left">
            <p className="text-xs font-bold uppercase text-primary">Ready for takeoff?</p>
            <SheetTitle className="font-outfit text-2xl">Your cart</SheetTitle>
            <SheetDescription>
              {cartCount === 1 ? "1 item" : `${cartCount} items`} added from the menu.
            </SheetDescription>
          </SheetHeader>

          {cartRows.length > 0 ? (
            <div className="flex-1 overflow-y-auto py-5">
              <div className="space-y-5">
                {cartRows.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 border-b border-border pb-5">
                    <img src={item.image} alt="" className="h-16 w-16 shrink-0 rounded-md object-cover" />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-foreground">{item.name}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {CATEGORY_LABELS[item.category]} · {formatPrices(item.prices)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => changeQuantity(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        <Minus aria-hidden="true" />
                      </Button>
                      <span className="w-7 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                        {cartItems[item.id] ?? 0}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => changeQuantity(item.id, 1)}
                        aria-label={`Add one ${item.name}`}
                      >
                        <Plus aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
                <ShoppingBag aria-hidden="true" />
              </div>
              <h3 className="font-outfit text-xl font-semibold text-foreground">Your cart is ready for takeoff.</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Add a pizza, side, or sweet bite to get started.</p>
            </div>
          )}

          <SheetFooter className="mt-auto flex-col gap-2 border-t border-border pt-4 sm:flex-col sm:space-x-0">
            {cartRows.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                className="w-full justify-center text-muted-foreground"
                onClick={() => setCartItems({})}
              >
                <Trash2 aria-hidden="true" />
                Clear cart
              </Button>
            )}
            <Button
              type="button"
              className="w-full rounded-full"
              onClick={() => {
                setIsCartOpen(false);
                setIsOrderOpen(true);
              }}
            >
              Order now
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" className="w-full rounded-full" onClick={() => setIsCartOpen(false)}>
              Back to menu
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <OrderDialog open={isOrderOpen} onOpenChange={setIsOrderOpen} whatsappMessage={whatsappMessage} />
    </div>
  );
};

export default Index;
