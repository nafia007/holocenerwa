
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Plus,
  X
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const ButtonsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2">Button Components</h1>
          <p className="text-xl text-blue-100 mb-4">
            A comprehensive guide to using buttons throughout the TokenizeRWA platform
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Button Variants */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Button Variants</h2>
          <p className="text-gray-300 mb-8">
            Our platform uses consistent button styling across different contexts.
            Choose the appropriate variant based on the button's importance and action type.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Primary Actions</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button>Default</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button>Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">With Icons</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button>
                  <Plus />
                  <span>Create New</span>
                </Button>
                <Button variant="outline">
                  <Check />
                  <span>Confirm</span>
                </Button>
                <Button variant="destructive">
                  <X />
                  <span>Cancel</span>
                </Button>
                <Button variant="secondary">
                  <ChevronRight />
                  <span>Continue</span>
                </Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button>
  <Plus />
  <span>Create New</span>
</Button>

<Button variant="outline">
  <Check />
  <span>Confirm</span>
</Button>`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Button Sizes */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Button Sizes</h2>
          <p className="text-gray-300 mb-8">
            Buttons come in different sizes to accommodate various UI contexts.
            Use the appropriate size based on the available space and importance.
          </p>

          <div className="bg-gray-800 rounded-lg p-6">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon">
                <Plus />
              </Button>
            </div>
            <div className="bg-gray-900 p-4 rounded-md">
              <pre className="text-sm text-gray-300 overflow-x-auto">
                {`<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Plus /></Button>`}
              </pre>
            </div>
          </div>
        </section>

        <Separator className="my-8 bg-gray-700" />

        {/* Button States */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Button States</h2>
          <p className="text-gray-300 mb-8">
            Buttons can appear in different states based on the context and interaction.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Disabled State</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button disabled>Disabled Default</Button>
                <Button disabled variant="destructive">Disabled Destructive</Button>
                <Button disabled variant="outline">Disabled Outline</Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button disabled>Disabled Default</Button>
<Button disabled variant="destructive">Disabled Destructive</Button>
<Button disabled variant="outline">Disabled Outline</Button>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Loading State (Custom)</h3>
              <div className="flex flex-wrap gap-4 mb-6">
                <Button className="relative">
                  <span className="opacity-0">Processing</span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </span>
                </Button>
                <Button>Processing</Button>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button className="relative">
  <span className="opacity-0">Processing</span>
  <span className="absolute inset-0 flex items-center justify-center">
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  </span>
</Button>`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Button Usage Guidelines */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Usage Guidelines</h2>
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-medium mb-2">Hierarchy</h3>
                <p className="text-gray-300">
                  Maintain a clear visual hierarchy with buttons. Primary actions should use the default variant,
                  while secondary actions can use outline or secondary variants.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-medium mb-2">Labeling</h3>
                <p className="text-gray-300">
                  Use concise, action-oriented labels. Start with a verb when possible (e.g., "Create Asset" instead of "New Asset").
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-medium mb-2">Icons</h3>
                <p className="text-gray-300">
                  Use icons to enhance clarity, not replace text (except in icon-only buttons where the action is obvious).
                  Keep icon usage consistent across similar actions.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-medium mb-2">Placement</h3>
                <p className="text-gray-300">
                  Position primary actions on the right in forms and dialogs, following the natural reading flow
                  from information to action.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Advanced Button Examples */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Advanced Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Dropdown Button</h3>
              <div className="mb-6">
                <div className="relative inline-block">
                  <Button className="inline-flex items-center" onClick={() => {}}>
                    <span>Filter</span>
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                  {/* Dropdown menu would appear here */}
                </div>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<Button className="inline-flex items-center">
  <span>Filter</span>
  <ChevronDown className="ml-2 h-4 w-4" />
</Button>`}
                </pre>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-medium mb-4">Button Group</h3>
              <div className="mb-6">
                <div className="inline-flex rounded-md shadow-sm">
                  <Button 
                    className="rounded-r-none border-r-0" 
                    variant="outline"
                  >
                    Day
                  </Button>
                  <Button 
                    className="rounded-none border-r-0" 
                    variant="outline"
                  >
                    Week
                  </Button>
                  <Button 
                    className="rounded-l-none" 
                    variant="outline"
                  >
                    Month
                  </Button>
                </div>
              </div>
              <div className="bg-gray-900 p-4 rounded-md">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  {`<div className="inline-flex rounded-md shadow-sm">
  <Button className="rounded-r-none border-r-0" variant="outline">
    Day
  </Button>
  <Button className="rounded-none border-r-0" variant="outline">
    Week
  </Button>
  <Button className="rounded-l-none" variant="outline">
    Month
  </Button>
</div>`}
                </pre>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ButtonsPage;
