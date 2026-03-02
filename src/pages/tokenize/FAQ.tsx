
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Shield, 
  DollarSign, 
  Clock, 
  Users,
  FileText,
  TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";

const TokenizationFAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const faqCategories = [
    {
      title: "Getting Started",
      icon: <HelpCircle className="h-5 w-5" />,
      color: "text-blue-400",
      faqs: [
        {
          question: "What is asset tokenization?",
          answer: "Asset tokenization is the process of converting ownership rights in an asset into digital tokens on a blockchain. These tokens represent fractional ownership and can be traded, transferred, or held as investments."
        },
        {
          question: "What types of assets can be tokenized?",
          answer: "Almost any asset with value can be tokenized, including real estate, art, collectibles, intellectual property, business assets, commodities, and even revenue streams. The key requirement is that the asset must have clear ownership and verifiable value."
        },
        {
          question: "How do I get started with tokenizing my asset?",
          answer: "Start by submitting a valuation request through our platform. Our team will assess your asset, provide a valuation, and guide you through the entire tokenization process if you choose to proceed."
        },
        {
          question: "Is tokenization legally binding?",
          answer: "Yes, tokenization creates legally binding ownership rights. We work with specialized legal teams to ensure all tokens are properly structured and compliant with relevant securities laws and regulations."
        }
      ]
    },
    {
      title: "Costs & Fees",
      icon: <DollarSign className="h-5 w-5" />,
      color: "text-green-400",
      faqs: [
        {
          question: "What are the costs involved in tokenization?",
          answer: "Costs typically range from $25,000 to $75,000 depending on asset complexity. This includes legal setup, compliance, smart contract development, platform fees (2.5% of asset value), and marketing support."
        },
        {
          question: "Are there ongoing fees after tokenization?",
          answer: "Yes, there are minimal ongoing fees for platform maintenance, token management, and investor relations. These typically range from 0.5% to 1% annually of the total token value."
        },
        {
          question: "When do I pay the tokenization fees?",
          answer: "Initial setup fees are typically paid upfront, while platform fees are collected when tokens are sold to investors. We offer flexible payment structures for qualified assets."
        },
        {
          question: "What happens if my token sale doesn't reach its target?",
          answer: "We work with you to adjust the offering size or extend the funding period. In cases where minimum thresholds aren't met, funds are returned to investors and you only pay for services actually provided."
        }
      ]
    },
    {
      title: "Legal & Compliance",
      icon: <Shield className="h-5 w-5" />,
      color: "text-purple-400",
      faqs: [
        {
          question: "Is tokenization regulated?",
          answer: "Yes, tokenization is subject to securities regulations in most jurisdictions. We ensure full compliance with relevant laws including KYC/AML requirements, securities registration, and investor protection measures."
        },
        {
          question: "What legal documents are required?",
          answer: "Required documents include proof of ownership, asset valuation reports, compliance documentation, offering memorandum, and investor agreements. Our legal team helps prepare all necessary documentation."
        },
        {
          question: "Can international investors participate?",
          answer: "Yes, but participation depends on the specific regulations in both the asset's jurisdiction and the investor's location. We provide guidance on international compliance requirements."
        },
        {
          question: "What happens to my ownership rights?",
          answer: "You retain operational control while sharing economic benefits with token holders. The specific structure depends on your preferences and the legal framework established for your particular asset."
        }
      ]
    },
    {
      title: "Process & Timeline",
      icon: <Clock className="h-5 w-5" />,
      color: "text-yellow-400",
      faqs: [
        {
          question: "How long does the tokenization process take?",
          answer: "The complete process typically takes 8-12 weeks from initial submission to market launch. This includes asset evaluation (1-2 weeks), legal setup (2-3 weeks), token creation (1-2 weeks), and marketing preparation (2-3 weeks)."
        },
        {
          question: "What is required from me during the process?",
          answer: "You'll need to provide asset documentation, participate in legal structure decisions, review marketing materials, and be available for investor calls during the funding period."
        },
        {
          question: "Can I make changes once the process starts?",
          answer: "Minor changes are possible in early stages, but significant modifications may require additional time and costs. We recommend finalizing key details before beginning the legal and technical development phases."
        },
        {
          question: "What happens after tokens are sold?",
          answer: "Tokens begin trading on secondary markets, investors receive regular updates and distributions, and you maintain operational control while sharing returns according to the established structure."
        }
      ]
    },
    {
      title: "Investors & Trading",
      icon: <Users className="h-5 w-5" />,
      color: "text-red-400",
      faqs: [
        {
          question: "Who can invest in tokenized assets?",
          answer: "Both accredited and non-accredited investors can participate, depending on the offering structure. All investors must complete KYC verification and meet minimum investment requirements."
        },
        {
          question: "Can tokens be traded after purchase?",
          answer: "Yes, tokens can be traded on secondary markets, providing liquidity to investors. Trading availability depends on the specific token structure and regulatory requirements."
        },
        {
          question: "How do investors receive returns?",
          answer: "Returns are distributed according to token holdings through smart contracts. This can include rental income, appreciation, dividends, or other asset-generated revenues, distributed quarterly or as specified."
        },
        {
          question: "What rights do token holders have?",
          answer: "Token holders typically receive economic rights (returns, appreciation) and may have limited governance rights depending on the structure. Specific rights are detailed in the token offering documents."
        }
      ]
    },
    {
      title: "Technology & Security",
      icon: <FileText className="h-5 w-5" />,
      color: "text-indigo-400",
      faqs: [
        {
          question: "Which blockchain networks do you use?",
          answer: "We primarily use Ethereum and Polygon for their robust smart contract capabilities and widespread adoption. The choice depends on your specific requirements for security, cost, and functionality."
        },
        {
          question: "How secure are tokenized assets?",
          answer: "Very secure. We use audited smart contracts, multi-signature wallets, and institutional-grade security measures. All contracts undergo third-party security audits before deployment."
        },
        {
          question: "What if I lose access to my tokens?",
          answer: "We provide multiple recovery options including backup access methods and customer support. However, the security of your private keys remains ultimately your responsibility."
        },
        {
          question: "Can tokens be counterfeited or duplicated?",
          answer: "No, blockchain technology prevents counterfeiting through cryptographic security and distributed verification. Each token is unique and cannot be duplicated or falsified."
        }
      ]
    }
  ];

  const toggleExpanded = (index: number) => {
    setExpandedItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq => 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="h-8 w-8 text-blue-400" />
            <h1 className="text-4xl font-bold">Tokenization FAQ</h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Get answers to the most common questions about asset tokenization, 
            the process, costs, and everything you need to know to get started.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Search */}
        <Card className="bg-gray-800/50 border-gray-700 mb-8">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search frequently asked questions..."
                className="pl-10 bg-gray-700 border-gray-600 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* FAQ Categories */}
        <div className="space-y-6">
          {filteredFAQs.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className={`text-white flex items-center gap-2 ${category.color}`}>
                  {category.icon}
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.faqs.map((faq, faqIndex) => {
                  const globalIndex = categoryIndex * 1000 + faqIndex;
                  const isExpanded = expandedItems.includes(globalIndex);
                  
                  return (
                    <div key={faqIndex} className="border border-gray-700 rounded-lg">
                      <button
                        onClick={() => toggleExpanded(globalIndex)}
                        className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-700/30 transition-colors"
                      >
                        <span className="text-white font-medium">{faq.question}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                      {isExpanded && (
                        <div className="px-4 pb-4 text-gray-300 border-t border-gray-700 pt-4">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredFAQs.length === 0 && searchTerm && (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-8 text-center">
              <HelpCircle className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">No results found</h3>
              <p className="text-gray-400">
                Try adjusting your search terms or browse the categories above.
              </p>
            </CardContent>
          </Card>
        )}

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border-indigo-700 mt-12">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Still Have Questions?</h3>
            <p className="text-gray-300 mb-6">
              Our expert team is here to help. Schedule a consultation to discuss 
              your specific tokenization needs and get personalized answers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tokenize/submit">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  Start Your Project
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-gray-600">
                Schedule Consultation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TokenizationFAQPage;
