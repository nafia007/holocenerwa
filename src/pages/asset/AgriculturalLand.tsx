
import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronDown, Globe, Calendar, Users, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const AgriculturalLandPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=90')] 
                    bg-cover bg-center py-16">
        <div className="container mx-auto px-4">
          <Link to="/marketplace/commodities" className="inline-flex items-center text-white bg-gray-800 bg-opacity-50 rounded-full px-4 py-2 mb-6 hover:bg-opacity-70 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Commodities
          </Link>
          <div className="bg-black bg-opacity-50 p-6 rounded-lg max-w-3xl">
            <h1 className="text-4xl font-bold mb-2">Agricultural Land Investment</h1>
            <p className="text-xl text-gray-200 mb-4">
              2,500 acres of productive farmland with tokenized ownership
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-6">
              <div className="bg-amber-900 bg-opacity-60 px-4 py-2 rounded-full text-amber-100">
                Commodities
              </div>
              <div className="bg-green-900 bg-opacity-60 px-4 py-2 rounded-full text-green-100">
                Agriculture
              </div>
              <div className="bg-blue-900 bg-opacity-60 px-4 py-2 rounded-full text-blue-100">
                Land Ownership
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="col-span-2">
            <div className="bg-gray-800 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">Investment Overview</h2>
              <p className="text-gray-300 mb-6">
                This tokenized agricultural land offering represents 2,500 acres of high-quality, productive farmland located in the Midwest United States. The property has been consistently producing crops for over 30 years and generates steady annual returns through crop sales and land appreciation.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <Globe className="h-8 w-8 text-amber-500 mb-2" />
                  <h3 className="text-lg font-semibold mb-1">Location</h3>
                  <p className="text-gray-300">Midwest United States, spanning across Illinois and Iowa</p>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <Calendar className="h-8 w-8 text-amber-500 mb-2" />
                  <h3 className="text-lg font-semibold mb-1">Established</h3>
                  <p className="text-gray-300">Property under cultivation since 1988, tokenized in 2023</p>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <Users className="h-8 w-8 text-amber-500 mb-2" />
                  <h3 className="text-lg font-semibold mb-1">Management</h3>
                  <p className="text-gray-300">Professional farm management by AgriCore Partners</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <Collapsible className="w-full border border-gray-700 rounded-md overflow-hidden">
                  <CollapsibleTrigger className="flex justify-between items-center w-full p-4 bg-gray-700 hover:bg-gray-600 transition-colors">
                    <span className="font-medium">Land Details</span>
                    <ChevronDown className="h-5 w-5 transition-transform duration-200 ui-open:rotate-180" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 bg-gray-750">
                    <p className="text-gray-300 mb-4">
                      The agricultural land consists of 2,500 acres of prime farmland with rich soil composition ideal for crop rotation. The property includes:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4">
                      <li>2,100 acres of arable cropland (corn, soybeans, wheat)</li>
                      <li>250 acres dedicated to sustainable farming practices</li>
                      <li>150 acres of support infrastructure (storage, processing)</li>
                      <li>Modern irrigation systems across 85% of the property</li>
                      <li>Energy-efficient equipment and machinery</li>
                    </ul>
                    <p className="text-gray-300">
                      The land consistently ranks in the top quartile for productivity in the region and has benefited from continuous soil management practices.
                    </p>
                  </CollapsibleContent>
                </Collapsible>
                
                <Collapsible className="w-full border border-gray-700 rounded-md overflow-hidden">
                  <CollapsibleTrigger className="flex justify-between items-center w-full p-4 bg-gray-700 hover:bg-gray-600 transition-colors">
                    <span className="font-medium">Financial Performance</span>
                    <ChevronDown className="h-5 w-5 transition-transform duration-200 ui-open:rotate-180" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 bg-gray-750">
                    <p className="text-gray-300 mb-4">
                      This agricultural land has demonstrated consistent financial performance over the past decade:
                    </p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full bg-gray-800 border border-gray-700 rounded-lg mb-4">
                        <thead>
                          <tr>
                            <th className="px-4 py-2 border-b border-gray-700 text-left">Year</th>
                            <th className="px-4 py-2 border-b border-gray-700 text-left">Yield</th>
                            <th className="px-4 py-2 border-b border-gray-700 text-left">Revenue</th>
                            <th className="px-4 py-2 border-b border-gray-700 text-left">Return</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="px-4 py-2 border-b border-gray-700">2022</td>
                            <td className="px-4 py-2 border-b border-gray-700">Above Average</td>
                            <td className="px-4 py-2 border-b border-gray-700">$2.1M</td>
                            <td className="px-4 py-2 border-b border-gray-700 text-green-400">7.2%</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-2 border-b border-gray-700">2021</td>
                            <td className="px-4 py-2 border-b border-gray-700">Average</td>
                            <td className="px-4 py-2 border-b border-gray-700">$1.9M</td>
                            <td className="px-4 py-2 border-b border-gray-700 text-green-400">6.5%</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-2 border-b border-gray-700">2020</td>
                            <td className="px-4 py-2 border-b border-gray-700">Below Average</td>
                            <td className="px-4 py-2 border-b border-gray-700">$1.5M</td>
                            <td className="px-4 py-2 border-b border-gray-700 text-green-400">5.1%</td>
                          </tr>
                          <tr>
                            <td className="px-4 py-2">2019</td>
                            <td className="px-4 py-2">Above Average</td>
                            <td className="px-4 py-2">$2.0M</td>
                            <td className="px-4 py-2 text-green-400">6.8%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-gray-300">
                      In addition to operational returns, the land has appreciated at an average of 3.2% annually over the past 10 years, providing a combined return that has consistently outperformed many traditional investment vehicles.
                    </p>
                  </CollapsibleContent>
                </Collapsible>
                
                <Collapsible className="w-full border border-gray-700 rounded-md overflow-hidden">
                  <CollapsibleTrigger className="flex justify-between items-center w-full p-4 bg-gray-700 hover:bg-gray-600 transition-colors">
                    <span className="font-medium">Sustainability & ESG</span>
                    <ChevronDown className="h-5 w-5 transition-transform duration-200 ui-open:rotate-180" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 bg-gray-750">
                    <p className="text-gray-300 mb-4">
                      This agricultural investment incorporates strong Environmental, Social, and Governance (ESG) principles:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      <li>Carbon sequestration practices implemented across 30% of the land</li>
                      <li>Water conservation techniques reducing usage by 25% over industry average</li>
                      <li>Soil health program ensuring long-term sustainability</li>
                      <li>Local employment supporting regional economic development</li>
                      <li>Community engagement through educational programs</li>
                      <li>Transparent governance structure with quarterly reporting</li>
                    </ul>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">Token Structure & Benefits</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Token Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Token Name</span>
                      <span>AgriLandMW</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total Supply</span>
                      <span>25,000 Tokens</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Token Price</span>
                      <span>$600 USD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Minimum Purchase</span>
                      <span>5 Tokens ($3,000)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Lock-up Period</span>
                      <span>6 Months</span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Investor Benefits</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Quarterly dividend distributions from crop sales</li>
                    <li>Participation in land value appreciation</li>
                    <li>Portfolio diversification into agricultural sector</li>
                    <li>Inflation hedge through physical land ownership</li>
                    <li>Secondary market liquidity after lock-up period</li>
                    <li>Regular updates from farm management team</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-span-1">
            <div className="bg-gray-800 p-6 rounded-lg sticky top-20">
              <div className="flex justify-between items-center pb-4 border-b border-gray-700 mb-4">
                <span className="text-gray-300">Current Market Value</span>
                <span className="text-2xl font-bold">$15,000,000</span>
              </div>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Price per Token</span>
                  <span className="font-medium">$600</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Available Tokens</span>
                  <span className="font-medium">8,320 / 25,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Investment Type</span>
                  <span className="font-medium">Commodity / Land</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Expected Annual Return</span>
                  <span className="font-medium text-green-400">6-8%</span>
                </div>
              </div>
              
              <Button className="w-full mb-3">Invest Now</Button>
              <Button variant="outline" className="w-full mb-6">
                Request Investment Package
              </Button>
              
              <div className="flex items-start gap-2 bg-blue-900 bg-opacity-30 p-4 rounded-md">
                <Info className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-blue-200">
                  Agricultural investments are subject to natural risks such as weather events and market fluctuations. Please review the full risk disclosure in the investment package.
                </p>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="font-medium mb-3">Related Investments</h4>
                <div className="space-y-2">
                  <Link to="/marketplace/commodities" className="block text-blue-400 hover:text-blue-300">Commodities Market</Link>
                  <Link to="/marketplace/real-estate" className="block text-blue-400 hover:text-blue-300">Real Estate Opportunities</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgriculturalLandPage;
