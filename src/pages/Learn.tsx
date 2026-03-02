
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import TokenizationComparison from "@/components/tokenize/TokenizationComparison";

const LearnPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Learn About TokenizeRWA</h1>
          <p className="text-xl text-blue-100 mb-4">
            Educational resources to help you understand real-world asset tokenization
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="basics" className="w-full">
          <TabsList className="grid grid-cols-4 gap-4 mb-8">
            <TabsTrigger value="basics" className="data-[state=active]:bg-blue-600">
              Tokenization Basics
            </TabsTrigger>
            <TabsTrigger value="process" className="data-[state=active]:bg-blue-600">
              The Process
            </TabsTrigger>
            <TabsTrigger value="business" className="data-[state=active]:bg-blue-600">
              Business Models
            </TabsTrigger>
            <TabsTrigger value="resources" className="data-[state=active]:bg-blue-600">
              Resources
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="basics" className="space-y-6">
            <section className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">What is Asset Tokenization?</h2>
              <p className="text-gray-300 mb-4">
                Asset tokenization is the process of converting rights to an asset into a digital token on a blockchain. 
                This allows for fractional ownership, improved liquidity, and efficient transfer of traditionally illiquid assets.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Key Benefits</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Fractional ownership of high-value assets</li>
                    <li>Improved market liquidity</li>
                    <li>Lower transaction costs</li>
                    <li>Faster settlement times</li>
                    <li>Transparent ownership records</li>
                  </ul>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Common Use Cases</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li>Real estate tokenization</li>
                    <li>Art and collectibles</li>
                    <li>Alternative investments</li>
                    <li>Infrastructure projects</li>
                    <li>Intellectual property rights</li>
                  </ul>
                </div>
              </div>
            </section>
            {/* Add the tokenization comparison section here */}
            <TokenizationComparison />
          </TabsContent>
          
          <TabsContent value="process" className="space-y-6">
            <section className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">The Tokenization Process</h2>
              <p className="text-gray-300 mb-4">
                Understanding how assets are transformed into digital tokens involves several key steps, from legal structuring to token distribution.
              </p>
              <div className="mt-8">
                <div className="relative">
                  <div className="absolute left-5 h-full w-0.5 bg-blue-500"></div>
                  <div className="space-y-8">
                    <div className="relative pl-14">
                      <div className="absolute left-3 -translate-x-1/2 bg-blue-600 rounded-full w-5 h-5"></div>
                      <h3 className="text-xl font-semibold">1. Asset Selection & Valuation</h3>
                      <p className="text-gray-300 mt-2">Identify suitable assets and conduct professional valuation.</p>
                    </div>
                    <div className="relative pl-14">
                      <div className="absolute left-3 -translate-x-1/2 bg-blue-600 rounded-full w-5 h-5"></div>
                      <h3 className="text-xl font-semibold">2. Legal Structure Setup</h3>
                      <p className="text-gray-300 mt-2">Create the appropriate legal entity and compliance framework.</p>
                    </div>
                    <div className="relative pl-14">
                      <div className="absolute left-3 -translate-x-1/2 bg-blue-600 rounded-full w-5 h-5"></div>
                      <h3 className="text-xl font-semibold">3. Token Creation</h3>
                      <p className="text-gray-300 mt-2">Develop smart contracts and generate tokens on blockchain.</p>
                    </div>
                    <div className="relative pl-14">
                      <div className="absolute left-3 -translate-x-1/2 bg-blue-600 rounded-full w-5 h-5"></div>
                      <h3 className="text-xl font-semibold">4. Distribution & Trading</h3>
                      <p className="text-gray-300 mt-2">Offer tokens to investors and enable secondary market trading.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="business" className="space-y-6">
            <section className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-3xl font-bold mb-6">Business Models, Market Dynamics, and Liquidity Strategies for Tokenized RWAs</h2>
              <p className="text-gray-300 mb-6">
                The tokenization of Real-World Assets (RWAs) creates digital tokens on a blockchain to represent ownership of physical or traditional financial assets, bridging traditional finance (TradFi) and decentralized finance (DeFi). This innovation makes traditionally illiquid assets such as real estate and private equity more accessible, divisible, and tradable. The market for tokenized assets is projected to grow significantly, potentially reaching $16 trillion by 2030.
              </p>

              {/* Business Models Section */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-4">1. Business Models and Revenue Streams</h3>
                <p className="text-gray-300 mb-6">
                  RWA platforms leverage a combination of traditional financial fee structures and novel on-chain mechanisms to generate revenue.
                </p>

                <div className="space-y-6">
                  <div className="bg-gray-700 p-5 rounded-md">
                    <h4 className="text-xl font-semibold mb-3">Foundational and Management Fees</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      <li><strong>Tokenization Fees:</strong> A primary income source for many platforms is the one-time fee for bringing an asset on-chain, which covers legal costs, compliance, smart contract creation, and asset due diligence.</li>
                      <li><strong>Management Fees:</strong> Similar to traditional asset management, platforms charge periodic fees for ongoing administration, reporting, and investor relations. For instance, RealT utilizes asset management fees as a monetization strategy.</li>
                    </ul>
                  </div>

                  <div className="bg-gray-700 p-5 rounded-md">
                    <h4 className="text-xl font-semibold mb-3">Transaction and Performance-Based Revenue</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      <li><strong>Transaction Fees:</strong> Platforms can charge a small percentage of the transaction value when a token is traded on their marketplace.</li>
                      <li><strong>Performance Fees:</strong> For assets expected to generate returns, platforms may take a percentage of profits, aligning their incentives with investors' success.</li>
                      <li><strong>Spread:</strong> Some platforms generate revenue from the spread between the buying and selling prices of assets.</li>
                    </ul>
                  </div>

                  <div className="bg-gray-700 p-5 rounded-md">
                    <h4 className="text-xl font-semibold mb-3">Lending and Interest-Based Models</h4>
                    <p className="text-gray-300 mb-3">
                      Lending, where tokenized RWAs serve as collateral, is a significant and growing revenue area.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      <li><strong>Origination and Protocol Fees:</strong> Platforms charge fees for initiating a loan or for using the platform's infrastructure.</li>
                      <li><strong>Interest Spread:</strong> The core continuous revenue stream is the difference between the interest paid by borrowers and the interest paid out to lenders.</li>
                      <li><strong>Liquidation Fees:</strong> Fees are earned when a platform sells collateral to recover a defaulted loan.</li>
                    </ul>
                  </div>

                  <div className="bg-gray-700 p-5 rounded-md">
                    <h4 className="text-xl font-semibold mb-3">Infrastructure and Innovative Models</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      <li><strong>Compliance as a Service:</strong> Platforms like Securitize and Tokeny provide end-to-end issuance and compliance tools, offering KYC/AML and legal structuring as a recurring revenue service.</li>
                      <li><strong>RWA-Backed Stablecoins:</strong> A platform can issue a stablecoin backed by real assets, such as U.S. Treasuries, and earn revenue from the yield generated by those assets. Mountain Protocol's USDM is one such example.</li>
                      <li><strong>Revenue Sharing:</strong> The platform retains a small portion of the income generated by the underlying asset, such as rental income from a tokenized property.</li>
                      <li><strong>Native Platform Tokens:</strong> Platforms may issue their own tokens, which can be used for paying transaction fees and may appreciate in value as the platform grows.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Market Dynamics Section */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold mb-4">2. Market Dynamics and Target Asset Classes</h3>
                <p className="text-gray-300 mb-6">
                  As of mid-2025, the tokenized RWA market reached approximately $24–25 billion, excluding stablecoins. The market is dominated by private credit and tokenized U.S. Treasuries, which are primarily held for yield rather than active trading. A key challenge is the valuation of unique and opaque assets, which often relies on off-chain due diligence and oracle integrations to feed real-world data on-chain for automated calculations.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-gray-700 rounded-lg overflow-hidden">
                    <thead>
                      <tr className="bg-blue-900">
                        <th className="p-4 text-left">Asset Class</th>
                        <th className="p-4 text-left">Market Cap (mid-2025)</th>
                        <th className="p-4 text-left">Key Platforms</th>
                        <th className="p-4 text-left">Use Case & Characteristics</th>
                        <th className="p-4 text-left">Market Challenges</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-600">
                        <td className="p-4 font-semibold">Private Credit</td>
                        <td className="p-4">$14.0B</td>
                        <td className="p-4">Maple, Goldfinch, Centrifuge</td>
                        <td className="p-4">Tokenized loans and debt instruments offering DeFi lenders access to real-world yield.</td>
                        <td className="p-4">Low secondary market liquidity; often held to maturity. Participation is typically restricted to whitelisted (KYC-compliant) investors.</td>
                      </tr>
                      <tr className="border-t border-gray-600">
                        <td className="p-4 font-semibold">Tokenized Treasuries</td>
                        <td className="p-4">$7.4B</td>
                        <td className="p-4">Ondo Finance, Franklin Templeton, BlackRock</td>
                        <td className="p-4">On-chain versions of U.S. government bonds, offering stable, real-world yield to crypto-native users.</td>
                        <td className="p-4">Often held in custodial ecosystems with transfer restrictions, leading to liquidity challenges despite the high market cap.</td>
                      </tr>
                      <tr className="border-t border-gray-600">
                        <td className="p-4 font-semibold">Real Estate</td>
                        <td className="p-4">$0.3B</td>
                        <td className="p-4">RealT, Lofty, Tangible</td>
                        <td className="p-4">Fractional ownership of properties with rental income distributed to token holders.</td>
                        <td className="p-4">Traditionally illiquid. Tokenized versions exhibit very low trading turnover and fragmented markets.</td>
                      </tr>
                      <tr className="border-t border-gray-600">
                        <td className="p-4 font-semibold">Private Equity</td>
                        <td className="p-4">N/A</td>
                        <td className="p-4">Securitize (with Hamilton Lane)</td>
                        <td className="p-4">Democratizes access to private equity funds by lowering investment minimums and enabling fractional ownership.</td>
                        <td className="p-4">Addresses traditional illiquidity, but secondary markets are still developing.</td>
                      </tr>
                      <tr className="border-t border-gray-600">
                        <td className="p-4 font-semibold">Commodities (Gold)</td>
                        <td className="p-4">$1.7B</td>
                        <td className="p-4">Paxos (PAXG), Tether (XAUT)</td>
                        <td className="p-4">Tokens backed 1:1 by physical gold, offering a store of value with crypto's portability.</td>
                        <td className="p-4">High liquidity due to listings on major exchanges, making it an exception in the RWA space.</td>
                      </tr>
                      <tr className="border-t border-gray-600">
                        <td className="p-4 font-semibold">Intellectual Property</td>
                        <td className="p-4">N/A</td>
                        <td className="p-4">N/A</td>
                        <td className="p-4">Tokenization of future royalty streams from music or patents, providing upfront capital for creators.</td>
                        <td className="p-4">Nascent market with complex valuation and legal enforceability challenges.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Liquidity Strategies Section */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold mb-4">3. Liquidity Strategies and Challenges</h3>
                <p className="text-gray-300 mb-6">
                  Despite its promise, enhanced liquidity has largely failed to materialize for most RWA classes. The majority of RWA tokens show low trading volumes and minimal secondary market activity; for example, a study found that tokenized real estate on the RealT platform changed hands only once per year on average.
                </p>

                <div className="space-y-6">
                  <div className="bg-gray-700 p-5 rounded-md">
                    <h4 className="text-xl font-semibold mb-3">Structural Barriers to Liquidity</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      <li><strong>Regulatory Restrictions:</strong> Most RWA tokens are classified as securities, restricting their trade to accredited or KYC-verified investors and thus shrinking the potential trader pool.</li>
                      <li><strong>Fragmented Marketplaces:</strong> Liquidity is scattered across various decentralized exchanges (DEXs), alternative trading systems (ATS), and private networks, preventing aggregation and efficient price discovery.</li>
                      <li><strong>Lack of Market Makers:</strong> The RWA space lacks dedicated market makers to ensure constant liquidity and narrow bid-ask spreads.</li>
                      <li><strong>Valuation Uncertainty:</strong> Difficulty in pricing unique assets leads to wider spreads and a "liquidity discount," creating a cycle of illiquidity.</li>
                      <li><strong>Technical and Operational Hurdles:</strong> High gas fees, limited cross-chain interoperability, and permissioned smart contracts create friction that restricts fluid trading.</li>
                    </ul>
                  </div>

                  <div className="bg-gray-700 p-5 rounded-md">
                    <h4 className="text-xl font-semibold mb-3">Strategies for Fostering Liquidity</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-300">
                      <li><strong>Institutional Adoption:</strong> The entry of major financial institutions like BlackRock, Franklin Templeton, and JPMorgan is a key catalyst, lending credibility and attracting further capital. Their participation drives the development of essential infrastructure, such as secure custody, and helps establish industry standards. BlackRock's BUIDL tokenized fund is a prime example of large-scale adoption within existing rules.</li>
                      <li><strong>Automated Market Makers (AMMs):</strong> AMMs on DEXs can provide marginal liquidity improvements, as seen with RealT properties listed on Uniswap showing higher turnover. However, generic AMM models are less efficient for heterogeneous RWAs with unique risk profiles.</li>
                      <li><strong>Collateralization and Lending:</strong> Using RWA tokens as collateral in DeFi lending protocols like MakerDAO is a powerful method to access "indirect liquidity" without selling the underlying asset. This is especially crucial for long-duration assets, as it unlocks capital efficiency.</li>
                      <li><strong>Hybrid Market Structures:</strong> A model combining regulated platforms for primary issuance with decentralized protocols for secondary trading could help unlock liquidity. This can be coupled with structured incentives, such as allocating a portion of asset yields to liquidity providers.</li>
                      <li><strong>Standardization and Interoperability:</strong> Standardized APIs from platforms like Securitize and Tokeny allow institutions to manage tokenized assets without building proprietary infrastructure. Furthermore, cross-chain protocols such as LayerZero enable assets to move across blockchains, helping to unify liquidity pools and reduce market fragmentation.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </TabsContent>
          
          <TabsContent value="resources" className="space-y-6">
            <section className="bg-gray-800 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4">Educational Resources</h2>
              <p className="text-gray-300 mb-4">
                Expand your knowledge with these carefully selected resources on asset tokenization and blockchain technology.
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Recommended Reading</h3>
                  <ul className="space-y-4">
                    <li className="border-b border-gray-600 pb-3">
                      <p className="font-medium">The STO Guide: Understanding Security Token Offerings</p>
                      <p className="text-gray-400 text-sm">Comprehensive overview of tokenized securities</p>
                    </li>
                    <li className="border-b border-gray-600 pb-3">
                      <p className="font-medium">Blockchain for Real Estate: A Practical Guide</p>
                      <p className="text-gray-400 text-sm">How blockchain is transforming property markets</p>
                    </li>
                    <li>
                      <p className="font-medium">Digital Assets: Investment Strategies</p>
                      <p className="text-gray-400 text-sm">Portfolio approaches to tokenized investments</p>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-700 p-5 rounded-md">
                  <h3 className="text-xl font-semibold mb-3">Video Tutorials</h3>
                  <ul className="space-y-4">
                    <li className="border-b border-gray-600 pb-3">
                      <p className="font-medium">Tokenization Explained: The Basics</p>
                      <p className="text-gray-400 text-sm">20 min introduction to asset tokenization</p>
                    </li>
                    <li className="border-b border-gray-600 pb-3">
                      <p className="font-medium">Smart Contracts for Asset Tokenization</p>
                      <p className="text-gray-400 text-sm">Technical deep dive into token creation</p>
                    </li>
                    <li>
                      <p className="font-medium">Digital Assets: Regulatory Landscape</p>
                      <p className="text-gray-400 text-sm">Understanding global compliance requirements</p>
                    </li>
                  </ul>
                </div>
              </div>

              {/* New FAQ section */}
              <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-5">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  <Collapsible className="w-full border border-gray-700 rounded-md overflow-hidden">
                    <CollapsibleTrigger className="flex justify-between items-center w-full p-4 bg-gray-700 hover:bg-gray-600 transition-colors">
                      <span className="font-medium">What are the risks of tokenized investments?</span>
                      <ChevronDown className="h-5 w-5 transition-transform duration-200 ui-open:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="p-4 bg-gray-800">
                      <p className="text-gray-300">
                        Tokenized investments carry risks including regulatory uncertainty, technological vulnerabilities, market volatility, and liquidity concerns. Additionally, the novelty of these assets means their long-term performance history is limited.
                      </p>
                    </CollapsibleContent>
                  </Collapsible>
                  
                  <Collapsible className="w-full border border-gray-700 rounded-md overflow-hidden">
                    <CollapsibleTrigger className="flex justify-between items-center w-full p-4 bg-gray-700 hover:bg-gray-600 transition-colors">
                      <span className="font-medium">How are tokenized assets regulated?</span>
                      <ChevronDown className="h-5 w-5 transition-transform duration-200 ui-open:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="p-4 bg-gray-800">
                      <p className="text-gray-300">
                        Regulation varies by jurisdiction. In many countries, tokenized assets are subject to securities laws, Know Your Customer (KYC) requirements, and Anti-Money Laundering (AML) regulations. Some regions have created specific frameworks for digital assets, while others apply existing regulations.
                      </p>
                    </CollapsibleContent>
                  </Collapsible>
                  
                  <Collapsible className="w-full border border-gray-700 rounded-md overflow-hidden">
                    <CollapsibleTrigger className="flex justify-between items-center w-full p-4 bg-gray-700 hover:bg-gray-600 transition-colors">
                      <span className="font-medium">How do I store and secure tokenized assets?</span>
                      <ChevronDown className="h-5 w-5 transition-transform duration-200 ui-open:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="p-4 bg-gray-800">
                      <p className="text-gray-300">
                        Tokenized assets are typically stored in digital wallets. For optimal security, consider using hardware wallets for long-term storage, enabling two-factor authentication, and keeping private keys offline. Institutional investors may use qualified custodian services that provide additional security measures.
                      </p>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              </div>
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LearnPage;

