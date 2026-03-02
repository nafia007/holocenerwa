
import React from "react";
import KYCForm from "@/components/kyc/KYCForm";

const KYCPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="w-full max-w-2xl mx-auto py-10 px-2">
        <KYCForm />
      </div>
    </div>
  );
};

export default KYCPage;
