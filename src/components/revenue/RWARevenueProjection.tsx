import React, { useState } from 'react';
import { DollarSign, TrendingUp, FileText, Building2, Film, Package, Globe, Landmark } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

export default function RWARevenueProjection() {
  const [filters, setFilters] = useState({
    realEstate: true,
    filmIP: true,
    commodities: true,
    sovereignStablecoins: true,
    kyc: true
  });

  const [projections, setProjections] = useState({
    realEstate: {
      year1: { assets: 18, avgValue: 12000000, mintingFee: 2.5, secondarySalesFee: 1.5, monthlyTrades: 25, legalFee: 81000 },
      year2: { assets: 80, avgValue: 18000000, mintingFee: 2.0, secondarySalesFee: 1.5, monthlyTrades: 120, legalFee: 81000 },
      year3: { assets: 200, avgValue: 25000000, mintingFee: 1.75, secondarySalesFee: 1.5, monthlyTrades: 350, legalFee: 81000 }
    },
    filmIP: {
      year1: { assets: 12, avgValue: 8000000, mintingFee: 3.5, secondarySalesFee: 2.0, monthlyTrades: 15, legalFee: 108000 },
      year2: { assets: 50, avgValue: 12000000, mintingFee: 3.0, secondarySalesFee: 2.0, monthlyTrades: 80, legalFee: 108000 },
      year3: { assets: 130, avgValue: 18000000, mintingFee: 2.5, secondarySalesFee: 2.0, monthlyTrades: 250, legalFee: 108000 }
    },
    commodities: {
      year1: { assets: 8, avgValue: 6000000, mintingFee: 2.0, secondarySalesFee: 1.0, monthlyTrades: 12, legalFee: 54000 },
      year2: { assets: 35, avgValue: 10000000, mintingFee: 1.5, secondarySalesFee: 1.0, monthlyTrades: 70, legalFee: 54000 },
      year3: { assets: 90, avgValue: 15000000, mintingFee: 1.25, secondarySalesFee: 1.0, monthlyTrades: 200, legalFee: 54000 }
    },
    sovereignStablecoins: {
      year1: { countries: 2, avgBackingValue: 500000000, mintingFee: 0.5, monthlyTransactions: 5000, transactionFee: 0.1, setupFee: 5000000 },
      year2: { countries: 5, avgBackingValue: 800000000, mintingFee: 0.4, monthlyTransactions: 25000, transactionFee: 0.1, setupFee: 5000000 },
      year3: { countries: 12, avgBackingValue: 1200000000, mintingFee: 0.35, monthlyTransactions: 80000, transactionFee: 0.1, setupFee: 5000000 }
    },
    shared: {
      year1: { kycUsers: 250, kycFee: 900 },
      year2: { kycUsers: 1200, kycFee: 900 },
      year3: { kycUsers: 3500, kycFee: 900 }
    }
  });

  const calculateAssetClassRevenue = (assetClass: 'realEstate' | 'filmIP' | 'commodities', year: number) => {
    const data = projections[assetClass][`year${year}` as 'year1' | 'year2' | 'year3'];
    
    const mintingRevenue = data.assets * data.avgValue * (data.mintingFee / 100);
    const secondarySalesRevenue = data.monthlyTrades * 12 * data.avgValue * (data.secondarySalesFee / 100);
    const legalRevenue = data.assets * data.legalFee;
    
    return {
      mintingRevenue,
      secondarySalesRevenue,
      legalRevenue,
      totalRevenue: mintingRevenue + secondarySalesRevenue + legalRevenue
    };
  };

  const calculateSovereignRevenue = (year: number) => {
    const data = projections.sovereignStablecoins[`year${year}` as 'year1' | 'year2' | 'year3'];
    
    const setupRevenue = data.countries * data.setupFee;
    const mintingRevenue = data.countries * data.avgBackingValue * (data.mintingFee / 100);
    const transactionRevenue = data.monthlyTransactions * 12 * 10000 * (data.transactionFee / 100);
    
    return {
      setupRevenue,
      mintingRevenue,
      transactionRevenue,
      totalRevenue: setupRevenue + mintingRevenue + transactionRevenue
    };
  };

  const calculateTotalRevenue = (year: number) => {
    const re = calculateAssetClassRevenue('realEstate', year);
    const film = calculateAssetClassRevenue('filmIP', year);
    const comm = calculateAssetClassRevenue('commodities', year);
    const sovereign = calculateSovereignRevenue(year);
    const shared = projections.shared[`year${year}` as 'year1' | 'year2' | 'year3'];
    const kycRevenue = shared.kycUsers * shared.kycFee;
    
    return {
      realEstate: re,
      filmIP: film,
      commodities: comm,
      sovereign: sovereign,
      kycRevenue,
      totalRevenue: 
        (filters.realEstate ? re.totalRevenue : 0) + 
        (filters.filmIP ? film.totalRevenue : 0) + 
        (filters.commodities ? comm.totalRevenue : 0) + 
        (filters.sovereignStablecoins ? sovereign.totalRevenue : 0) + 
        (filters.kyc ? kycRevenue : 0)
    };
  };

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const year1 = calculateTotalRevenue(1);
  const year2 = calculateTotalRevenue(2);
  const year3 = calculateTotalRevenue(3);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD',
      minimumFractionDigits: 0, 
      maximumFractionDigits: 0 
    }).format(value) + ' USDC';
  };

  // Prepare chart data
  const revenueOverTimeData = [
    {
      year: 'Year 1',
      realEstate: filters.realEstate ? year1.realEstate.totalRevenue : 0,
      filmIP: filters.filmIP ? year1.filmIP.totalRevenue : 0,
      commodities: filters.commodities ? year1.commodities.totalRevenue : 0,
      sovereign: filters.sovereignStablecoins ? year1.sovereign.totalRevenue : 0,
      kyc: filters.kyc ? year1.kycRevenue : 0,
      total: year1.totalRevenue
    },
    {
      year: 'Year 2',
      realEstate: filters.realEstate ? year2.realEstate.totalRevenue : 0,
      filmIP: filters.filmIP ? year2.filmIP.totalRevenue : 0,
      commodities: filters.commodities ? year2.commodities.totalRevenue : 0,
      sovereign: filters.sovereignStablecoins ? year2.sovereign.totalRevenue : 0,
      kyc: filters.kyc ? year2.kycRevenue : 0,
      total: year2.totalRevenue
    },
    {
      year: 'Year 3',
      realEstate: filters.realEstate ? year3.realEstate.totalRevenue : 0,
      filmIP: filters.filmIP ? year3.filmIP.totalRevenue : 0,
      commodities: filters.commodities ? year3.commodities.totalRevenue : 0,
      sovereign: filters.sovereignStablecoins ? year3.sovereign.totalRevenue : 0,
      kyc: filters.kyc ? year3.kycRevenue : 0,
      total: year3.totalRevenue
    }
  ];

  const assetClassComparisonData = [
    { name: 'Real Estate', year1: year1.realEstate.totalRevenue, year2: year2.realEstate.totalRevenue, year3: year3.realEstate.totalRevenue },
    { name: 'Film IP', year1: year1.filmIP.totalRevenue, year2: year2.filmIP.totalRevenue, year3: year3.filmIP.totalRevenue },
    { name: 'Commodities', year1: year1.commodities.totalRevenue, year2: year2.commodities.totalRevenue, year3: year3.commodities.totalRevenue },
    { name: 'Sovereign', year1: year1.sovereign.totalRevenue, year2: year2.sovereign.totalRevenue, year3: year3.sovereign.totalRevenue },
    { name: 'KYC', year1: year1.kycRevenue, year2: year2.kycRevenue, year3: year3.kycRevenue }
  ].filter(item => {
    if (item.name === 'Real Estate') return filters.realEstate;
    if (item.name === 'Film IP') return filters.filmIP;
    if (item.name === 'Commodities') return filters.commodities;
    if (item.name === 'Sovereign') return filters.sovereignStablecoins;
    if (item.name === 'KYC') return filters.kyc;
    return true;
  });

  const chartConfig = {
    realEstate: {
      label: "Real Estate",
      color: "hsl(var(--primary))",
    },
    filmIP: {
      label: "Film IP",
      color: "hsl(270, 70%, 50%)",
    },
    commodities: {
      label: "Commodities",
      color: "hsl(30, 80%, 50%)",
    },
    sovereign: {
      label: "Sovereign Coins",
      color: "hsl(150, 70%, 45%)",
    },
    kyc: {
      label: "KYC",
      color: "hsl(180, 60%, 50%)",
    },
    total: {
      label: "Total Revenue",
      color: "hsl(var(--accent))",
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">HoloceneRWA Multi-Asset Revenue Model</h1>
          <p className="text-muted-foreground text-lg">Real Estate • Film IP • Commodities • Sovereign Stablecoins</p>
          <p className="text-muted-foreground text-sm mt-2">Optimistic Growth Projection with Enhanced Secondary Market • All fees in USDC</p>
        </div>

        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-6 mb-8 shadow-2xl">
          <div className="flex items-start gap-4">
            <Landmark className="w-12 h-12 text-primary-foreground flex-shrink-0" />
            <div className="text-primary-foreground">
              <h3 className="text-xl font-bold mb-2">New Revenue Stream: Sovereign Stablecoin Platform</h3>
              <p className="text-primary-foreground/90 mb-3">
                Countries can mint stablecoins backed by their national assets (land, commodities, precious metals, oil reserves). 
                HoloceneRWA provides the tokenization infrastructure, compliance framework, and global trading platform.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-primary-foreground/10 rounded-lg p-3">
                  <div className="font-semibold">Year 1: 2 Countries</div>
                  <div className="text-primary-foreground/80">Early adopters, pilot programs</div>
                </div>
                <div className="bg-primary-foreground/10 rounded-lg p-3">
                  <div className="font-semibold">Year 2: 5 Countries</div>
                  <div className="text-primary-foreground/80">Regional expansion, proven model</div>
                </div>
                <div className="bg-primary-foreground/10 rounded-lg p-3">
                  <div className="font-semibold">Year 3: 12 Countries</div>
                  <div className="text-primary-foreground/80">Global adoption, network effects</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-2xl p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">Total Revenue Projection - Optimistic Scenario</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
              <div className="text-primary text-sm font-medium mb-2">Year 1 Revenue (USDC)</div>
              <div className="text-3xl font-bold text-foreground">{formatCurrency(year1.totalRevenue)}</div>
              <div className="text-xs text-muted-foreground mt-1">38 assets + 2 nations</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
              <div className="text-primary text-sm font-medium mb-2">Year 2 Revenue (USDC)</div>
              <div className="text-3xl font-bold text-foreground">{formatCurrency(year2.totalRevenue)}</div>
              <div className="text-xs text-muted-foreground mt-1">165 assets + 5 nations</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
              <div className="text-primary text-sm font-medium mb-2">Year 3 Revenue (USDC)</div>
              <div className="text-3xl font-bold text-foreground">{formatCurrency(year3.totalRevenue)}</div>
              <div className="text-xs text-muted-foreground mt-1">420 assets + 12 nations</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-center">
            <div className="text-primary-foreground/90 text-sm font-medium mb-2">3-Year Cumulative Revenue (USDC)</div>
            <div className="text-4xl font-bold text-primary-foreground">{formatCurrency(year1.totalRevenue + year2.totalRevenue + year3.totalRevenue)}</div>
            <div className="text-primary-foreground/80 text-sm mt-2">Enhanced with sovereign stablecoin infrastructure</div>
          </div>
        </div>

        {/* Revenue Growth Chart */}
        <div className="bg-card rounded-xl shadow-2xl p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            Revenue Growth Over Time
          </h2>
          <div className="h-80">
            <ChartContainer config={chartConfig}>
              <LineChart data={revenueOverTimeData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="year" 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
                />
                <ChartTooltip 
                  content={<ChartTooltipContent 
                    formatter={(value) => `$${(Number(value) / 1000000).toFixed(2)}M USDC`}
                  />} 
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="hsl(var(--accent))" 
                  strokeWidth={3}
                  dot={{ fill: 'hsl(var(--accent))', r: 6 }}
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
              </LineChart>
            </ChartContainer>
          </div>
        </div>

        {/* Stacked Area Chart */}
        <div className="bg-card rounded-xl shadow-2xl p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-primary" />
            Revenue Composition by Asset Class
          </h2>
          <div className="h-96">
            <ChartContainer config={chartConfig}>
              <AreaChart data={revenueOverTimeData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="year" 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
                />
                <ChartTooltip 
                  content={<ChartTooltipContent 
                    formatter={(value) => `$${(Number(value) / 1000000).toFixed(2)}M USDC`}
                  />} 
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                {filters.realEstate && (
                  <Area 
                    type="monotone" 
                    dataKey="realEstate" 
                    stackId="1"
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                  />
                )}
                {filters.filmIP && (
                  <Area 
                    type="monotone" 
                    dataKey="filmIP" 
                    stackId="1"
                    stroke="hsl(270, 70%, 50%)" 
                    fill="hsl(270, 70%, 50%)"
                    fillOpacity={0.6}
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                  />
                )}
                {filters.commodities && (
                  <Area 
                    type="monotone" 
                    dataKey="commodities" 
                    stackId="1"
                    stroke="hsl(30, 80%, 50%)" 
                    fill="hsl(30, 80%, 50%)"
                    fillOpacity={0.6}
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                  />
                )}
                {filters.sovereignStablecoins && (
                  <Area 
                    type="monotone" 
                    dataKey="sovereign" 
                    stackId="1"
                    stroke="hsl(150, 70%, 45%)" 
                    fill="hsl(150, 70%, 45%)"
                    fillOpacity={0.6}
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                  />
                )}
                {filters.kyc && (
                  <Area 
                    type="monotone" 
                    dataKey="kyc" 
                    stackId="1"
                    stroke="hsl(180, 60%, 50%)" 
                    fill="hsl(180, 60%, 50%)"
                    fillOpacity={0.6}
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                  />
                )}
              </AreaChart>
            </ChartContainer>
          </div>
        </div>

        {/* Bar Chart Comparison */}
        <div className="bg-card rounded-xl shadow-2xl p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            Asset Class Revenue Comparison
          </h2>
          <div className="h-96">
            <ChartContainer config={chartConfig}>
              <BarChart data={assetClassComparisonData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis 
                  dataKey="name" 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
                />
                <ChartTooltip 
                  content={<ChartTooltipContent 
                    formatter={(value) => `$${(Number(value) / 1000000).toFixed(2)}M USDC`}
                  />} 
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar 
                  dataKey="year1" 
                  fill="hsl(var(--primary))" 
                  radius={[8, 8, 0, 0]}
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
                <Bar 
                  dataKey="year2" 
                  fill="hsl(var(--accent))" 
                  radius={[8, 8, 0, 0]}
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
                <Bar 
                  dataKey="year3" 
                  fill="hsl(150, 70%, 45%)" 
                  radius={[8, 8, 0, 0]}
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
              </BarChart>
            </ChartContainer>
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-2xl p-8 mb-8 border border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
            <h2 className="text-2xl font-bold text-foreground">Revenue Breakdown by Asset Class</h2>
            <div className="flex flex-wrap gap-4 items-center">
              <span className="text-sm font-medium text-muted-foreground">Filter by:</span>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="filter-real-estate" 
                  checked={filters.realEstate}
                  onCheckedChange={() => toggleFilter('realEstate')}
                />
                <Label htmlFor="filter-real-estate" className="text-sm cursor-pointer">Real Estate</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="filter-film" 
                  checked={filters.filmIP}
                  onCheckedChange={() => toggleFilter('filmIP')}
                />
                <Label htmlFor="filter-film" className="text-sm cursor-pointer">Film & IP</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="filter-commodities" 
                  checked={filters.commodities}
                  onCheckedChange={() => toggleFilter('commodities')}
                />
                <Label htmlFor="filter-commodities" className="text-sm cursor-pointer">Commodities</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="filter-sovereign" 
                  checked={filters.sovereignStablecoins}
                  onCheckedChange={() => toggleFilter('sovereignStablecoins')}
                />
                <Label htmlFor="filter-sovereign" className="text-sm cursor-pointer">Sovereign</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="filter-kyc" 
                  checked={filters.kyc}
                  onCheckedChange={() => toggleFilter('kyc')}
                />
                <Label htmlFor="filter-kyc" className="text-sm cursor-pointer">KYC</Label>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Asset Class</th>
                  <th className="text-right py-3 px-4 text-foreground font-semibold">Year 1 (USDC)</th>
                  <th className="text-right py-3 px-4 text-foreground font-semibold">Year 2 (USDC)</th>
                  <th className="text-right py-3 px-4 text-foreground font-semibold">Year 3 (USDC)</th>
                  <th className="text-right py-3 px-4 text-foreground font-semibold">3-Yr Total (USDC)</th>
                </tr>
              </thead>
              <tbody>
                {filters.realEstate && (
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Building2 className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">Real Estate</div>
                        <div className="text-xs text-muted-foreground">
                          {projections.realEstate.year1.assets} → {projections.realEstate.year2.assets} → {projections.realEstate.year3.assets} assets
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year1.realEstate.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year2.realEstate.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year3.realEstate.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-bold text-primary">
                    {formatCurrency(year1.realEstate.totalRevenue + year2.realEstate.totalRevenue + year3.realEstate.totalRevenue)}
                  </td>
                </tr>
                )}
                {filters.filmIP && (
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Film className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">Film & IP Rights</div>
                        <div className="text-xs text-muted-foreground">
                          {projections.filmIP.year1.assets} → {projections.filmIP.year2.assets} → {projections.filmIP.year3.assets} assets
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year1.filmIP.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year2.filmIP.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year3.filmIP.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-bold text-primary">
                    {formatCurrency(year1.filmIP.totalRevenue + year2.filmIP.totalRevenue + year3.filmIP.totalRevenue)}
                  </td>
                </tr>
                )}
                {filters.commodities && (
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">Commodities</div>
                        <div className="text-xs text-muted-foreground">
                          {projections.commodities.year1.assets} → {projections.commodities.year2.assets} → {projections.commodities.year3.assets} assets
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year1.commodities.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year2.commodities.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year3.commodities.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-bold text-primary">
                    {formatCurrency(year1.commodities.totalRevenue + year2.commodities.totalRevenue + year3.commodities.totalRevenue)}
                  </td>
                </tr>
                )}
                {filters.sovereignStablecoins && (
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">Sovereign Stablecoins</div>
                        <div className="text-xs text-muted-foreground">
                          {projections.sovereignStablecoins.year1.countries} → {projections.sovereignStablecoins.year2.countries} → {projections.sovereignStablecoins.year3.countries} countries
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year1.sovereign.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year2.sovereign.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year3.sovereign.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-bold text-primary">
                    {formatCurrency(year1.sovereign.totalRevenue + year2.sovereign.totalRevenue + year3.sovereign.totalRevenue)}
                  </td>
                </tr>
                )}
                {filters.kyc && (
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-medium text-foreground">KYC & Compliance</div>
                        <div className="text-xs text-muted-foreground">User onboarding fees (USDC)</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year1.kycRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year2.kycRevenue)}</td>
                  <td className="text-right py-4 px-4 font-semibold text-foreground">{formatCurrency(year3.kycRevenue)}</td>
                  <td className="text-right py-4 px-4 font-bold text-primary">
                    {formatCurrency(year1.kycRevenue + year2.kycRevenue + year3.kycRevenue)}
                  </td>
                </tr>
                )}
                <tr className="bg-muted font-bold text-lg">
                  <td className="py-4 px-4 text-foreground">Total Revenue (USDC)</td>
                  <td className="text-right py-4 px-4 text-foreground">{formatCurrency(year1.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 text-foreground">{formatCurrency(year2.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 text-foreground">{formatCurrency(year3.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 text-primary">
                    {formatCurrency(year1.totalRevenue + year2.totalRevenue + year3.totalRevenue)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-2xl p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">Revenue Streams Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-3 px-4 text-foreground font-semibold">Revenue Type</th>
                  <th className="text-right py-3 px-4 text-foreground font-semibold">Year 1 (USDC)</th>
                  <th className="text-right py-3 px-4 text-foreground font-semibold">Year 2 (USDC)</th>
                  <th className="text-right py-3 px-4 text-foreground font-semibold">Year 3 (USDC)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 font-medium text-foreground">Primary Minting Fees (USDC)</td>
                  <td className="text-right py-3 px-4 text-foreground">
                    {formatCurrency(year1.realEstate.mintingRevenue + year1.filmIP.mintingRevenue + year1.commodities.mintingRevenue + year1.sovereign.mintingRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-foreground">
                    {formatCurrency(year2.realEstate.mintingRevenue + year2.filmIP.mintingRevenue + year2.commodities.mintingRevenue + year2.sovereign.mintingRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-foreground">
                    {formatCurrency(year3.realEstate.mintingRevenue + year3.filmIP.mintingRevenue + year3.commodities.mintingRevenue + year3.sovereign.mintingRevenue)}
                  </td>
                </tr>
                <tr className="border-b border-border bg-primary/5">
                  <td className="py-3 px-4 font-medium text-foreground">Secondary Sales Fees (USDC - Enhanced)</td>
                  <td className="text-right py-3 px-4 text-primary font-semibold">
                    {formatCurrency(year1.realEstate.secondarySalesRevenue + year1.filmIP.secondarySalesRevenue + year1.commodities.secondarySalesRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-primary font-semibold">
                    {formatCurrency(year2.realEstate.secondarySalesRevenue + year2.filmIP.secondarySalesRevenue + year2.commodities.secondarySalesRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-primary font-semibold">
                    {formatCurrency(year3.realEstate.secondarySalesRevenue + year3.filmIP.secondarySalesRevenue + year3.commodities.secondarySalesRevenue)}
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 font-medium text-foreground">Legal & Documentation (USDC)</td>
                  <td className="text-right py-3 px-4 text-foreground">
                    {formatCurrency(year1.realEstate.legalRevenue + year1.filmIP.legalRevenue + year1.commodities.legalRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-foreground">
                    {formatCurrency(year2.realEstate.legalRevenue + year2.filmIP.legalRevenue + year2.commodities.legalRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-foreground">
                    {formatCurrency(year3.realEstate.legalRevenue + year3.filmIP.legalRevenue + year3.commodities.legalRevenue)}
                  </td>
                </tr>
                <tr className="border-b border-border bg-primary/5">
                  <td className="py-3 px-4 font-medium text-foreground">Sovereign Setup Fees (USDC)</td>
                  <td className="text-right py-3 px-4 text-primary font-semibold">
                    {formatCurrency(year1.sovereign.setupRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-primary font-semibold">
                    {formatCurrency(year2.sovereign.setupRevenue)}
                  </td>
                  <td className="text-right py-3 px-4 text-primary font-semibold">
                    {formatCurrency(year3.sovereign.setupRevenue)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            <p><strong>Note:</strong> All fees collected in USDC. Secondary sales fees range from 1-2% depending on asset class, creating recurring revenue from active trading markets.</p>
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-2xl p-8 mb-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">Sovereign Stablecoin Model Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Landmark className="w-5 h-5" />
                Asset Backing Examples
              </h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• <strong>Land & Real Estate:</strong> Government-owned properties</li>
                <li>• <strong>Commodities:</strong> Gold, diamonds, oil reserves</li>
                <li>• <strong>Agricultural:</strong> Grain reserves, farmland</li>
                <li>• <strong>Energy:</strong> Power generation assets, mines</li>
                <li>• <strong>Infrastructure:</strong> Toll roads, ports, airports</li>
              </ul>
            </div>
            <div className="bg-primary/10 rounded-lg p-6 border border-primary/20">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Revenue Streams (USDC)
              </h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• <strong>Setup Fee:</strong> $5M USDC per country (infrastructure)</li>
                <li>• <strong>Minting Fee:</strong> 0.35-0.5% of backing value (USDC)</li>
                <li>• <strong>Transaction Fee:</strong> 0.1% per transaction (USDC)</li>
                <li>• <strong>Compliance:</strong> Ongoing regulatory services (USDC)</li>
                <li>• <strong>Technical Support:</strong> 24/7 platform maintenance</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-2xl p-8 border border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">Key Metrics Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-foreground mb-2">Real Estate</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Asset values: $12M-$25M</li>
                <li>• Minting: 1.75-2.5% (USDC)</li>
                <li>• Secondary: 1.5% (USDC)</li>
                <li>• Legal: $81K USDC/asset</li>
              </ul>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-foreground mb-2">Film & IP</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Asset values: $8M-$18M</li>
                <li>• Minting: 2.5-3.5% (USDC)</li>
                <li>• Secondary: 2% (USDC)</li>
                <li>• Legal: $108K USDC/asset</li>
              </ul>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-foreground mb-2">Sovereign Coins</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Backing: $500M-$1.2B</li>
                <li>• Setup: $5M USDC/country</li>
                <li>• Minting: 0.35-0.5% (USDC)</li>
                <li>• Transactions: 0.1% (USDC)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
