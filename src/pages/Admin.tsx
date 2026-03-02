import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer } from "recharts";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthProvider";
import { useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, Clock, Users, FileText, TrendingUp, Shield, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import AdvancedMintingPanel from "@/components/admin/AdvancedMintingPanel";
import ConfidentialContractsPanel from "@/components/admin/ConfidentialContractsPanel";

interface KYCSubmission {
  id: string;
  first_name: string;
  last_name: string;
  country: string;
  status: string;
  created_at: string;
  id_type: string;
}

interface TokenizationRequest {
  id: string;
  asset_name: string;
  asset_type: string;
  status: string;
  created_at: string;
  first_name: string;
  last_name: string;
  asset_value: number;
}

const AdminDashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [kycSubmissions, setKycSubmissions] = useState<KYCSubmission[]>([]);
  const [tokenRequests, setTokenRequests] = useState<TokenizationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(true);

  const chartConfig = {
    pending: { label: "Pending", color: "hsl(var(--warning))" },
    approved: { label: "Approved", color: "hsl(var(--success))" },
    rejected: { label: "Rejected", color: "hsl(var(--destructive))" },
  };

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/auth');
        return;
      }
      checkAdminRole();
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchData();
    }
  }, [isAdmin]);

  const checkAdminRole = async () => {
    if (!user) return;
    
    console.log('Checking admin role for user:', user.email, user.id);
    
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .maybeSingle();

      console.log('Admin role check result:', { data, error });

      if (error && error.code !== 'PGRST116') {
        console.error('Error checking admin role:', error);
        toast({
          title: "Error",
          description: "Failed to verify admin access.",
          variant: "destructive",
        });
        return;
      }

      const hasAdminRole = !!data;
      console.log('User has admin role:', hasAdminRole);
      setIsAdmin(hasAdminRole);
      
      if (!hasAdminRole) {
        console.log('User does not have admin role. User email:', user.email);
        toast({
          title: "Access Denied",
          description: "You don't have admin privileges. If you should have admin access, please contact support.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error checking admin role:', error);
    } finally {
      setCheckingAdmin(false);
    }
  };

  const fetchData = async () => {
    try {
      const [kycResponse, tokenResponse] = await Promise.all([
        supabase.from('kyc_submissions').select('*').order('created_at', { ascending: false }),
        supabase.from('tokenization_requests').select('*').order('created_at', { ascending: false })
      ]);

      if (kycResponse.data) setKycSubmissions(kycResponse.data);
      if (tokenResponse.data) setTokenRequests(tokenResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: "Error loading data",
        description: "Failed to load admin dashboard data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateKYCStatus = async (id: string, status: 'approved' | 'rejected', rejectionReason?: string) => {
    try {
      const { error } = await supabase
        .from('kyc_submissions')
        .update({
          status,
          reviewed_by: user?.id,
          reviewed_at: new Date().toISOString(),
          rejection_reason: rejectionReason || null,
        })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: `KYC ${status}`,
        description: `KYC submission has been ${status}.`,
      });
      
      fetchData();
    } catch (error) {
      console.error('Error updating KYC status:', error);
      toast({
        title: "Update failed",
        description: "Failed to update KYC status.",
        variant: "destructive",
      });
    }
  };

  const updateTokenStatus = async (id: string, status: 'approved' | 'rejected', rejectionReason?: string) => {
    try {
      const { error } = await supabase
        .from('tokenization_requests')
        .update({
          status,
          approved_at: status === 'approved' ? new Date().toISOString() : null,
          rejection_reason: rejectionReason || null,
        })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: `Request ${status}`,
        description: `Tokenization request has been ${status}. ${status === 'approved' ? 'The client will be notified to proceed with tokenization.' : ''}`,
      });
      
      fetchData();
    } catch (error) {
      console.error('Error updating token status:', error);
      toast({
        title: "Update failed",
        description: "Failed to update tokenization request status.",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
    };
    return <Badge className={colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800"}>{status}</Badge>;
  };

  const getChartData = <T extends { status: string }>(data: T[], type: 'kyc' | 'token') => {
    const statusCounts = data.reduce((acc: Record<string, number>, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(statusCounts).map(([status, count]) => ({
      name: status,
      value: count,
      fill: chartConfig[status as keyof typeof chartConfig]?.color || "hsl(var(--muted))",
    }));
  };

  const getActivityData = () => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return date.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const kycCount = kycSubmissions.filter(item => 
        item.created_at.split('T')[0] === date
      ).length;
      const tokenCount = tokenRequests.filter(item => 
        item.created_at.split('T')[0] === date
      ).length;

      return {
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        kyc: kycCount,
        tokens: tokenCount,
      };
    });
  };

  if (authLoading || checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading admin dashboard...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-96 text-center">
          <CardContent className="p-6">
            <Shield className="h-16 w-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Authentication Required</h2>
            <p className="text-gray-600 mb-4">You must be logged in to access the admin dashboard.</p>
            <Button onClick={() => navigate('/auth')}>
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-96 text-center">
          <CardContent className="p-6">
            <Shield className="h-16 w-16 mx-auto text-red-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-gray-600 mb-4">
              You don't have admin privileges to access this dashboard.
            </p>
            <div className="text-sm text-gray-500 mb-4">
              <p>Current user: {user.email}</p>
              <p>If you should have admin access with the email "nafiakocks76@gmail.com", 
              please try signing up (not signing in) with that email to create the admin account.</p>
            </div>
            <div className="space-y-2">
              <Button onClick={() => navigate('/auth?tab=signup')}>
                Sign Up as Admin
              </Button>
              <Button variant="outline" onClick={() => navigate('/')}>
                Return to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading admin dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin Dashboard - Review & Approval</h1>
        </div>

        {/* Production Notice */}
        <Alert className="bg-blue-50 border-blue-200">
          <AlertTriangle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-800">
            <strong>Production Mode:</strong> This dashboard is for review and approval only. 
            Direct tokenization is handled by clients through their secure channels after approval.
          </AlertDescription>
        </Alert>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total KYC</p>
                  <p className="text-2xl font-bold">{kycSubmissions.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Token Requests</p>
                  <p className="text-2xl font-bold">{tokenRequests.length}</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Reviews</p>
                  <p className="text-2xl font-bold">
                    {kycSubmissions.filter(k => k.status === 'pending').length + 
                     tokenRequests.filter(t => t.status === 'pending').length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Approved Today</p>
                  <p className="text-2xl font-bold">
                    {[...kycSubmissions, ...tokenRequests].filter(item => 
                      item.status === 'approved' && 
                      new Date(item.created_at).toDateString() === new Date().toDateString()
                    ).length}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>KYC Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={getChartData(kycSubmissions, 'kyc')}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {getChartData(kycSubmissions, 'kyc').map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Token Requests Status</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={getChartData(tokenRequests, 'token')}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {getChartData(tokenRequests, 'token').map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Daily Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={getActivityData()}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Line type="monotone" dataKey="kyc" stroke="hsl(var(--primary))" />
                    <Line type="monotone" dataKey="tokens" stroke="hsl(var(--secondary))" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Tables */}
        <Tabs defaultValue="kyc" className="space-y-4">
          <TabsList>
            <TabsTrigger value="kyc">KYC Submissions</TabsTrigger>
            <TabsTrigger value="tokens">Token Requests</TabsTrigger>
            <TabsTrigger value="minting">Advanced Minting</TabsTrigger>
            <TabsTrigger value="confidential">Confidential Contracts</TabsTrigger>
          </TabsList>

          <TabsContent value="kyc">
            <Card>
              <CardHeader>
                <CardTitle>KYC Submissions - Identity Verification</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Country</TableHead>
                      <TableHead>ID Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {kycSubmissions.map((submission) => (
                      <TableRow key={submission.id}>
                        <TableCell>{submission.first_name} {submission.last_name}</TableCell>
                        <TableCell>{submission.country}</TableCell>
                        <TableCell>{submission.id_type}</TableCell>
                        <TableCell>{getStatusBadge(submission.status)}</TableCell>
                        <TableCell>{new Date(submission.created_at).toLocaleDateString()}</TableCell>
                        <TableCell>
                          {submission.status === 'pending' && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateKYCStatus(submission.id, 'approved')}
                              >
                                <CheckCircle className="h-4 w-4" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateKYCStatus(submission.id, 'rejected', 'Manual review required')}
                              >
                                <XCircle className="h-4 w-4" />
                                Reject
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tokens">
            <Card>
              <CardHeader>
                <CardTitle>Tokenization Requests - Asset Review</CardTitle>
              </CardHeader>
              <CardContent>
                <Alert className="mb-4 bg-yellow-50 border-yellow-200">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    <strong>Review Only:</strong> Approval here authorizes clients to proceed with tokenization through their own secure processes. 
                    No direct tokenization occurs in this dashboard.
                  </AlertDescription>
                </Alert>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Applicant</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tokenRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>{request.asset_name}</TableCell>
                        <TableCell className="capitalize">{request.asset_type}</TableCell>
                        <TableCell>{request.first_name} {request.last_name}</TableCell>
                        <TableCell>${request.asset_value?.toLocaleString() || 'N/A'}</TableCell>
                        <TableCell>{getStatusBadge(request.status)}</TableCell>
                        <TableCell>{new Date(request.created_at).toLocaleDateString()}</TableCell>
                        <TableCell>
                          {request.status === 'pending' && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateTokenStatus(request.id, 'approved')}
                                title="Approve for client-side tokenization"
                              >
                                <CheckCircle className="h-4 w-4" />
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateTokenStatus(request.id, 'rejected', 'Asset validation failed')}
                              >
                                <XCircle className="h-4 w-4" />
                                Reject
                              </Button>
                            </div>
                          )}
                          {request.status === 'approved' && (
                            <Badge variant="outline" className="text-green-600">
                              Client Authorized
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="minting">
            <AdvancedMintingPanel />
          </TabsContent>

          <TabsContent value="confidential">
            <ConfidentialContractsPanel />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
