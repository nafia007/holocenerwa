import React from 'react';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Shield } from "lucide-react";

const MintTokenSection = () => {
  return (
    <div className="bg-card border rounded-lg p-6">
      <div className="text-center">
        <Shield className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-2xl font-bold mb-3">Smart Contract Demo Disabled</h3>
        <Alert className="max-w-md mx-auto">
          <AlertDescription>
            Demo token minting has been disabled in production. 
            Real tokenization happens after admin approval through secure client channels.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
};

export default MintTokenSection;
