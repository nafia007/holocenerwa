
import React from 'react';

const TokenizeStats = () => {
  const stats = [
    {
      value: "$2.5B+",
      label: "Assets Tokenized",
      description: "Total value of real-world assets successfully tokenized on our platform"
    },
    {
      value: "500+",
      label: "Successful Projects",
      description: "Assets successfully tokenized across various asset classes"
    },
    {
      value: "50+",
      label: "Countries Served",
      description: "Global reach with regulatory compliance in multiple jurisdictions"
    },
    {
      value: "99.9%",
      label: "Uptime",
      description: "Reliable platform infrastructure with enterprise-grade security"
    }
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Trusted by Asset Owners Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied clients who have successfully tokenized their assets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-xl font-semibold mb-2">
                {stat.label}
              </div>
              <p className="text-muted-foreground text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TokenizeStats;
