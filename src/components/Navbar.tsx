
import { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
];

const Navbar = ({ cartCount, onCartOpen }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-border/70 bg-background/95 px-4 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4">
        <a href="#home" className="flex min-w-0 items-center gap-2" onClick={closeMenu}>
          <img
            src="/lovable-uploads/29c32467-a36b-4f22-9e54-749851e1e386.png"
            alt="Martian Pizza logo"
            className="h-11 w-11 shrink-0 object-contain"
          />
          <span className="whitespace-nowrap font-outfit text-base font-bold text-primary sm:text-lg">
            Martian Pizza
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center md:flex">
          <Button
            type="button"
            variant="outline"
            className="rounded-full border-primary/25 px-4 text-foreground hover:bg-secondary"
            onClick={onCartOpen}
          >
            <ShoppingBag aria-hidden="true" />
            Cart
            {cartCount > 0 && (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-semibold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="relative rounded-full border-primary/25"
            onClick={onCartOpen}
            aria-label={`Open cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
            title="Open cart"
          >
            <ShoppingBag aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="rounded-full border-primary/25"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            title={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-border bg-background px-5 py-4 shadow-sm md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
