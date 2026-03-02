
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface WishlistButtonProps {
  assetId: string;
  assetTitle: string;
  isInWishlist?: boolean;
  onToggle?: (assetId: string, isAdded: boolean) => void;
}

const WishlistButton = ({ 
  assetId, 
  assetTitle, 
  isInWishlist = false, 
  onToggle 
}: WishlistButtonProps) => {
  const [isWishlisted, setIsWishlisted] = useState(isInWishlist);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async () => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const newWishlistState = !isWishlisted;
      setIsWishlisted(newWishlistState);
      
      if (onToggle) {
        onToggle(assetId, newWishlistState);
      }
      
      toast({
        title: newWishlistState ? "Added to Wishlist" : "Removed from Wishlist",
        description: newWishlistState 
          ? `${assetTitle} has been added to your wishlist.`
          : `${assetTitle} has been removed from your wishlist.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update wishlist. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleToggle}
      disabled={isLoading}
      className={`h-8 w-8 p-0 ${
        isWishlisted 
          ? 'text-red-500 hover:text-red-600' 
          : 'text-gray-400 hover:text-red-500'
      }`}
    >
      <Heart 
        className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} 
      />
    </Button>
  );
};

export default WishlistButton;
