
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Plus,
  X
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

const ButtonExamplesPage = () => {
  const [loadingStates, setLoadingStates] = useState({
    submit: false,
    approve: false,
    reject: false,
  });

  const simulateLoading = (button: keyof typeof loadingStates) => {
    setLoadingStates((prev) => ({ ...prev, [button]: true }));
    setTimeout(() => {
      setLoadingStates((prev) => ({ ...prev, [button]: false }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Button Examples</h1>
          <p className="text-xl text-blue-100 mb-4">
            Interactive examples and practical use cases for button components
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Interactive Examples */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Interactive Examples</h2>
          <p className="text-gray-300 mb-8">
            Try these interactive button examples to see different states and behaviors.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Loading States</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button 
                  onClick={() => simulateLoading("submit")}
                  disabled={loadingStates.submit}
                  className="min-w-[120px]"
                >
                  {loadingStates.submit ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing
                    </>
                  ) : (
                    "Submit"
                  )}
                </Button>
                <Button 
                  onClick={() => simulateLoading("approve")}
                  disabled={loadingStates.approve}
                  className="min-w-[120px] bg-green-600 hover:bg-green-700"
                >
                  {loadingStates.approve ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Approving
                    </>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Approve
                    </>
                  )}
                </Button>
                <Button 
                  onClick={() => simulateLoading("reject")}
                  disabled={loadingStates.reject}
                  className="min-w-[120px]"
                  variant="destructive"
                >
                  {loadingStates.reject ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Rejecting
                    </>
                  ) : (
                    <>
                      <X className="mr-2 h-4 w-4" />
                      Reject
                    </>
                  )}
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`const [loading, setLoading] = useState(false);

<Button 
  onClick={() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }}
  disabled={loading}
>
  {loading ? (
    <>
      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Processing
    </>
  ) : (
    "Submit"
  )}
</Button>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Toggle/State Buttons</h3>
              <div className="space-y-6 mb-6">
                <ToggleButtonExample />
                <CounterButtonExample />
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-8 bg-gray-700" />

        {/* Real World Examples */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Real World Examples</h2>
          <p className="text-gray-300 mb-8">
            These examples demonstrate how buttons are used in different parts of the platform.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Form Submission</h3>
              <div className="mb-6">
                <div className="space-y-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Asset Name</label>
                    <input type="text" className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Asset Description</label>
                    <textarea className="w-full p-2 bg-gray-700 border border-gray-600 rounded-md h-24"></textarea>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <Button variant="outline">Cancel</Button>
                  <Button>Submit Asset</Button>
                </div>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<div className="flex justify-end space-x-3 mt-6">
  <Button variant="outline">Cancel</Button>
  <Button>Submit Asset</Button>
</div>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Card Actions</h3>
              <div className="mb-6">
                <Card className="bg-gray-700 border-gray-600">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-medium mb-1">Indie Film Production</h4>
                        <p className="text-sm text-gray-300 mb-2">
                          Fractional ownership in an award-winning independent film production.
                        </p>
                        <div className="flex items-center text-sm text-blue-300">
                          <span>2.5M USD</span>
                          <span className="mx-2">•</span>
                          <span>65% Funded</span>
                        </div>
                      </div>
                      <div className="flex-shrink-0 ml-4">
                        <div className="w-12 h-12 bg-gray-500 rounded-md"></div>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-600 flex justify-between">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button size="sm">Invest Now</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<div className="mt-4 pt-4 border-t border-gray-600 flex justify-between">
  <Button variant="outline" size="sm">View Details</Button>
  <Button size="sm">Invest Now</Button>
</div>`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Multi-Step Process Example */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Multi-Step Process</h2>
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-medium mb-4">Token Creation Wizard</h3>
            <MultiStepExample />
          </div>
        </section>
      </div>
    </div>
  );
};

// Toggle Button Example
const ToggleButtonExample = () => {
  const [isActive, setIsActive] = useState(false);
  
  return (
    <div>
      <p className="text-sm mb-2">Toggle Button:</p>
      <Button
        variant={isActive ? "default" : "outline"}
        onClick={() => setIsActive(!isActive)}
        className={isActive ? "bg-blue-600 hover:bg-blue-700" : ""}
      >
        {isActive ? "Active" : "Inactive"}
      </Button>
      <div className="mt-2 bg-gray-900 p-2 rounded-md">
        <pre className="text-xs text-gray-300 overflow-x-auto">
          {`const [isActive, setIsActive] = useState(false);

<Button
  variant={isActive ? "default" : "outline"}
  onClick={() => setIsActive(!isActive)}
  className={isActive ? "bg-blue-600 hover:bg-blue-700" : ""}
>
  {isActive ? "Active" : "Inactive"}
</Button>`}
        </pre>
      </div>
    </div>
  );
};

// Counter Button Example
const CounterButtonExample = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p className="text-sm mb-2">Counter Button:</p>
      <div className="flex items-center space-x-2">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={() => setCount(Math.max(0, count - 1))}
          disabled={count === 0}
        >
          <X className="h-4 w-4" />
        </Button>
        <span className="w-8 text-center">{count}</span>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={() => setCount(count + 1)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="mt-2 bg-gray-900 p-2 rounded-md">
        <pre className="text-xs text-gray-300 overflow-x-auto">
          {`const [count, setCount] = useState(0);

<div className="flex items-center space-x-2">
  <Button 
    variant="outline" 
    size="icon" 
    onClick={() => setCount(Math.max(0, count - 1))}
    disabled={count === 0}
  >
    <X className="h-4 w-4" />
  </Button>
  <span className="w-8 text-center">{count}</span>
  <Button 
    variant="outline" 
    size="icon" 
    onClick={() => setCount(count + 1)}
  >
    <Plus className="h-4 w-4" />
  </Button>
</div>`}
        </pre>
      </div>
    </div>
  );
};

// Multi-Step Example
const MultiStepExample = () => {
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  
  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };
  
  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };
  
  return (
    <div>
      <div className="flex justify-between mb-4">
        {[1, 2, 3].map((s) => (
          <div 
            key={s}
            className={`flex-1 h-2 mx-1 rounded-full ${
              s <= step ? "bg-blue-500" : "bg-gray-600"
            }`}
          />
        ))}
      </div>
      
      <div className="bg-gray-700 p-4 rounded-md mb-4 min-h-[180px]">
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-medium">Step 1: Asset Details</h4>
            <div>
              <label className="block text-sm mb-1">Asset Name</label>
              <input type="text" className="w-full p-2 bg-gray-600 border border-gray-500 rounded-md" />
            </div>
          </div>
        )}
        
        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-medium">Step 2: Token Configuration</h4>
            <div>
              <label className="block text-sm mb-1">Number of Tokens</label>
              <input type="number" className="w-full p-2 bg-gray-600 border border-gray-500 rounded-md" />
            </div>
          </div>
        )}
        
        {step === 3 && (
          <div className="space-y-4">
            <h4 className="font-medium">Step 3: Review & Submit</h4>
            <p className="text-gray-300">
              Please review your asset tokenization details before submitting.
            </p>
            <div className="bg-gray-600 p-3 rounded-md">
              <p className="text-sm">Asset: <span className="text-blue-300">[Asset Name]</span></p>
              <p className="text-sm">Tokens: <span className="text-blue-300">[Token Count]</span></p>
            </div>
          </div>
        )}
      </div>
      
      <div className="flex justify-between mt-6">
        <Button 
          variant="outline" 
          onClick={prevStep}
          disabled={step === 1}
        >
          Back
        </Button>
        
        {step < totalSteps ? (
          <Button onClick={nextStep}>
            Continue
          </Button>
        ) : (
          <Button className="bg-green-600 hover:bg-green-700">
            <Check className="mr-2 h-4 w-4" />
            Complete
          </Button>
        )}
      </div>
      
      <div className="mt-4 bg-gray-900 p-3 rounded-md">
        <pre className="text-xs text-gray-300 overflow-x-auto">
          {`const [step, setStep] = useState(1);
const totalSteps = 3;
  
const nextStep = () => {
  if (step < totalSteps) setStep(step + 1);
};
  
const prevStep = () => {
  if (step > 1) setStep(step - 1);
};

// Navigation Buttons
<div className="flex justify-between mt-6">
  <Button 
    variant="outline" 
    onClick={prevStep}
    disabled={step === 1}
  >
    Back
  </Button>
  
  {step < totalSteps ? (
    <Button onClick={nextStep}>
      Continue
    </Button>
  ) : (
    <Button className="bg-green-600 hover:bg-green-700">
      <Check className="mr-2 h-4 w-4" />
      Complete
    </Button>
  )}
</div>`}
        </pre>
      </div>
    </div>
  );
};

export default ButtonExamplesPage;
