
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Circle, Clock, FileText, Shield, Coins, TrendingUp } from "lucide-react";

const TokenizationProcess = () => {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    {
      id: 1,
      title: "Asset Evaluation",
      duration: "1-2 weeks",
      description: "Comprehensive asset assessment and valuation",
      details: [
        "Independent third-party appraisal",
        "Market analysis and comparable sales",
        "Risk assessment and due diligence",
        "Legal title verification",
        "Insurance and custody evaluation"
      ],
      icon: <FileText className="h-6 w-6" />,
      status: "completed"
    },
    {
      id: 2,
      title: "Legal Structure",
      duration: "2-3 weeks", 
      description: "Legal framework and compliance setup",
      details: [
        "Special Purpose Vehicle (SPV) creation",
        "Securities compliance documentation",
        "Private placement memorandum (PPM)",
        "Subscription agreements",
        "Regulatory filing preparation"
      ],
      icon: <Shield className="h-6 w-6" />,
      status: "in-progress"
    },
    {
      id: 3,
      title: "Technical Implementation",
      duration: "1-2 weeks",
      description: "Smart contract development and deployment",
      details: [
        "ERC-3643 compliant token creation",
        "Smart contract audit and testing",
        "Identity and compliance integration",
        "Transfer restrictions implementation",
        "Governance mechanism setup"
      ],
      icon: <Coins className="h-6 w-6" />,
      status: "pending"
    },
    {
      id: 4,
      title: "Market Launch",
      duration: "1 week",
      description: "Token offering and market introduction",
      details: [
        "Investor onboarding and KYC",
        "Token distribution and allocation",
        "Secondary market listing",
        "Liquidity provision setup",
        "Ongoing investor relations"
      ],
      icon: <TrendingUp className="h-6 w-6" />,
      status: "pending"
    }
  ];

  const getStatusIcon = (status: string, index: number) => {
    if (status === "completed") return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (status === "in-progress") return <Clock className="h-5 w-5 text-blue-500 animate-pulse" />;
    return <Circle className="h-5 w-5 text-gray-400" />;
  };

  const getProgress = () => {
    const completed = steps.filter(s => s.status === "completed").length;
    const inProgress = steps.filter(s => s.status === "in-progress").length;
    return ((completed + inProgress * 0.5) / steps.length) * 100;
  };

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-white">Tokenization Process</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Our comprehensive tokenization process ensures regulatory compliance, 
            technical excellence, and investor protection throughout the entire journey.
          </p>
          
          <div className="max-w-md mx-auto mb-8">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Overall Progress</span>
              <span>{Math.round(getProgress())}% Complete</span>
            </div>
            <Progress value={getProgress()} className="h-3" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Process Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <Card 
                key={step.id} 
                className={`cursor-pointer transition-all duration-300 ${
                  activeStep === index 
                    ? 'bg-indigo-900/30 border-indigo-500' 
                    : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                }`}
                onClick={() => setActiveStep(index)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(step.status, index)}
                      <div>
                        <CardTitle className="text-white text-lg">{step.title}</CardTitle>
                        <CardDescription className="text-gray-400">
                          {step.duration} • {step.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="text-indigo-400">
                      {step.icon}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Step Details */}
          <div className="lg:sticky lg:top-20 lg:h-fit">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="text-indigo-400">
                    {steps[activeStep].icon}
                  </div>
                  <CardTitle className="text-white">
                    {steps[activeStep].title}
                  </CardTitle>
                </div>
                <CardDescription className="text-gray-400">
                  Duration: {steps[activeStep].duration}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-6">
                  {steps[activeStep].description}
                </p>
                
                <h4 className="text-white font-medium mb-4">Key Activities:</h4>
                <ul className="space-y-3">
                  {steps[activeStep].details.map((detail, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="h-1.5 w-1.5 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-gray-700">
                  <div className="flex justify-between items-center">
                    <Button 
                      variant="outline" 
                      onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                      disabled={activeStep === 0}
                      className="border-gray-600"
                    >
                      Previous
                    </Button>
                    <Button 
                      onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                      disabled={activeStep === steps.length - 1}
                      className="bg-indigo-600 hover:bg-indigo-700"
                    >
                      Next Step
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border-indigo-800">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to Tokenize Your Assets?
              </h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Start your tokenization journey with our expert team. We'll guide you through 
                every step of the process to ensure successful and compliant asset tokenization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button>
                  Schedule Consultation
                </Button>
                <Button variant="outline" className="border-gray-600">
                  Download Process Guide
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TokenizationProcess;
