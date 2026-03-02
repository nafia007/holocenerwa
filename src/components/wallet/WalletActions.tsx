
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Boxes, ChevronRight, Wallet, User } from 'lucide-react';

const WalletActions = () => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button 
          className="bg-blue-600 hover:bg-blue-700 h-auto py-4 flex items-center justify-between"
          asChild
        >
          <Link to="/marketplace">
            <span className="flex items-center gap-2">
              <Boxes className="h-5 w-5" />
              <span>Browse Marketplace</span>
            </span>
            <ChevronRight className="h-5 w-5" />
          </Link>
        </Button>
        
        <Button 
          variant="outline" 
          className="border-gray-700 text-white hover:bg-gray-800 h-auto py-4 flex items-center justify-between"
          asChild
        >
          <Link to="/tokenize/process">
            <span className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              <span>Tokenize Assets</span>
            </span>
            <ChevronRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>

      <Button 
        variant="outline" 
        className="border-blue-600 text-blue-400 hover:bg-blue-900/20 w-full h-auto py-4 flex items-center justify-between mt-4"
        asChild
      >
        <Link to="/profile">
          <span className="flex items-center gap-2">
            <User className="h-5 w-5" />
            <span>View Full Profile</span>
          </span>
          <ChevronRight className="h-5 w-5" />
        </Link>
      </Button>
    </>
  );
};

export default WalletActions;
