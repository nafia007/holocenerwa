
import React from 'react';
import SEOHead from "@/components/SEOHead";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Terms of Service"
        description="Read the terms and conditions for using HoloceneRWA's tokenization platform."
      />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        
        <div className="prose prose-lg max-w-none space-y-8">
          <div>
            <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using HoloceneRWA's platform, you accept and agree to be bound by
              the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Use License</h2>
            <p>
              Permission is granted to temporarily use HoloceneRWA's platform for personal,
              non-commercial transitory viewing only. This is the grant of a license, not a
              transfer of title.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Investment Risks</h2>
            <p>
              All investments carry risk. Past performance does not guarantee future results.
              You should carefully consider your investment objectives and risk tolerance before
              investing in any tokenized assets.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. User Responsibilities</h2>
            <p>
              Users are responsible for maintaining the confidentiality of their account
              information and for all activities that occur under their account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Compliance</h2>
            <p>
              Users must comply with all applicable laws and regulations, including but not
              limited to securities laws and anti-money laundering requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Contact Information</h2>
            <p>
              For questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:legal@holocenerwa.com" className="text-primary hover:underline">
                legal@holocenerwa.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
