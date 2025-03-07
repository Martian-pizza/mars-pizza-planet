
import PizzaCard from "@/components/PizzaCard";
import Navbar from "@/components/Navbar";

const PIZZA_CATEGORIES = {
  classic: [
    {
      name: "Red Planet Margherita",
      description: "Classic Earth tomatoes with Martian basil and lunar mozzarella",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Cosmic Pepperoni",
      description: "Spicy pepperoni with asteroid-aged cheese blend",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000&auto=format&fit=crop",
    },
  ],
  specialty: [
    {
      name: "Alien Veggie Supreme",
      description: "Assorted space vegetables with mystery Martian spices",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=1000&auto=format&fit=crop",
    },
    {
      name: "Galaxy BBQ Chicken",
      description: "Free-range space chicken with nebula BBQ sauce",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop",
    },
  ],
};

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 float">
              MARTIAN PIZZA
            </h1>
            <p className="text-gray-400 text-lg">
              Out of this world flavors, delivered to your dome
            </p>
          </div>

          <div className="space-y-16">
            {/* Classic Pizzas */}
            <section id="menu">
              <div className="flex items-center mb-8">
                <div className="h-px flex-1 bg-white/10"></div>
                <h2 className="text-2xl font-semibold text-white px-4">
                  Classic Favorites
                </h2>
                <div className="h-px flex-1 bg-white/10"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {PIZZA_CATEGORIES.classic.map((pizza) => (
                  <PizzaCard key={pizza.name} {...pizza} />
                ))}
              </div>
            </section>

            {/* Specialty Pizzas */}
            <section>
              <div className="flex items-center mb-8">
                <div className="h-px flex-1 bg-white/10"></div>
                <h2 className="text-2xl font-semibold text-white px-4">
                  Martian Specialties
                </h2>
                <div className="h-px flex-1 bg-white/10"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {PIZZA_CATEGORIES.specialty.map((pizza) => (
                  <PizzaCard key={pizza.name} {...pizza} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
