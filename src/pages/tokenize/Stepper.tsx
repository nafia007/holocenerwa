
import React from "react";

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-center mb-10">
      {steps.map((label, i) => (
        <div key={i} className="flex items-center">
          <div className={`w-8 h-8 flex items-center justify-center rounded-full border-2 transition-all
            ${i === currentStep
              ? "border-purple-500 bg-purple-600 text-white"
              : i < currentStep
                ? "border-green-500 bg-green-500 text-white"
                : "border-gray-500 bg-gray-800 text-gray-200"
            }
          `}>
            {i + 1}
          </div>
          <span className={`ml-2 mr-4 text-base ${i === currentStep || i < currentStep ? "text-white" : "text-gray-400"}`}>{label}</span>
          {i < steps.length - 1 && (
            <div className={`h-0.5 w-10 ${i < currentStep ? "bg-green-500" : "bg-gray-500"} transition-all`} />
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
