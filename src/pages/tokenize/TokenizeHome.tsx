
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthProvider';
import TokenizeHero from '@/components/tokenize/TokenizeHero';
import TokenizeFeatures from '@/components/tokenize/TokenizeFeatures';
import TokenizeStats from '@/components/tokenize/TokenizeStats';
import TokenizationProcess from '@/components/tokenize/TokenizationProcess';
import TokenizationBenefits from '@/components/tokenize/TokenizationBenefits';
import TokenizationFAQ from '@/components/tokenize/TokenizationFAQ';
import TokenizeCTA from '@/components/tokenize/TokenizeCTA';
import MintTokenSection from '@/components/tokenize/MintTokenSection';
import TokenizationStandards from '@/components/tokenize/TokenizationStandards';
import { List, Plus } from 'lucide-react';

const TokenizeHome = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
      <TokenizeHero />
      
      {/* Action buttons for authenticated users */}
      {user && (
        <div className="container mx-auto px-4 py-8">
          <div className="flex gap-4 justify-center">
            <Button 
              onClick={() => navigate('/tokenize/submit')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3"
              size="lg"
            >
              <Plus className="mr-2 h-5 w-5" />
              Submit New Asset
            </Button>
            <Button 
              onClick={() => navigate('/tokenize/my-requests')}
              variant="outline"
              className="border-gray-700 text-white hover:bg-gray-800 px-6 py-3"
              size="lg"
            >
              <List className="mr-2 h-5 w-5" />
              My Requests
            </Button>
          </div>
        </div>
      )}
      
      <TokenizeStats />
      
      {/* Smart Contract Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Production Ready Platform
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Our tokenization platform is now live and ready for real-world asset tokenization through our secure approval process.
          </p>
        </div>
        <MintTokenSection />
      </div>
      
      <TokenizeFeatures />
      
      {/* Token Standards Section */}
      <div className="container mx-auto px-4 py-16">
        <TokenizationStandards />
      </div>
      
      <TokenizationProcess />
      <TokenizationBenefits />
      <TokenizationFAQ />
      <TokenizeCTA />
    </div>
  );
};

export default TokenizeHome;
