
import { useState } from "react";
import PizzaCard from "@/components/PizzaCard";
import Navbar from "@/components/Navbar";
import CategorySelector from "@/components/CategorySelector";
import { Search } from "lucide-react";

const ALL_PIZZAS = {
  classic: [
    {
      name: "Red Planet Margherita",
      description: "Classic Earth tomatoes with Martian basil and lunar mozzarella",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop",
      rating: 4.9,
    },
    {
      name: "Cosmic Pepperoni",
      description: "Spicy pepperoni with asteroid-aged cheese blend",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000&auto=format&fit=crop",
      rating: 4.8,
    },
  ],
  specialty: [
    {
      name: "Alien Veggie Supreme",
      description: "Assorted space vegetables with mystery Martian spices",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=1000&auto=format&fit=crop",
      rating: 4.6,
    },
    {
      name: "Galaxy BBQ Chicken",
      description: "Free-range space chicken with nebula BBQ sauce",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop",
      rating: 4.5,
    },
  ],
  combos: [
    {
      name: "Astro Combo",
      description: "Meteor cheese, lunar spinach, and solar pepperoni",
      price: 21.99,
      image: "https://images.unsplash.com/photo-1593246049226-ded77bf90326?q=80&w=1000&auto=format&fit=crop",
      rating: 4.7,
    },
  ],
  sliders: [
    {
      name: "Mini Nova Sliders",
      description: "Set of 3 mini pizzas with different cosmic toppings",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
      rating: 4.6,
    },
  ],
  "cheese overloaded": [
    {
      name: "Galaxy Cheese Explosion",
      description: "Five types of cheese from across the cosmos",
      price: 20.99,
      image: "https://images.unsplash.com/photo-1552539618-7eec9b4d1796?q=80&w=1000&auto=format&fit=crop",
      rating: 4.9,
    },
  ],
};

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "classic", label: "Classic" },
  { id: "specialty", label: "Specialty" },
  { id: "combos", label: "Combos" },
  { id: "sliders", label: "Sliders" },
  { id: "cheese overloaded", label: "Cheese Overloaded" },
];

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const getFilteredPizzas = () => {
    if (selectedCategory === "all") {
      return Object.values(ALL_PIZZAS).flat();
    }
    return ALL_PIZZAS[selectedCategory as keyof typeof ALL_PIZZAS] || [];
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 pb-12 pt-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 float">
              MARTIAN PIZZA
            </h1>
            <p className="text-gray-400 text-lg">
              Out of this world flavors, delivered to your dome
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-8 max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full bg-white/10 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Search"
            />
          </div>

          {/* Category Selector */}
          <div className="mb-8">
            <CategorySelector 
              categories={CATEGORIES} 
              selected={selectedCategory} 
              onSelect={setSelectedCategory} 
            />
          </div>

          {/* Pizza Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {getFilteredPizzas().map((pizza) => (
              <PizzaCard key={pizza.name} {...pizza} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
