
import React from "react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { BookHeart, ShieldCheck, Layers3, Coins, Gem, DollarSign, Vault, Percent } from "lucide-react";

type StandardOption = {
  value: string;
  label: string;
  icon: React.ReactNode;
  description?: string;
};

const STANDARD_OPTIONS: StandardOption[] = [
  {
    value: "erc721",
    label: "ERC-721 (NFT)",
    icon: <BookHeart className="w-5 h-5 text-indigo-400" />,
    description: "Unique asset—NFT."
  },
  {
    value: "erc1155",
    label: "ERC-1155 (Multi-Asset)",
    icon: <Layers3 className="w-5 h-5 text-teal-400" />,
    description: "Semi-fungible or batchable NFT."
  },
  {
    value: "erc20",
    label: "ERC-20 (Fungible)",
    icon: <Coins className="w-5 h-5 text-blue-400" />,
    description: "Fungible tokens—funds, shares, etc."
  },
  {
    value: "fractional-nft",
    label: "Fractional NFT",
    icon: <Percent className="w-5 h-5 text-purple-400" />,
    description: "Fractionalized ownership of unique assets."
  },
  {
    value: "stablecoin",
    label: "Stablecoin",
    icon: <DollarSign className="w-5 h-5 text-emerald-400" />,
    description: "Price-stable digital currency."
  },
  {
    value: "erc4626",
    label: "ERC-4626 (Vault)",
    icon: <Vault className="w-5 h-5 text-amber-400" />,
    description: "Tokenized yield-bearing vault."
  },
  {
    value: "erc3643",
    label: "ERC-3643 (T-REX)",
    icon: <ShieldCheck className="w-5 h-5 text-indigo-400" />,
    description: "Compliant security token."
  },
  {
    value: "erc1400",
    label: "ERC-1400",
    icon: <Gem className="w-5 h-5 text-pink-400" />,
    description: "Hybrid security with advanced compliance."
  }
];

interface TokenizationStandardSelectProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const TokenizationStandardSelect: React.FC<TokenizationStandardSelectProps> = ({ value, onChange, error }) => (
  <div>
    <label className="text-sm font-medium">Tokenization Standard *</label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={`bg-gray-700 border-gray-600 ${error ? "border-red-500" : ""}`}>
        <SelectValue placeholder="Choose standard" />
      </SelectTrigger>
      <SelectContent className="z-30 bg-gray-800 shadow-lg border border-purple-600/50">
        {STANDARD_OPTIONS.map(opt => (
            <SelectItem value={opt.value} key={opt.value} className="flex items-center gap-2 py-2 px-3">
              <span className="mr-2">{opt.icon}</span>
              <span>
                {opt.label}
                <span className="block text-xs text-gray-400">{opt.description}</span>
              </span>
            </SelectItem>
        ))}
      </SelectContent>
    </Select>
    {error && <div className="text-red-400 text-xs mt-1">{error}</div>}
  </div>
);

export const tokenizationStandardLabel = (val: string): string => {
  const found = STANDARD_OPTIONS.find(o => o.value === val);
  return found ? found.label : val;
};
export default TokenizationStandardSelect;
