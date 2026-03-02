import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Building, CreditCard, Film, GalleryVertical, Lock, PieChart, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import AssetCard from "@/components/AssetCard";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import FeatureSection from "@/components/FeatureSection";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("notification_signups")
        .insert({ email: email.trim() });

      if (error) {
        if (error.code === "23505") {
          toast({
            title: "Already signed up!",
            description: "This email is already on our notification list.",
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "You're on the list!",
          description: "We'll notify you when we go live.",
        });
        setEmail("");
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return <div className="min-h-screen relative text-white">
      {/* Content overlay */}
      <div className="relative z-10 bg-background/10 backdrop-blur-sm">
      <HeroSection />
      
      
      <section className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Explore Asset Classes</h2>
        <Tabs defaultValue="film" className="w-full">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="film" className="flex items-center gap-2">
              <Film size={18} />
              <span>Film IP</span>
            </TabsTrigger>
            <TabsTrigger value="real-estate" className="flex items-center gap-2">
              <Building size={18} />
              <span>Real Estate</span>
            </TabsTrigger>
            <TabsTrigger value="art" className="flex items-center gap-2">
              <GalleryVertical size={18} />
              <span>Art</span>
            </TabsTrigger>
            <TabsTrigger value="commodities" className="flex items-center gap-2">
              <BarChart size={18} />
              <span>Commodities</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="film" className="text-center py-12">
            <div className="text-gray-400">
              <Film className="h-16 w-16 mx-auto mb-4 text-gray-600" />
              <p className="text-lg mb-2">No Film IP assets available</p>
              <p className="text-sm">Check back soon for new investment opportunities</p>
            </div>
          </TabsContent>
          
          <TabsContent value="real-estate" className="text-center py-12">
            <div className="text-gray-400">
              <Building className="h-16 w-16 mx-auto mb-4 text-gray-600" />
              <p className="text-lg mb-2">No Real Estate assets available</p>
              <p className="text-sm">Check back soon for new investment opportunities</p>
            </div>
          </TabsContent>
          
          <TabsContent value="art" className="text-center py-12">
            <div className="text-gray-400">
              <GalleryVertical className="h-16 w-16 mx-auto mb-4 text-gray-600" />
              <p className="text-lg mb-2">No Art assets available</p>
              <p className="text-sm">Check back soon for new investment opportunities</p>
            </div>
          </TabsContent>
          
          <TabsContent value="commodities" className="text-center py-12">
            <div className="text-gray-400">
              <BarChart className="h-16 w-16 mx-auto mb-4 text-gray-600" />
              <p className="text-lg mb-2">No Commodities assets available</p>
              <p className="text-sm">Check back soon for new investment opportunities</p>
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="text-center mt-8">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link to="/marketplace">View All Assets</Link>
          </Button>
        </div>
      </section>
      
      <FeatureSection />
      
      <section className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Platform</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <ShieldCheck className="h-10 w-10 text-blue-500 mb-4" />
              <CardTitle>Regulatory Compliant</CardTitle>
              <CardDescription className="text-gray-400">
                Built on ERC-3643 T-REX standard for full regulatory compliance across jurisdictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Our platform implements comprehensive KYC/AML procedures and investor accreditation verification to ensure all transactions meet regulatory requirements.</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Learn About Compliance</Button>
            </CardFooter>
          </Card>
          
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <PieChart className="h-10 w-10 text-blue-500 mb-4" />
              <CardTitle>Fractional Ownership</CardTitle>
              <CardDescription className="text-gray-400">
                Access previously illiquid high-value assets through fractional investment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Our tokenization technology allows investors to own a fraction of premium assets, democratizing access to investment opportunities previously available only to institutions.</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">How It Works</Button>
            </CardFooter>
          </Card>
          
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CreditCard className="h-10 w-10 text-blue-500 mb-4" />
              <CardTitle>Seamless Liquidity</CardTitle>
              <CardDescription className="text-gray-400">
                Trade tokenized assets with our advanced order matching engine
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">Our marketplace provides unprecedented liquidity for traditionally illiquid assets through our proprietary order matching engine and secondary market connections.</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Trading Features</Button>
            </CardFooter>
          </Card>
        </div>
      </section>
      
      <section className="bg-blue-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">We're Launching Soon!</h2>
          <p className="text-xl text-blue-100 mb-4 max-w-2xl mx-auto">
            Sign up to get notified when we go live and be the first to access exclusive investment opportunities.
          </p>
          <form onSubmit={handleNotifySubmit} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto mt-8">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Button size="lg" type="submit" disabled={isSubmitting} className="bg-white text-blue-900 hover:bg-gray-200">
              {isSubmitting ? "Submitting..." : "Notify Me"}
            </Button>
          </form>
          <p className="text-sm text-blue-200 mt-4">We respect your privacy. Unsubscribe anytime.</p>
        </div>
      </section>
      </div>
    </div>;
};
export default Index;