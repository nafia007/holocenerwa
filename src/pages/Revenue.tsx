import SEOHead from "@/components/SEOHead";
import Footer from "@/components/Footer";
import RWARevenueProjection from "@/components/revenue/RWARevenueProjection";

const Revenue = () => {
  return (
    <>
      <SEOHead 
        title="Business Model & Revenue | HoloceneRWA"
        description="Transparent revenue model for the HoloceneRWA tokenization platform. Learn about our fee structure and multi-asset revenue streams. All fees collected in USDC."
      />
      <div className="min-h-screen flex flex-col">
        <main className="flex-1">
          <RWARevenueProjection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Revenue;
