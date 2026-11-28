// Source of truth: the printed Martian Pizza menu (public/martian-pizza-menu.pdf).
// Prices are in ₹, before 5% GST.

export type MenuCategory = "offers" | "pizza" | "pizza-mania" | "wraps" | "pasta" | "sides" | "combos" | "dessert";

export interface MenuPrice {
  label?: string;
  amount: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  /** Shown instead of prices, e.g. for offers. */
  priceNote?: string;
  category: MenuCategory;
  section: string;
  image: string;
  prices: MenuPrice[];
  isNew?: boolean;
}

export interface MenuSection {
  id: string;
  title: string;
  category: MenuCategory;
  note?: string;
}

export const CONTACT = {
  phoneDisplay: "70076 83072",
  phoneE164: "+917007683072",
  whatsapp: "917007683072",
  hours: "Open till 12:30 am",
};

export const MENU_PDF = {
  href: "/martian-pizza-menu.pdf",
  fileName: "Martian-Pizza-Menu.pdf",
  size: "1.9 MB",
};

export const MENU_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "offers", label: "Offers" },
  { id: "pizza", label: "Pizzas" },
  { id: "pizza-mania", label: "Pizza Mania" },
  { id: "wraps", label: "Wraps" },
  { id: "pasta", label: "Pasta" },
  { id: "sides", label: "Sides" },
  { id: "combos", label: "Combos" },
  { id: "dessert", label: "Dessert" },
] as const;

export const CATEGORY_LABELS: Record<MenuCategory, string> = {
  offers: "Offer",
  pizza: "Pizza",
  "pizza-mania": "Pizza Mania",
  wraps: "Wrap",
  pasta: "Pasta",
  sides: "Side",
  combos: "Combo",
  dessert: "Dessert",
};

export const MENU_SECTIONS: MenuSection[] = [
  { id: "offers", title: "Offers", category: "offers", note: "5% GST extra" },
  { id: "basic-concept", title: "Basic Concept", category: "pizza", note: "Hand tossed · Small 8″ / Medium 10″" },
  { id: "cheesy-special-treats", title: "Cheesy Special Treats", category: "pizza", note: "Small 8″ ₹189 · Medium 10″ ₹339" },
  { id: "cheesy-overloaded", title: "Cheesy Overloaded Pizzas", category: "pizza", note: "Small 8″ ₹219 · Medium 10″ ₹399" },
  { id: "martians-special", title: "Martian’s Special", category: "pizza", note: "Small 8″ ₹199 · Medium 10″ ₹366" },
  { id: "indian-special", title: "Indian Special Pizzas", category: "pizza", note: "New on the menu" },
  { id: "pizza-mania", title: "Pizza Mania", category: "pizza-mania", note: "Starts at ₹69 · Buttery pan base +₹20" },
  { id: "wraps", title: "Wraps & Rolls", category: "wraps" },
  { id: "pasta", title: "Pastas", category: "pasta" },
  { id: "garlic-breads", title: "Garlic Breads & Calzones", category: "sides" },
  { id: "fries-fingers", title: "Fries, Fingers & Rolls", category: "sides", note: "Add peri peri seasoning +₹20" },
  { id: "parcels-dips", title: "Parcels & Dips", category: "sides" },
  { id: "value-combos", title: "Value Combos", category: "combos", note: "Serves 2" },
  { id: "party-combos", title: "Party Combos", category: "combos" },
  { id: "dessert", title: "Kuch Meetha Ho Jaye", category: "dessert" },
];

const img = (name: string) => `/images/menu/${name}.webp`;
const sizes = (small: number, medium: number): MenuPrice[] => [
  { label: "S", amount: small },
  { label: "M", amount: medium },
];

export const MENU_ITEMS: MenuItem[] = [
  // Offers
  {
    id: "bogo-medium-pizza",
    name: "Buy 1 Get 1 Free",
    description: "Every Wednesday & Friday on medium pizzas. Order a medium pizza and get another one free.",
    category: "offers",
    section: "offers",
    image: img("offer-bogo-wed-fri"),
    prices: [],
    priceNote: "Wed & Fri · Medium pizzas",
  },

  // Basic Concept
  { id: "margherita", name: "Margherita", description: "100% mozzarella cheese.", category: "pizza", section: "basic-concept", image: img("margherita"), prices: sizes(99, 219) },
  { id: "cheese-onion", name: "Cheese & Onion", description: "100% mozzarella cheese and onion.", category: "pizza", section: "basic-concept", image: img("cheese-onion"), prices: sizes(119, 259) },
  { id: "cheese-golden-corn", name: "Cheese & Golden Corn", description: "100% mozzarella cheese and sweet corn.", category: "pizza", section: "basic-concept", image: img("cheese-golden-corn"), prices: sizes(119, 259) },

  // Cheesy Special Treats
  { id: "double-cheese-margherita", name: "Double Cheese Margherita", description: "Loaded with extra 100% mozzarella cheese.", category: "pizza", section: "cheesy-special-treats", image: img("double-cheese-margherita"), prices: sizes(189, 339) },
  { id: "farm-house", name: "Farm House", description: "Grilled mushroom, onion, tomato, capsicum.", category: "pizza", section: "cheesy-special-treats", image: img("farm-house"), prices: sizes(189, 339) },
  { id: "tandoori-paneer", name: "Tandoori Paneer", description: "Paneer, red paprika, capsicum, onion.", category: "pizza", section: "cheesy-special-treats", image: img("tandoori-paneer"), prices: sizes(189, 339) },
  { id: "paneer-peri-peri", name: "Paneer Peri Peri", description: "Paneer, capsicum, onion, peri peri seasoning.", category: "pizza", section: "cheesy-special-treats", image: img("paneer-peri-peri"), prices: sizes(189, 339) },
  { id: "paneer-bites", name: "Paneer Bites", description: "Paneer, capsicum, red paprika, onion.", category: "pizza", section: "cheesy-special-treats", image: img("paneer-bites"), prices: sizes(189, 339) },
  { id: "chatakdar-pizza", name: "Chatakdar Pizza", description: "Paneer, capsicum, onion, red paprika with chatakdar sauce.", category: "pizza", section: "cheesy-special-treats", image: img("chatakdar-pizza"), prices: sizes(189, 339) },
  { id: "classic-veg", name: "Classic Veg", description: "Tomato, capsicum, onion, corn.", category: "pizza", section: "cheesy-special-treats", image: img("classic-veg"), prices: sizes(189, 339) },
  { id: "mexican-hunger", name: "Mexican Hunger", description: "Onion, capsicum, tomato, jalapeño.", category: "pizza", section: "cheesy-special-treats", image: img("mexican-hunger"), prices: sizes(189, 339) },

  // Cheesy Overloaded
  { id: "magic-mushroom", name: "Magic Mushroom", description: "Grilled mushroom, onion, tomato, sweet corn, black olives.", category: "pizza", section: "cheesy-overloaded", image: img("magic-mushroom"), prices: sizes(219, 399) },
  { id: "paneer-tikka-pizza", name: "Paneer Tikka Pizza", description: "Paneer tikka, onion, capsicum, red paprika.", category: "pizza", section: "cheesy-overloaded", image: img("paneer-tikka"), prices: sizes(219, 399) },
  { id: "tango-achari", name: "Tango Achari", description: "Paneer, red paprika, black olives, tomato, onion, zesty sauce.", category: "pizza", section: "cheesy-overloaded", image: img("tango-achari"), prices: sizes(219, 399) },
  { id: "veggie-paradise", name: "Veggie Paradise", description: "Red paprika, olives, capsicum, onion, golden corn.", category: "pizza", section: "cheesy-overloaded", image: img("veggie-paradise"), prices: sizes(219, 399) },
  { id: "urban-tandoori", name: "Urban Tandoori", description: "Marinated paneer, capsicum, onion, sweet corn, jalapeño.", category: "pizza", section: "cheesy-overloaded", image: img("urban-tandoori"), prices: sizes(219, 399) },
  { id: "makhani-paneer", name: "Makhani Paneer", description: "Onion, capsicum, tomato, marinated paneer.", category: "pizza", section: "cheesy-overloaded", image: img("makhani-paneer"), prices: sizes(219, 399) },

  // Martian's Special
  { id: "king-kong", name: "King Kong", description: "9 veggies: paneer, tomato, onion, black olives, mushroom, jalapeño, red paprika, capsicum, sweet corn.", category: "pizza", section: "martians-special", image: img("king-kong"), prices: sizes(199, 366) },
  { id: "peppy-paneer", name: "Peppy Paneer", description: "Marinated paneer, spicy red paprika, crisp capsicum.", category: "pizza", section: "martians-special", image: img("peppy-paneer"), prices: sizes(199, 366) },
  { id: "indi-tandoori-paneer", name: "Indi Tandoori Paneer Pizza", description: "Paneer tikka, capsicum, red paprika, mint dressing (post-bake).", category: "pizza", section: "martians-special", image: img("indi-tandoori-paneer"), prices: sizes(199, 366) },

  // Indian Special
  { id: "kadhai-paneer-pizza", name: "Kadhai Paneer Pizza", category: "pizza", section: "indian-special", image: img("kadhai-paneer-pizza"), prices: [{ amount: 129 }], isNew: true },
  { id: "achari-paneer-pizza", name: "Achari Paneer Pizza", category: "pizza", section: "indian-special", image: img("achari-paneer-pizza"), prices: [{ amount: 129 }], isNew: true },
  { id: "paneer-onion-capsicum-pizza", name: "Paneer Onion & Capsicum", category: "pizza", section: "indian-special", image: img("paneer-onion-capsicum-pizza"), prices: [{ amount: 129 }], isNew: true },
  { id: "pasta-pizza", name: "Pasta Pizza", category: "pizza", section: "indian-special", image: img("pasta-pizza"), prices: [{ amount: 139 }], isNew: true },
  { id: "spicy-harissa-pizza", name: "Spicy Harissa Pizza", category: "pizza", section: "indian-special", image: img("paneer-onion-capsicum-pizza"), prices: [{ amount: 139 }], isNew: true },

  // Pizza Mania
  { id: "pizza-mania-single", name: "Single Topping Pizza", description: "Onion, tomato, capsicum, or corn.", category: "pizza-mania", section: "pizza-mania", image: img("pizza-mania-singles"), prices: [{ label: "Onion", amount: 69 }, { label: "Tomato", amount: 69 }, { label: "Capsicum", amount: 79 }, { label: "Corn", amount: 79 }] },
  { id: "mania-onion-capsicum", name: "Onion Capsicum", category: "pizza-mania", section: "pizza-mania", image: img("mania-onion-capsicum"), prices: [{ amount: 109 }] },
  { id: "mania-capsicum-red-paprika", name: "Capsicum Red Paprika", category: "pizza-mania", section: "pizza-mania", image: img("mania-capsicum-red-paprika"), prices: [{ amount: 109 }] },
  { id: "mania-paneer-punch", name: "Paneer Punch", description: "Paneer, onion.", category: "pizza-mania", section: "pizza-mania", image: img("mania-paneer-punch"), prices: [{ amount: 149 }] },
  { id: "mania-veg-loaded", name: "Veg Loaded", description: "Grilled mushroom, jalapeño, corn, tomato.", category: "pizza-mania", section: "pizza-mania", image: img("mania-veg-loaded"), prices: [{ amount: 149 }] },

  // Wraps & Rolls
  { id: "peri-peri-potato-wrap", name: "Peri Peri Potato Wrap", category: "wraps", section: "wraps", image: img("peri-peri-potato-wrap"), prices: [{ amount: 89 }] },
  { id: "crispy-veg-wrap", name: "Crispy Veg Wrap", category: "wraps", section: "wraps", image: img("crispy-veg-wrap"), prices: [{ amount: 109 }] },
  { id: "spicy-paneer-wrap", name: "Spicy Paneer Wrap", category: "wraps", section: "wraps", image: img("spicy-paneer-wrap"), prices: [{ amount: 119 }] },
  { id: "burger-tikki-wrap", name: "Burger Tikki Wrap", category: "wraps", section: "wraps", image: img("burger-tikki-wrap"), prices: [{ amount: 129 }] },
  { id: "kadhai-paneer-tikka-wrap", name: "Kadhai Paneer Tikka Wrap", category: "wraps", section: "wraps", image: img("paneer-wrap"), prices: [{ amount: 129 }] },

  // Pastas
  { id: "mac-n-cheese-pasta", name: "Mac n Cheese Pasta", category: "pasta", section: "pasta", image: img("mac-n-cheese-pasta"), prices: [{ amount: 109 }], isNew: true },
  { id: "white-cheese-pasta", name: "White Cheese Pasta", category: "pasta", section: "pasta", image: img("white-cheese-pasta"), prices: [{ amount: 135 }] },
  { id: "red-makhani-pasta", name: "Red Makhani Pasta", category: "pasta", section: "pasta", image: img("red-makhani-pasta"), prices: [{ amount: 135 }] },
  { id: "tandoori-paneer-pasta", name: "Tandoori Paneer Pasta", category: "pasta", section: "pasta", image: img("tandoori-paneer-pasta"), prices: [{ amount: 139 }], isNew: true },

  // Garlic Breads & Calzones
  { id: "garlic-bread-sticks", name: "Garlic Bread Sticks", category: "sides", section: "garlic-breads", image: img("garlic-bread-sticks"), prices: [{ amount: 89 }] },
  { id: "stuffed-garlic-bread", name: "Stuffed Garlic Bread", category: "sides", section: "garlic-breads", image: img("stuffed-garlic-bread"), prices: [{ amount: 128 }] },
  { id: "paneer-stuffed-garlic-bread", name: "Paneer Stuffed Garlic Bread", category: "sides", section: "garlic-breads", image: img("stuffed-garlic-bread"), prices: [{ amount: 128 }] },
  { id: "spicy-paneer-calzone", name: "Spicy Paneer Calzone", category: "sides", section: "garlic-breads", image: img("calzone"), prices: [{ amount: 119 }] },
  { id: "cheese-calzone", name: "Cheese Calzone", category: "sides", section: "garlic-breads", image: img("calzone"), prices: [{ amount: 119 }] },
  { id: "chipotle-paneer-calzone", name: "Chipotle Paneer Calzone", category: "sides", section: "garlic-breads", image: img("calzone"), prices: [{ amount: 124 }] },

  // Fries, Fingers & Rolls
  { id: "classic-french-fries", name: "Classic French Fries", category: "sides", section: "fries-fingers", image: img("fries"), prices: [{ label: "S", amount: 62 }, { label: "M", amount: 92 }, { label: "L", amount: 108 }] },
  { id: "veggie-fingers", name: "Veggie Fingers", category: "sides", section: "fries-fingers", image: img("veggie-fingers"), prices: [{ amount: 89 }] },
  { id: "mexican-rolls", name: "Mexican Rolls", category: "sides", section: "fries-fingers", image: img("mexican-rolls"), prices: [{ label: "2 pc", amount: 69 }, { label: "4 pc", amount: 115 }] },

  // Parcels & Dips
  { id: "cheese-paneer-parcel", name: "Cheese Paneer Parcel", category: "sides", section: "parcels-dips", image: img("paneer-cheese-parcel"), prices: [{ amount: 49 }] },
  { id: "paneer-parcel", name: "Paneer Parcel", category: "sides", section: "parcels-dips", image: img("paneer-parcel"), prices: [{ amount: 39 }] },
  { id: "dips", name: "Dips", description: "Cheesy, tandoori, or harissa.", category: "sides", section: "parcels-dips", image: img("dips"), prices: [{ amount: 20 }] },

  // Combos
  { id: "combo-pizza-chocolava", name: "Pizza + Chocolava + 500ml Drink", category: "combos", section: "value-combos", image: img("combo-pizza-chocolava"), prices: [{ amount: 209 }] },
  { id: "combo-pizza-garlic-bread", name: "Pizza + Garlic Bread + 500ml Drink", category: "combos", section: "value-combos", image: img("combo-pizza-garlic-bread"), prices: [{ amount: 229 }] },
  { id: "combo-pizza-parcel-fries", name: "Pizza + Veg Parcel + Small Fries + 500ml Drink", category: "combos", section: "value-combos", image: img("combo-pizza-parcel-fries"), prices: [{ amount: 239 }] },
  { id: "mini-party-combo", name: "Mini Party Combo", description: "Onion + corn + capsicum red paprika pizzas.", category: "combos", section: "party-combos", image: img("combo-mini-party"), prices: [{ amount: 199 }] },
  { id: "party-combo-5", name: "Party Combo of 5 Pizzas", description: "Any tasty treat + onion + corn + capsicum + tomato.", category: "combos", section: "party-combos", image: img("combo-party-5"), prices: [{ amount: 399 }] },

  // Dessert
  { id: "martian-chocolava", name: "Martian Chocolava", description: "Warm chocolate lava cake with a gooey centre.", category: "dessert", section: "dessert", image: img("martian-chocolava"), prices: [{ amount: 79 }] },
];

export const PIZZA_UPGRADES = {
  crusts: [
    { name: "Cheese Burst", price: "S ₹55 · M ₹95" },
    { name: "Buttery Pan", price: "S ₹20 · M ₹40" },
    { name: "Thin Crust", price: "M ₹30" },
  ],
  extras: [
    { name: "Extra cheese", price: "S ₹39 · M ₹79" },
    { name: "Extra toppings", price: "S ₹30 · M ₹50" },
  ],
  toppings: "Onion, capsicum, tomato, black olives, paneer, mushroom, sweet corn, jalapeño, red paprika",
};

// Dishes for the moving strip under the hero: one or two from each category.
export const FEATURED_ITEM_IDS = [
  "magic-mushroom",
  "peri-peri-potato-wrap",
  "white-cheese-pasta",
  "garlic-bread-sticks",
  "king-kong",
  "kadhai-paneer-tikka-wrap",
  "martian-chocolava",
  "paneer-tikka-pizza",
  "red-makhani-pasta",
  "classic-french-fries",
  "kadhai-paneer-pizza",
  "cheese-paneer-parcel",
];

export const formatPrices = (prices: MenuPrice[]) =>
  prices.map((price) => (price.label ? `${price.label} ₹${price.amount}` : `₹${price.amount}`)).join(" · ");
