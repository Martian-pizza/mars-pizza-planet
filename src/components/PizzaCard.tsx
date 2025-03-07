
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus, Heart } from "lucide-react";
import { useState } from "react";

interface PizzaCardProps {
  name: string;
  description: string;
  price: number;
  image: string;
  rating?: number;
}

const PizzaCard = ({ name, description, price, image, rating }: PizzaCardProps) => {
  const { toast } = useToast();
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = () => {
    toast({
      title: "Added to cart",
      description: `${name} has been added to your cart`,
    });
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast({
      title: isFavorite ? "Removed from favorites" : "Added to favorites",
      description: `${name} has been ${isFavorite ? "removed from" : "added to"} your favorites`,
    });
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="object-cover w-full h-full"
        />
        <button 
          onClick={toggleFavorite}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white transition-colors"
        >
          <Heart 
            className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"}`} 
          />
        </button>
      </div>
      <div className="p-3">
        <h3 className="text-base font-bold text-gray-800 truncate">{name}</h3>
        <p className="text-xs text-gray-500 line-clamp-2 h-8 mb-1">{description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-yellow-400">★</span>
            <span className="text-sm text-gray-700 ml-1">{rating?.toFixed(1) || "N/A"}</span>
          </div>
          <span className="text-sm font-semibold text-gray-900">${price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
