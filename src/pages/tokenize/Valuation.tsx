
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  TrendingUp, 
  FileText, 
  Camera, 
  MapPin, 
  Calendar,
  DollarSign,
  CheckCircle,
  Upload,
  AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";

const AssetValuationPage = () => {
  const [formData, setFormData] = useState({
    assetType: '',
    title: '',
    description: '',
    location: '',
    purchasePrice: '',
    purchaseDate: '',
    currentCondition: '',
    improvements: '',
    marketComparables: '',
    incomeGenerated: '',
    expenses: ''
  });

  const [step, setStep] = useState(1);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitted'>('idle');

  const assetTypes = [
    { value: 'real-estate-residential', label: 'Residential Real Estate' },
    { value: 'real-estate-commercial', label: 'Commercial Real Estate' },
    { value: 'real-estate-industrial', label: 'Industrial Real Estate' },
    { value: 'art-painting', label: 'Paintings & Artwork' },
    { value: 'art-sculpture', label: 'Sculptures' },
    { value: 'art-collectible', label: 'Collectibles' },
    { value: 'film-rights', label: 'Film Rights' },
    { value: 'film-equipment', label: 'Film Equipment' },
    { value: 'business-equipment', label: 'Business Equipment' },
    { value: 'intellectual-property', label: 'Intellectual Property' },
    { value: 'commodities-precious-metals', label: 'Precious Metals' },
    { value: 'commodities-agricultural', label: 'Agricultural Products' }
  ];

  const valuationMethods = {
    'real-estate-residential': ['Comparative Market Analysis', 'Cost Approach', 'Income Approach'],
    'real-estate-commercial': ['Income Capitalization', 'Sales Comparison', 'Cost Approach'],
    'real-estate-industrial': ['Cost Approach', 'Income Approach', 'Market Approach'],
    'art-painting': ['Comparable Sales', 'Expert Appraisal', 'Auction Records'],
    'art-sculpture': ['Artist Market Analysis', 'Material Value', 'Provenance Research'],
    'art-collectible': ['Market Trends', 'Rarity Assessment', 'Condition Evaluation'],
    'film-rights': ['Revenue Projections', 'Market Comparable', 'Discounted Cash Flow'],
    'film-equipment': ['Depreciation Analysis', 'Market Value', 'Replacement Cost'],
    'business-equipment': ['Book Value', 'Market Value', 'Liquidation Value'],
    'intellectual-property': ['Income Approach', 'Market Approach', 'Cost Approach'],
    'commodities-precious-metals': ['Spot Price Analysis', 'Storage Costs', 'Market Premiums'],
    'commodities-agricultural': ['Futures Pricing', 'Storage Costs', 'Quality Assessment']
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    setSubmissionStatus('submitted');
  };

  const getSelectedMethods = () => {
    return valuationMethods[formData.assetType as keyof typeof valuationMethods] || [];
  };

  if (submissionStatus === 'submitted') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white flex items-center justify-center">
        <Card className="max-w-md bg-gray-800/50 border-green-700">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-4">Valuation Request Submitted</h2>
            <p className="text-gray-300 mb-6">
              Our expert valuation team will review your asset and provide a comprehensive 
              valuation report within 5-7 business days.
            </p>
            <div className="space-y-3">
              <Link to="/tokenize/process">
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                  Learn About Tokenization Process
                </Button>
              </Link>
              <Link to="/marketplace">
                <Button variant="outline" className="w-full border-gray-600">
                  Browse Marketplace
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="h-8 w-8 text-blue-400" />
            <h1 className="text-4xl font-bold">Asset Valuation Request</h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl">
            Get a professional valuation of your asset to determine its tokenization potential. 
            Our expert team uses industry-standard methodologies for accurate assessments.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                  ${step >= stepNum ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-400'}
                `}>
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`w-16 h-1 mx-2 ${step > stepNum ? 'bg-indigo-600' : 'bg-gray-700'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {step === 1 && (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Building2 className="h-5 w-5 text-blue-400" />
                Basic Asset Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="asset-type" className="text-gray-300">Asset Type *</Label>
                <Select value={formData.assetType} onValueChange={(value) => handleInputChange('assetType', value)}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select asset type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {assetTypes.map(type => (
                      <SelectItem key={type.value} value={type.value} className="text-white">
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="title" className="text-gray-300">Asset Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter a descriptive title for your asset"
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-gray-300">Asset Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Provide a detailed description of your asset"
                  className="bg-gray-700 border-gray-600 text-white min-h-32"
                />
              </div>

              <div>
                <Label htmlFor="location" className="text-gray-300">Location *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="City, State/Province, Country"
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>

              <div className="flex justify-end">
                <Button 
                  onClick={() => setStep(2)}
                  disabled={!formData.assetType || !formData.title || !formData.description || !formData.location}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  Next Step
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-400" />
                  Financial Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="purchase-price" className="text-gray-300">Purchase Price (USD)</Label>
                    <Input
                      id="purchase-price"
                      type="number"
                      value={formData.purchasePrice}
                      onChange={(e) => handleInputChange('purchasePrice', e.target.value)}
                      placeholder="0"
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="purchase-date" className="text-gray-300">Purchase Date</Label>
                    <Input
                      id="purchase-date"
                      type="date"
                      value={formData.purchaseDate}
                      onChange={(e) => handleInputChange('purchaseDate', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="income-generated" className="text-gray-300">Annual Income Generated (if applicable)</Label>
                  <Input
                    id="income-generated"
                    type="number"
                    value={formData.incomeGenerated}
                    onChange={(e) => handleInputChange('incomeGenerated', e.target.value)}
                    placeholder="0"
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="expenses" className="text-gray-300">Annual Expenses</Label>
                  <Input
                    id="expenses"
                    type="number"
                    value={formData.expenses}
                    onChange={(e) => handleInputChange('expenses', e.target.value)}
                    placeholder="0"
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="improvements" className="text-gray-300">Recent Improvements/Modifications</Label>
                  <Textarea
                    id="improvements"
                    value={formData.improvements}
                    onChange={(e) => handleInputChange('improvements', e.target.value)}
                    placeholder="Describe any recent improvements, renovations, or modifications"
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
              </CardContent>
            </Card>

            {formData.assetType && (
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-400" />
                    Valuation Methods for {assetTypes.find(t => t.value === formData.assetType)?.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">
                    Our experts will use the following industry-standard valuation methods for your asset type:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {getSelectedMethods().map((method, index) => (
                      <Badge key={index} variant="secondary" className="bg-indigo-900/50 text-indigo-300">
                        {method}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)} className="border-gray-600">
                Previous
              </Button>
              <Button onClick={() => setStep(3)} className="bg-indigo-600 hover:bg-indigo-700">
                Next Step
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Camera className="h-5 w-5 text-purple-400" />
                Documentation & Submission
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-400 mt-0.5" />
                  <div>
                    <h4 className="text-yellow-400 font-semibold">Required Documentation</h4>
                    <p className="text-yellow-200 text-sm mt-1">
                      Please prepare the following documents for upload after submission:
                    </p>
                    <ul className="text-yellow-200 text-sm mt-2 space-y-1">
                      <li>• High-quality photos or images</li>
                      <li>• Legal ownership documents</li>
                      <li>• Recent appraisals (if available)</li>
                      <li>• Financial statements or income records</li>
                      <li>• Insurance documentation</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="market-comparables" className="text-gray-300">Market Comparables Information</Label>
                <Textarea
                  id="market-comparables"
                  value={formData.marketComparables}
                  onChange={(e) => handleInputChange('marketComparables', e.target.value)}
                  placeholder="Provide information about similar assets that have sold recently or are currently on the market"
                  className="bg-gray-700 border-gray-600 text-white min-h-32"
                />
              </div>

              <div>
                <Label htmlFor="current-condition" className="text-gray-300">Current Condition Assessment</Label>
                <Textarea
                  id="current-condition"
                  value={formData.currentCondition}
                  onChange={(e) => handleInputChange('currentCondition', e.target.value)}
                  placeholder="Describe the current condition of the asset"
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>

              <div className="bg-indigo-900/20 border border-indigo-700 rounded-lg p-4">
                <h4 className="text-indigo-400 font-semibold mb-2">What Happens Next?</h4>
                <ol className="text-indigo-200 text-sm space-y-1">
                  <li>1. Our valuation team reviews your submission within 24 hours</li>
                  <li>2. We'll contact you to schedule a detailed assessment</li>
                  <li>3. Expert valuation completed within 5-7 business days</li>
                  <li>4. Receive comprehensive valuation report</li>
                  <li>5. Begin tokenization process if you choose to proceed</li>
                </ol>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)} className="border-gray-600">
                  Previous
                </Button>
                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                  Submit Valuation Request
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AssetValuationPage;
