
import React from "react";
import { Button } from "@/components/ui/button";
import { Check, AlertCircle, FileText, ShieldCheck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const CompliancePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Compliance Framework</h1>
          <p className="text-xl text-blue-100 mb-4">
            Understand our regulatory framework and requirements
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Our Compliance Approach</h2>
            <p className="text-gray-300 mb-8">
              At TokenizeRWA, we prioritize regulatory compliance and investor protection. Our platform operates within established legal frameworks to ensure all tokenized assets meet the highest standards of transparency and regulatory compliance.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-700 p-6 rounded-md flex flex-col h-full">
                <div className="flex items-center mb-4">
                  <ShieldCheck className="h-8 w-8 text-blue-500 mr-3" />
                  <h3 className="text-xl font-semibold">Investor Protection</h3>
                </div>
                <p className="text-gray-300 mb-4 flex-grow">
                  Our compliance framework is designed to protect investors through thorough due diligence, transparent disclosures, and ongoing monitoring.
                </p>
                <ul className="space-y-3">
                  {[
                    "Comprehensive investor KYC/AML verification",
                    "Clear disclosure of investment risks",
                    "Transparent fee structures",
                    "Regular financial reporting"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-gray-700 p-6 rounded-md flex flex-col h-full">
                <div className="flex items-center mb-4">
                  <FileText className="h-8 w-8 text-blue-500 mr-3" />
                  <h3 className="text-xl font-semibold">Asset Compliance</h3>
                </div>
                <p className="text-gray-300 mb-4 flex-grow">
                  Each asset on our platform undergoes rigorous legal and regulatory review to ensure compliance with applicable securities laws.
                </p>
                <ul className="space-y-3">
                  {[
                    "Legal structure assessment",
                    "Jurisdiction-specific compliance",
                    "Proper asset documentation",
                    "Ongoing regulatory monitoring"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">Regulatory Framework</h2>
            <div className="bg-gray-700 p-6 rounded-md mb-8">
              <div className="flex items-center mb-4">
                <AlertCircle className="h-6 w-6 text-amber-500 mr-3" />
                <p className="text-amber-300 font-medium">
                  Regulatory requirements vary by jurisdiction. The information below represents our general approach but may be subject to local variations.
                </p>
              </div>
            </div>
            
            <Accordion type="single" collapsible className="mb-6">
              <AccordionItem value="item-1" className="border-gray-700">
                <AccordionTrigger className="text-lg font-medium hover:text-blue-400">
                  Securities Regulations
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  <p className="mb-4">
                    Many tokenized real-world assets are considered securities under applicable laws. Our platform ensures compliance with:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li>Securities Act registration requirements or applicable exemptions</li>
                    <li>Accredited investor verification procedures where required</li>
                    <li>Appropriate offering documentation and disclosures</li>
                    <li>Secondary trading restrictions and compliance</li>
                  </ul>
                  <p className="bg-gray-800 p-3 rounded-md">
                    We work with legal experts in each jurisdiction to ensure all offerings meet local securities requirements.
                  </p>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="border-gray-700">
                <AccordionTrigger className="text-lg font-medium hover:text-blue-400">
                  KYC/AML Compliance
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  <p className="mb-4">
                    Our platform implements robust Know Your Customer (KYC) and Anti-Money Laundering (AML) procedures:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li>Identity verification using government-issued documents</li>
                    <li>Address verification and proof of residence</li>
                    <li>Source of funds verification for larger investments</li>
                    <li>Ongoing transaction monitoring</li>
                    <li>Regular screening against sanctions and PEP lists</li>
                  </ul>
                  <p className="bg-gray-800 p-3 rounded-md">
                    All investors must complete our KYC process before investing in tokenized assets on our platform.
                  </p>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3" className="border-gray-700">
                <AccordionTrigger className="text-lg font-medium hover:text-blue-400">
                  Tax Considerations
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  <p className="mb-4">
                    While we don't provide tax advice, our platform is designed to facilitate:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li>Accurate record-keeping of all transactions</li>
                    <li>Annual tax reporting documentation</li>
                    <li>Transparent tracking of dividends and capital gains</li>
                    <li>Integration with major tax preparation software</li>
                  </ul>
                  <p className="bg-gray-800 p-3 rounded-md">
                    Investors should consult with tax professionals regarding their specific tax situation.
                  </p>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4" className="border-gray-700">
                <AccordionTrigger className="text-lg font-medium hover:text-blue-400">
                  Data Protection
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  <p className="mb-4">
                    We adhere to global data protection standards, including:
                  </p>
                  <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li>GDPR compliance for European users</li>
                    <li>CCPA compliance for California residents</li>
                    <li>Secure storage and encryption of personal data</li>
                    <li>Clear privacy policies and data usage disclosures</li>
                    <li>Data minimization and retention policies</li>
                  </ul>
                  <p className="bg-gray-800 p-3 rounded-md">
                    Our platform employs industry-leading security protocols to protect user information.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          
          <div className="bg-gray-800 p-8 rounded-lg mb-10">
            <h2 className="text-2xl font-bold mb-6">For Asset Owners</h2>
            <p className="text-gray-300 mb-6">
              If you're looking to tokenize an asset on our platform, you'll need to prepare for our compliance process:
            </p>
            
            <div className="space-y-4 mb-6">
              {[
                {
                  title: "Legal Documentation",
                  content: "Provide complete ownership documentation, title records, and applicable licenses or permits."
                },
                {
                  title: "Corporate Structure",
                  content: "Establish appropriate legal entities and governance structures for the tokenized asset."
                },
                {
                  title: "Valuation Reports",
                  content: "Submit independent, third-party valuation reports and financial assessments."
                },
                {
                  title: "Disclosure Materials",
                  content: "Prepare comprehensive offering documents, risk disclosures, and investor materials."
                },
                {
                  title: "Regulatory Strategy",
                  content: "Work with our legal team to determine the appropriate regulatory approach for your token offering."
                }
              ].map((item, index) => (
                <div key={index} className="bg-gray-700 p-5 rounded-md">
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.content}</p>
                </div>
              ))}
            </div>
            
            <Button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700">Schedule Compliance Consultation</Button>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">Still Have Questions?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Our compliance team is available to address any questions or concerns about our regulatory framework and requirements.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700">Contact Compliance Team</Button>
              <Button variant="outline" className="border-gray-600 text-white hover:bg-gray-700">
                Download Compliance Guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompliancePage;
