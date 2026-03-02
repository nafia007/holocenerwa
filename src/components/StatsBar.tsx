import { ArrowUpRight } from "lucide-react";
const StatsBar = () => {
  const stats = [{
    value: "$250M+",
    label: "Assets Under Tokenization",
    trend: "+12% this month"
  }, {
    value: "45+",
    label: "Countries Supported",
    trend: "Global compliance"
  }, {
    value: "24/7",
    label: "Market Operations",
    trend: "Continuous trading"
  }, {
    value: "99.9%",
    label: "Platform Uptime",
    trend: "Enterprise reliability"
  }];
  return <div className="bg-card py-8 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg bg-background/40 border border-border p-4">
              <div>
                <div className="text-2xl font-semibold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
              <div className="flex items-center text-xs text-primary">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                {stat.trend}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>;
};
export default StatsBar;