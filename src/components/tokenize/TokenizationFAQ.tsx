
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TokenizationFAQ = () => {
  const faqs = [
    {
      question: "What is asset tokenization?",
      answer: "Asset tokenization is the process of converting ownership rights to an asset into a digital token on a blockchain. These tokens represent either the entire asset or fractional ownership, enabling easier transfer, management, and trading of traditionally illiquid assets."
    },
    {
      question: "What types of assets can be tokenized?",
      answer: "A wide range of assets can be tokenized including real estate, art, collectibles, intellectual property, commodities, private equity, debt instruments, and more. Essentially, any asset with value and clear ownership rights can be represented as digital tokens."
    },
    {
      question: "What are the benefits of tokenizing my assets?",
      answer: "Benefits include increased liquidity, fractional ownership enabling lower investment minimums, automated compliance, transparent and immutable ownership records, reduced administrative costs, global accessibility, and programmable features like automated dividend distribution."
    },
    {
      question: "How does the regulatory compliance work?",
      answer: "Our platform incorporates regulatory requirements directly into the smart contracts through standards like ERC-3643, ensuring that all transfers and ownership changes adhere to applicable securities laws. This includes KYC/AML verification, accredited investor checks, and jurisdiction-specific transfer restrictions."
    },
    {
      question: "What is the typical timeline for tokenizing an asset?",
      answer: "The timeline varies depending on the asset type and complexity, but typically ranges from 4-12 weeks. This includes asset evaluation, legal structuring, technical implementation, and regulatory approval processes. We provide a detailed timeline during the initial consultation."
    },
    {
      question: "How are tokenized assets valued?",
      answer: "Tokenized assets are valued through a combination of traditional valuation methods (appraisals, comparable sales, discounted cash flow analysis) and market mechanisms once tokens are trading. We work with independent valuation experts to establish initial value and provide ongoing valuation updates."
    },
    {
      question: "What happens to my tokens if the platform ceases to operate?",
      answer: "Your tokens exist on the blockchain independently of our platform. We implement self-sovereign ownership models and partner with multiple regulated custodians to ensure your ownership rights remain intact and accessible regardless of our platform's operational status."
    }
  ];
  
  return (
    <div className="py-12 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8 text-white text-center">Frequently Asked Questions</h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-700">
              <AccordionTrigger className="text-white hover:text-indigo-400 text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-300">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default TokenizationFAQ;
