
import { useState, useEffect } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/components/ui/use-toast";
import { removeBackground, loadImage } from "@/utils/imageUtils";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [processedLogoUrl, setProcessedLogoUrl] = useState<string>("");
  const { toast } = useToast();
  
  useEffect(() => {
    const processLogo = async () => {
      try {
        // Fetch the original logo
        const response = await fetch("/lovable-uploads/88eba539-4e14-4436-94c0-7c1d6a9936df.png");
        const blob = await response.blob();
        
        // Load the image
        const img = await loadImage(blob);
        
        // Remove the background
        const processedBlob = await removeBackground(img);
        
        // Create URL for the processed image
        const processedUrl = URL.createObjectURL(processedBlob);
        setProcessedLogoUrl(processedUrl);
      } catch (error) {
        console.error("Error processing logo:", error);
        // Fallback to original logo if processing fails
        setProcessedLogoUrl("/lovable-uploads/88eba539-4e14-4436-94c0-7c1d6a9936df.png");
      }
    };

    processLogo();
    
    // Cleanup function to revoke object URL
    return () => {
      if (processedLogoUrl) {
        URL.revokeObjectURL(processedLogoUrl);
      }
    };
  }, []);
  
  const handleCartClick = () => {
    toast({
      title: "Cart",
      description: "Cart functionality coming soon!",
    });
  };

  return (
    <nav className="glass sticky top-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img 
            src={processedLogoUrl || "/lovable-uploads/88eba539-4e14-4436-94c0-7c1d6a9936df.png"} 
            alt="Martian Pizza Logo" 
            className="h-12 w-12 mr-2"
          />
          <span className="text-white font-bold text-xl hidden sm:inline-block">
            Martian Pizza
          </span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="/" className="text-white hover:text-primary transition-colors">
            Home
          </a>
          <a href="#menu" className="text-white hover:text-primary transition-colors">
            Menu
          </a>
          <a href="#about" className="text-white hover:text-primary transition-colors">
            About
          </a>
          <Button 
            variant="outline" 
            className="border-white text-white hover:bg-white/10"
            onClick={handleCartClick}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Cart
          </Button>
        </div>
        
        {/* Mobile Navigation Toggle */}
        <div className="md:hidden flex items-center">
          <Button 
            variant="outline" 
            size="icon" 
            className="mr-2 border-white text-white hover:bg-white/10"
            onClick={handleCartClick}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            className="border-white text-white hover:bg-white/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 p-4 border-t border-white/10 animate-fade-in">
          <div className="flex flex-col space-y-4">
            <a 
              href="/" 
              className="text-white hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#menu" 
              className="text-white hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Menu
            </a>
            <a 
              href="#about" 
              className="text-white hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
