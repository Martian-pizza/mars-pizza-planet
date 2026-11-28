export type MenuCategory = "pizza" | "sides" | "dessert";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  image: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "magic-mushroom",
    name: "Magic Mushroom",
    description: "A colorful, cheesy pizza loaded with mushrooms, olives, corn, and more.",
    category: "pizza",
    image: "/images/magic-mushroom.webp",
  },
  {
    id: "paneer-tikka",
    name: "Paneer Tikka Pizza",
    description: "Tikka-spiced paneer, peppers, and melted cheese on a golden crust.",
    category: "pizza",
    image: "/images/paneer-tikka.webp",
  },
  {
    id: "garlic-bread-sticks",
    name: "Garlic Bread Sticks",
    description: "Warm, golden bread sticks with herbs and a savory garlic finish.",
    category: "sides",
    image: "/images/garlic-bread-sticks.webp",
  },
  {
    id: "fries",
    name: "Fries",
    description: "A classic golden side for the ride.",
    category: "sides",
    image: "/images/fries.webp",
  },
  {
    id: "paneer-parcel",
    name: "Paneer Parcel",
    description: "A flaky, golden parcel filled with paneer and herbs.",
    category: "sides",
    image: "/images/paneer-parcel.webp",
  },
  {
    id: "paneer-cheese-parcel",
    name: "Paneer Cheese Parcel",
    description: "A golden parcel with paneer and a rich cheese filling.",
    category: "sides",
    image: "/images/paneer-cheese-parcel.webp",
  },
  {
    id: "paneer-wrap",
    name: "Paneer Wrap",
    description: "A soft wrap filled with spiced paneer and vegetables.",
    category: "sides",
    image: "/images/paneer-wrap.webp",
  },
  {
    id: "molten-lava-cake",
    name: "Molten Lava Cake",
    description: "A soft chocolate cake with a warm, gooey center.",
    category: "dessert",
    image: "/images/choco-lava-cake.webp",
  },
];

export const MENU_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "pizza", label: "Pizza" },
  { id: "sides", label: "Sides" },
  { id: "dessert", label: "Dessert" },
] as const;