
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Plus } from "lucide-react";

interface PizzaCardProps {
  name: string;
  description: string;
  price: number;
  image: string;
}

const PizzaCard = ({ name, description, price, image }: PizzaCardProps) => {
  const { toast } = useToast();

  const handleAddToCart = () => {
    toast({
      title: "Added to cart",
      description: `${name} has been added to your cart`,
    });
  };

  return (
    <div className="glass rounded-lg overflow-hidden transition-all duration-300 hover:scale-105">
      <div className="aspect-[4/3] relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="object-cover w-full h-full transition-transform duration-300 hover:scale-110"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
        <p className="text-gray-300 text-sm mb-4">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-white font-semibold">${price.toFixed(2)}</span>
          <Button
            onClick={handleAddToCart}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
