import friesAsset from "@/assets/fries.png.asset.json";
import garlicBreadAsset from "@/assets/garlic-bread-sticks.png.asset.json";
import magicMushroomAsset from "@/assets/magic-mushroom.png.asset.json";
import moltenLavaCakeAsset from "@/assets/molten-lava-cake.jpg.asset.json";
import paneerCheeseParcelAsset from "@/assets/paneer-cheese-parcel.jpeg.asset.json";
import paneerParcelAsset from "@/assets/paneer-parcel.jpeg.asset.json";
import paneerTikkaAsset from "@/assets/paneer-tikka-pizza.jpeg.asset.json";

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
    image: magicMushroomAsset.url,
  },
  {
    id: "paneer-tikka",
    name: "Paneer Tikka Pizza",
    description: "Tikka-spiced paneer, peppers, and melted cheese on a golden crust.",
    category: "pizza",
    image: paneerTikkaAsset.url,
  },
  {
    id: "garlic-bread-sticks",
    name: "Garlic Bread Sticks",
    description: "Warm, golden bread sticks with herbs and a savory garlic finish.",
    category: "sides",
    image: garlicBreadAsset.url,
  },
  {
    id: "fries",
    name: "Fries",
    description: "A classic golden side for the ride.",
    category: "sides",
    image: friesAsset.url,
  },
  {
    id: "paneer-parcel",
    name: "Paneer Parcel",
    description: "A flaky, golden parcel filled with paneer and herbs.",
    category: "sides",
    image: paneerParcelAsset.url,
  },
  {
    id: "paneer-cheese-parcel",
    name: "Paneer Cheese Parcel",
    description: "A golden parcel with paneer and a rich cheese filling.",
    category: "sides",
    image: paneerCheeseParcelAsset.url,
  },
  {
    id: "molten-lava-cake",
    name: "Molten Lava Cake",
    description: "A soft chocolate cake with a warm, gooey center.",
    category: "dessert",
    image: moltenLavaCakeAsset.url,
  },
];

export const MENU_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "pizza", label: "Pizza" },
  { id: "sides", label: "Sides" },
  { id: "dessert", label: "Dessert" },
] as const;