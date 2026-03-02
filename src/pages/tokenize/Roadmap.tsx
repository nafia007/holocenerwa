
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Shield, 
  FileText, 
  Users, 
  Coins,
  ArrowRight,
  Calendar,
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";

const TokenizationRoadmapPage = () => {
  const roadmapSteps = [
    {
      phase: "Phase 1",
      title: "Asset Evaluation & Preparation",
      duration: "1-2 weeks",
      status: "start",
      icon: <FileText className="h-6 w-6" />,
      description: "Initial assessment and documentation preparation",
      tasks: [
        "Submit asset valuation request",
        "Professional asset appraisal",
        "Legal ownership verification",
        "Regulatory compliance check",
        "Technical feasibility assessment"
      ],
      deliverables: [
        "Valuation Report",
        "Legal Opinion",
        "Technical Specification"
      ]
    },
    {
      phase: "Phase 2", 
      title: "Legal Structure & Compliance",
      duration: "2-3 weeks",
      status: "process",
      icon: <Shield className="h-6 w-6" />,
      description: "Establishing legal framework and regulatory compliance",
      tasks: [
        "Entity structure creation",
        "Securities law compliance",
        "Smart contract development",
        "KYC/AML procedures setup",
        "Regulatory filing preparation"
      ],
      deliverables: [
        "Legal Entity Documentation",
        "Compliance Framework",
        "Smart Contract Audit"
      ]
    },
    {
      phase: "Phase 3",
      title: "Token Design & Creation", 
      duration: "1-2 weeks",
      status: "process",
      icon: <Coins className="h-6 w-6" />,
      description: "Token economics design and blockchain deployment",
      tasks: [
        "Tokenomics structure design",
        "Blockchain network selection",
        "Token smart contract deployment",
        "Security testing and audits",
        "Token distribution setup"
      ],
      deliverables: [
        "Token Contract",
        "Security Audit Report",
        "Distribution Plan"
      ]
    },
    {
      phase: "Phase 4",
      title: "Marketing & Launch Preparation",
      duration: "2-3 weeks", 
      status: "process",
      icon: <TrendingUp className="h-6 w-6" />,
      description: "Market preparation and investor outreach",
      tasks: [
        "Marketing material creation",
        "Investor presentation development",
        "Platform listing preparation", 
        "Community building",
        "PR and media outreach"
      ],
      deliverables: [
        "Marketing Package",
        "Investor Deck",
        "Community Platform"
      ]
    },
    {
      phase: "Phase 5",
      title: "Token Sale & Distribution",
      duration: "Ongoing",
      status: "launch",
      icon: <Users className="h-6 w-6" />,
      description: "Public offering and token distribution to investors",
      tasks: [
        "Token sale launch",
        "Investor onboarding",
        "Token distribution",
        "Secondary market setup",
        "Ongoing investor relations"
      ],
      deliverables: [
        "Active Trading",
        "Investor Portal",
        "Regular Reports"
      ]
    }
  ];

  const timelineEvents = [
    { week: "Week 1-2", event: "Asset Evaluation", color: "bg-blue-500" },
    { week: "Week 3-5", event: "Legal Setup", color: "bg-purple-500" },
    { week: "Week 6-7", event: "Token Creation", color: "bg-green-500" },
    { week: "Week 8-10", event: "Marketing", color: "bg-yellow-500" },
    { week: "Week 11+", event: "Launch & Trading", color: "bg-red-500" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "start": return "bg-blue-600";
      case "process": return "bg-purple-600"; 
      case "launch": return "bg-green-600";
      default: return "bg-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "start": return <MapPin className="h-4 w-4" />;
      case "process": return <Clock className="h-4 w-4" />;
      case "launch": return <CheckCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="h-8 w-8 text-purple-400" />
            <h1 className="text-4xl font-bold">Tokenization Roadmap</h1>
          </div>
          <p className="text-xl text-purple-100 max-w-3xl">
            Your complete journey from asset evaluation to successful tokenization. 
            Understand each phase, timeline, and deliverables in the process.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Timeline Overview */}
        <Card className="bg-gray-800/50 border-gray-700 mb-12">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-400" />
              Project Timeline Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-300">
                The complete tokenization process typically takes 8-12 weeks from initial submission to market launch.
              </p>
              <div className="flex flex-wrap gap-4">
                {timelineEvents.map((event, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${event.color}`} />
                    <span className="text-sm font-medium text-white">{event.week}</span>
                    <span className="text-sm text-gray-400">{event.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Roadmap Steps */}
        <div className="space-y-8">
          {roadmapSteps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connecting Line */}
              {index < roadmapSteps.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-32 bg-gray-600 z-0" />
              )}
              
              <Card className="bg-gray-800/50 border-gray-700 relative z-10">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`
                      w-12 h-12 rounded-full ${getStatusColor(step.status)} 
                      flex items-center justify-center text-white
                    `}>
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="border-gray-600 text-gray-300">
                          {step.phase}
                        </Badge>
                        <Badge className={`${getStatusColor(step.status)} text-white`}>
                          {getStatusIcon(step.status)}
                          <span className="ml-1 capitalize">{step.status}</span>
                        </Badge>
                        <div className="flex items-center gap-1 text-gray-400">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{step.duration}</span>
                        </div>
                      </div>
                      <CardTitle className="text-white">{step.title}</CardTitle>
                      <p className="text-gray-300 mt-1">{step.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-white font-semibold mb-3">Key Tasks</h4>
                      <ul className="space-y-2">
                        {step.tasks.map((task, taskIndex) => (
                          <li key={taskIndex} className="flex items-start gap-2 text-gray-300">
                            <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-3">Deliverables</h4>
                      <div className="space-y-2">
                        {step.deliverables.map((deliverable, deliverableIndex) => (
                          <div key={deliverableIndex} className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-blue-400" />
                            <span className="text-sm text-gray-300">{deliverable}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Cost Breakdown */}
        <Card className="bg-gradient-to-br from-green-900/30 to-blue-900/30 border-green-700 mt-12">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              Estimated Costs & Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">$25K - $75K</div>
                <p className="text-gray-300">Total Setup Cost</p>
                <p className="text-gray-400 text-sm">Varies by asset complexity</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">8-12 Weeks</div>
                <p className="text-gray-300">Time to Market</p>
                <p className="text-gray-400 text-sm">From submission to launch</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">2.5%</div>
                <p className="text-gray-300">Platform Fee</p>
                <p className="text-gray-400 text-sm">Of total asset value</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border-indigo-700">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Start Your Journey?</h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Begin your tokenization journey today. Our expert team will guide you through 
                every step of the process to ensure successful asset tokenization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/tokenize/valuation">
                  <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                    Start Asset Valuation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/tokenize/calculator">
                  <Button size="lg" variant="outline" className="border-gray-600">
                    Calculate Costs
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TokenizationRoadmapPage;
