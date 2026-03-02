
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Calendar, 
  MapPin, 
  Shield,
  BarChart3,
  FileText,
  Star
} from 'lucide-react';
import InvestmentCalculator from './InvestmentCalculator';
import WishlistButton from './WishlistButton';

interface AssetDetailsModalProps {
  asset: {
    id: string;
    title: string;
    description: string;
    image: string;
    tags: string[];
    price: string;
    progress: number;
    roi: string;
    risk: 'Low' | 'Medium' | 'High';
    minInvestment: string;
    expectedReturn: string;
    location?: string;
    totalInvestors?: number;
    fundingDeadline?: string;
    documents?: string[];
    highlights?: string[];
    risks?: string[];
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

const AssetDetailsModal = ({ asset, isOpen, onClose }: AssetDetailsModalProps) => {
  if (!asset) return null;

  const assetData = {
    location: asset?.location || "Not specified",
    totalInvestors: asset?.totalInvestors || 0,
    fundingDeadline: asset?.fundingDeadline || "Not specified",
    documents: asset?.documents || [],
    highlights: asset?.highlights || [],
    risks: asset?.risks || ["Investment risk information not available"],
    totalValuation: asset?.price || "Not specified",
    minInvestment: asset?.minInvestment || "Not specified",
    expectedReturns: asset?.expectedReturn || "Not specified",
    assetClass: asset?.tags?.[0] || "Not specified",
    complianceStatus: "Compliant with regulations",
    auditStatus: "Verified by third-party auditors"
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 text-white border-gray-800">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <DialogTitle className="text-2xl font-bold">{asset.title}</DialogTitle>
            <WishlistButton assetId={asset.id} assetTitle={asset.title} />
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Hero Image and Basic Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <img 
                src={asset.image || "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=250&fit=crop"} 
                alt={asset.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {asset.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <p className="text-gray-300">{asset.description}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-green-400" />
                  <span>Price: {asset.price}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-400" />
                  <span>ROI: {asset.roi}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-purple-400" />
                  <span>{assetData.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-yellow-400" />
                  <span>{assetData.totalInvestors} investors</span>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Funding Progress</span>
                  <span className="text-blue-400">{asset.progress}%</span>
                </div>
                <Progress value={asset.progress} className="h-3" />
              </div>
            </div>
          </div>

          {/* Detailed Information Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-800">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="financials">Financials</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="calculator">Calculator</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      Highlights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {assetData.highlights.length > 0 ? (
                        assetData.highlights.map((highlight, index) => (
                          <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                            <span className="text-green-400 text-xs">✓</span>
                            {highlight}
                          </li>
                        ))
                      ) : (
                        <li className="text-sm text-gray-400">No highlights available</li>
                      )}
                    </ul>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-400" />
                      Risk Factors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {assetData.risks.map((risk, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                          <span className="text-red-400 text-xs">!</span>
                          {risk}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="financials">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-400">{asset.price}</div>
                    <div className="text-sm text-gray-400">Total Valuation</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-400">{asset.roi}</div>
                    <div className="text-sm text-gray-400">Expected ROI</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-400">{asset.minInvestment}</div>
                    <div className="text-sm text-gray-400">Min Investment</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="documents">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {assetData.documents.length > 0 ? (
                  assetData.documents.map((doc, index) => (
                    <Card key={index} className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-blue-400" />
                          <span>{doc}</span>
                        </div>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-2 text-sm text-gray-400">No documents available</div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="calculator">
              <InvestmentCalculator
                assetPrice={asset.price}
                expectedROI={parseFloat(asset.roi.replace('%', ''))}
                minInvestment={asset.minInvestment}
              />
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t border-gray-700">
            <Button className="flex-1">
              Invest Now
            </Button>
            <Button variant="outline">
              Request More Info
            </Button>
            <Button variant="outline">
              Schedule Call
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AssetDetailsModal;
