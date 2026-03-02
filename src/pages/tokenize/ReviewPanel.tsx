
import React from "react";

interface ReviewPanelProps {
  formValues: Record<string, unknown>;
}

const fieldLabels: Record<string, string> = {
  firstName: "First Name",
  lastName: "Last Name",
  email: "Email",
  phone: "Phone Number",
  company: "Company/Organization",
  tokenizationStandard: "Tokenization Standard",
  assetType: "Asset Type",
  assetName: "Asset Name/Title",
  assetLocation: "Location",
  assetValue: "Estimated Value (USD)",
  assetDescription: "Asset Description",
  ownership: "Current Ownership Structure",
  tokenizationGoals: "Tokenization Goals",
  timeline: "Desired Timeline"
};

const normalizeValue = (key: string, value: unknown): string => {
  if (typeof value === "string" && value.trim() === "") return "—";
  if (value === null || value === undefined) return "—";
  return String(value);
};

const ReviewPanel: React.FC<ReviewPanelProps> = ({ formValues }) => (
  <div className="space-y-5">
    <h3 className="text-lg font-bold mb-2 text-purple-100 gradient-text">Review Submission</h3>
    <div className="bg-gradient-to-br from-gray-900/80 to-purple-950/60 rounded-lg p-7 glass-card border-purple-600/30 border-[1.5px] shadow-purple-glow transition-shadow">
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Object.entries(fieldLabels).map(([key, label]) => (
          <li key={key} className="pb-3 border-b border-gray-800/60 last:border-0">
            <span className="block text-xs uppercase tracking-wider font-bold text-purple-400">{label}</span>
            <span className="block text-lg font-mono text-white mt-1">{normalizeValue(key, formValues[key] as unknown)}</span>
          </li>
        ))}
      </ul>
    </div>
    <p className="text-gray-400 text-sm mt-4 text-center">Please verify that all information is correct before submitting.</p>
  </div>
);

export default ReviewPanel;

