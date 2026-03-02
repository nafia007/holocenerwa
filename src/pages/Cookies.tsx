import React from 'react';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const CookiesPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      <SEOHead 
        title="Cookie Policy | Real World Asset Platform"
        description="Learn about how we use cookies on our platform to enhance your experience and provide better services."
      />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Cookie Policy
            </h1>
            <p className="text-xl text-muted-foreground">
              Last updated: January 2024
            </p>
          </header>

          <div className="space-y-8">
            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle>What Are Cookies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our platform.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle>Types of Cookies We Use</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Essential Cookies</h3>
                  <p className="text-muted-foreground">
                    These cookies are necessary for the website to function properly. They enable basic functions like page navigation, secure areas access, and remember your login status.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Analytics Cookies</h3>
                  <p className="text-muted-foreground">
                    We use analytics cookies to understand how visitors interact with our website. This helps us improve our platform and provide better services.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Functional Cookies</h3>
                  <p className="text-muted-foreground">
                    These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-primary">Marketing Cookies</h3>
                  <p className="text-muted-foreground">
                    These cookies track your browsing habits to enable us to show advertising which is more likely to be of interest to you.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle>Third-Party Cookies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  We may also use third-party cookies from trusted partners to provide additional functionality:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Google Analytics for website usage analytics</li>
                  <li>Social media platforms for sharing functionality</li>
                  <li>Payment processors for secure transactions</li>
                  <li>Customer support tools for better assistance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle>Managing Cookies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  You can control and manage cookies in several ways:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Browser settings: Most browsers allow you to refuse cookies or alert you when cookies are being sent</li>
                  <li>Cookie preferences: You can manage your cookie preferences through our cookie banner</li>
                  <li>Opt-out tools: You can opt out of targeted advertising through industry opt-out pages</li>
                </ul>
                <p className="mt-4">
                  Please note that disabling certain cookies may affect the functionality of our website.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle>Data Retention</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Different types of cookies are stored for different periods:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
                  <li>Session cookies: Deleted when you close your browser</li>
                  <li>Persistent cookies: Stored for a predetermined period (typically 30 days to 2 years)</li>
                  <li>Analytics cookies: Usually stored for up to 26 months</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle>Updates to This Policy</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any significant changes by posting the new policy on this page.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card border-border">
              <CardHeader>
                <CardTitle>Contact Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  If you have any questions about our use of cookies, please contact us at:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p>Email: privacy@tokenizeplatform.com</p>
                  <p>Address: 123 Blockchain Street, Crypto City, CC 12345</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiesPolicy;