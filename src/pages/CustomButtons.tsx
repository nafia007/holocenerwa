
import React from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Plus,
  X
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const CustomButtonsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Custom Button Components</h1>
          <p className="text-xl text-blue-100 mb-4">
            Specialized button variants for TokenizeRWA platform features
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Token Action Buttons */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Token Action Buttons</h2>
          <p className="text-gray-300 mb-8">
            Specialized buttons for token-related actions throughout the platform.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Investment Actions</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button>
                  Invest Now
                </Button>
                <Button variant="secondary">
                  Buy Tokens
                </Button>
                <Button variant="neo">
                  Claim Dividends
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button>
  Invest Now
</Button>

<Button variant="secondary">
  Buy Tokens
</Button>

<Button variant="neo">
  Claim Dividends
</Button>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Asset Management</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button className="border-2 border-yellow-500 bg-transparent hover:bg-yellow-500/10 text-yellow-500">
                  Tokenize Asset
                </Button>
                <Button className="border-2 border-teal-500 bg-transparent hover:bg-teal-500/10 text-teal-500">
                  List on Marketplace
                </Button>
                <Button className="border-2 border-pink-500 bg-transparent hover:bg-pink-500/10 text-pink-500">
                  Transfer Ownership
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button className="border-2 border-yellow-500 bg-transparent hover:bg-yellow-500/10 text-yellow-500">
  Tokenize Asset
</Button>

<Button className="border-2 border-teal-500 bg-transparent hover:bg-teal-500/10 text-teal-500">
  List on Marketplace
</Button>`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-8 bg-gray-700" />

        {/* Authentication Buttons */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Authentication Buttons</h2>
          <p className="text-gray-300 mb-8">
            Custom buttons for authentication flows and wallet connections.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Wallet Connection</h3>
              <div className="space-y-4 mb-6">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 justify-start">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 35 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5 0L32.0574 12.25H2.94263L17.5 0Z" fill="white"/>
                    <path d="M2.94263 12.25L17.5 33L32.0574 12.25H2.94263Z" fill="white"/>
                  </svg>
                  Connect with MetaMask
                </Button>
                
                <Button className="w-full bg-gray-700 hover:bg-gray-600 justify-start">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 32C24.8366 32 32 24.8366 32 16C32 7.16344 24.8366 0 16 0C7.16344 0 0 7.16344 0 16C0 24.8366 7.16344 32 16 32Z" fill="#3396FF"/>
                    <path d="M16.5 11.125C18.3667 11.125 20.1667 11.7084 21.5334 12.75C22.9 13.7917 23.6667 15.0417 23.6667 16.375C23.6667 17.7084 22.9 18.9584 21.5334 20C20.1667 21.0417 18.3667 21.625 16.5 21.625C14.6334 21.625 12.8334 21.0417 11.4667 20C10.1 18.9584 9.33337 17.7084 9.33337 16.375C9.33337 15.0417 10.1 13.7917 11.4667 12.75C12.8334 11.7084 14.6334 11.125 16.5 11.125Z" stroke="white" strokeWidth="1.5"/>
                  </svg>
                  Connect with WalletConnect
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button className="w-full bg-blue-600 hover:bg-blue-700 justify-start">
  <svg className="w-5 h-5 mr-2" viewBox="0 0 35 33" fill="none">
    {/* MetaMask SVG Path */}
  </svg>
  Connect with MetaMask
</Button>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Authentication Actions</h3>
              <div className="space-y-4 mb-6">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Sign In
                </Button>
                <Button className="w-full bg-transparent border-2 border-blue-500 hover:bg-blue-500/10 text-blue-500">
                  Create Account
                </Button>
                <Button variant="outline" className="w-full">
                  Continue as Guest
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button className="w-full bg-blue-600 hover:bg-blue-700">
  Sign In
</Button>

<Button className="w-full bg-transparent border-2 border-blue-500 hover:bg-blue-500/10 text-blue-500">
  Create Account
</Button>

<Button variant="outline" className="w-full">
  Continue as Guest
</Button>`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Buttons */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Interactive States</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Success States</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <CircleCheck className="mr-2 h-4 w-4" />
                  <span>Transaction Complete</span>
                </Button>
                <Button className="bg-gray-800 border border-green-500 text-green-500 hover:bg-green-500/10">
                  <Check className="mr-2 h-4 w-4" />
                  <span>Verified</span>
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button className="bg-green-600 hover:bg-green-700 text-white">
  <CircleCheck className="mr-2 h-4 w-4" />
  <span>Transaction Complete</span>
</Button>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Call-to-Action</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button className="group bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800">
                  <span>Get Started</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button className="bg-purple-600 hover:bg-purple-700 shadow-lg shadow-purple-500/20">
                  <span>Explore Assets</span>
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button className="group bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800">
  <span>Get Started</span>
  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
</Button>`}
                </pre>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CustomButtonsPage;
