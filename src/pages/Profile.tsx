import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useThirdweb } from '@/context/ThirdwebProvider';
import { useAuth } from '@/context/AuthProvider';
import { Button } from '@/components/ui/button';
import { UserProfile } from '@/components/UserProfile';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Settings, Wallet, History, Star, ChevronLeft, FileText } from 'lucide-react';

const Profile = () => {
  const { isConnected, address } = useThirdweb();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Redirect to auth if not logged in
  if (!user) {
    navigate('/auth');
    return null;
  }

  const userInitials = user.email ? user.email.substring(0, 2).toUpperCase() : "??";

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 py-12">
      <div className="container mx-auto px-4">
        <Button 
          variant="outline" 
          className="mb-6 border-gray-700 text-gray-300 hover:bg-gray-800"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        
        <div className="mb-8 flex items-center gap-4">
          <Avatar className="h-16 w-16 border-2 border-blue-500">
            <AvatarFallback className="bg-blue-900 text-lg">{userInitials}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold text-white">Your Profile</h1>
            <p className="text-gray-400">Manage your account and preferences</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <UserProfile />
          </div>

          <div className="lg:col-span-2">
            <Card className="bg-gray-900 border-gray-800 text-white">
              <CardHeader>
                <CardTitle className="text-xl font-bold">Account Management</CardTitle>
              </CardHeader>
              
              <CardContent>
                <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
                  <TabsList className="bg-gray-800 grid grid-cols-4">
                    <TabsTrigger value="overview" className="data-[state=active]:bg-blue-700 data-[state=active]:text-white">Overview</TabsTrigger>
                    <TabsTrigger value="security" className="data-[state=active]:bg-blue-700 data-[state=active]:text-white">Security</TabsTrigger>
                    <TabsTrigger value="kyc" className="data-[state=active]:bg-blue-700 data-[state=active]:text-white">KYC</TabsTrigger>
                    <TabsTrigger value="history" className="data-[state=active]:bg-blue-700 data-[state=active]:text-white">History</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6 mt-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                        <Wallet className="h-5 w-5 text-blue-400" />
                        Wallet Summary
                      </h3>
                      <div className="bg-gray-800 p-4 rounded-md">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-gray-400 text-sm">Wallet Status</p>
                            <p className="text-xl font-bold text-white">
                              {isConnected ? "Connected" : "Not Connected"}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Assets</p>
                            <p className="text-xl font-bold text-white">
                              {isConnected ? "3" : "0"}
                            </p>
                          </div>
                        </div>
                        {address && (
                          <div className="mt-4 pt-4 border-t border-gray-700">
                            <p className="text-gray-400 text-sm">Connected Address</p>
                            <p className="text-sm font-mono text-blue-400 break-all">{address}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <Separator className="bg-gray-800" />

                    <div>
                      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                        <Star className="h-5 w-5 text-blue-400" />
                        Featured Assets
                      </h3>
                      {isConnected ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Card className="bg-gray-800 border-gray-700">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">Real Estate Token</CardTitle>
                              <CardDescription className="text-gray-400">Commercial Property</CardDescription>
                            </CardHeader>
                            <CardContent className="pb-2">
                              <p className="text-lg font-bold">$6,400.00</p>
                              <p className="text-sm text-gray-400">3.2 REST</p>
                            </CardContent>
                          </Card>
                          <Card className="bg-gray-800 border-gray-700">
                            <CardHeader className="pb-2">
                              <CardTitle className="text-base">Film IP Token</CardTitle>
                              <CardDescription className="text-gray-400">Media Rights</CardDescription>
                            </CardHeader>
                            <CardContent className="pb-2">
                              <p className="text-lg font-bold">$1,250.00</p>
                              <p className="text-sm text-gray-400">12.5 FILM</p>
                            </CardContent>
                          </Card>
                        </div>
                      ) : (
                        <div className="bg-gray-800 p-4 rounded-md text-center">
                          <p className="text-gray-400">Connect your wallet to view assets</p>
                          <Button 
                            onClick={() => navigate('/wallet')} 
                            className="mt-2 bg-blue-600 hover:bg-blue-700"
                          >
                            Go to Wallet
                          </Button>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="security" className="space-y-6 mt-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                        <Shield className="h-5 w-5 text-blue-400" />
                        Security Settings
                      </h3>
                      <div className="bg-gray-800 p-4 rounded-md space-y-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">Two-factor Authentication</p>
                            <p className="text-sm text-gray-400">Add an extra layer of security to your account</p>
                          </div>
                          <Button variant="outline" className="border-blue-600 text-blue-400 hover:bg-blue-900/20">Enable</Button>
                        </div>
                        
                        <Separator className="bg-gray-700" />
                        
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">Connected Devices</p>
                            <p className="text-sm text-gray-400">Manage devices that have access to your account</p>
                          </div>
                          <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">Manage</Button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                        <Settings className="h-5 w-5 text-blue-400" />
                        Account Preferences
                      </h3>
                      <div className="bg-gray-800 p-4 rounded-md space-y-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">Email Notifications</p>
                            <p className="text-sm text-gray-400">Receive updates on your account activity</p>
                          </div>
                          <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">Configure</Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="kyc" className="space-y-6 mt-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-400" />
                        KYC Verification
                      </h3>
                      <div className="bg-gray-800 p-4 rounded-md space-y-4">
                        <div>
                          <p className="font-medium mb-2">Verify Your Identity</p>
                          <p className="text-sm text-gray-400 mb-4">
                            Complete the KYC (Know Your Customer) process to unlock full platform features and higher transaction limits.
                          </p>
                          <Button 
                            onClick={() => navigate('/kyc')} 
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            Start KYC Verification
                          </Button>
                        </div>
                        
                        <Separator className="bg-gray-700" />
                        
                        <div>
                          <p className="font-medium mb-2">Verification Status</p>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                            <span className="text-sm text-gray-400">Pending Verification</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            Your KYC submission is being reviewed. This typically takes 1-2 business days.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-2">Required Documents</h3>
                      <div className="bg-gray-800 p-4 rounded-md space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">Valid Government ID</p>
                            <p className="text-xs text-gray-400">Passport, Driver's License, or National ID</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">Proof of Address</p>
                            <p className="text-xs text-gray-400">Utility bill or bank statement (less than 3 months old)</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="h-5 w-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">Selfie Verification</p>
                            <p className="text-xs text-gray-400">Clear photo of yourself holding your ID</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="space-y-4 mt-6">
                    <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                      <History className="h-5 w-5 text-blue-400" />
                      Transaction History
                    </h3>
                    {isConnected ? (
                      <div className="bg-gray-800 rounded-md overflow-hidden">
                        <div className="p-4 border-b border-gray-700 flex justify-between">
                          <div>
                            <p className="font-medium">Purchase - Film IP Token</p>
                            <p className="text-sm text-gray-400">May 15, 2025</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">5.0 FILM</p>
                            <p className="text-sm text-green-400">Completed</p>
                          </div>
                        </div>
                        <div className="p-4 border-b border-gray-700 flex justify-between">
                          <div>
                            <p className="font-medium">Sale - Art Collection Token</p>
                            <p className="text-sm text-gray-400">May 12, 2025</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">2.5 ART</p>
                            <p className="text-sm text-green-400">Completed</p>
                          </div>
                        </div>
                        <div className="p-4 flex justify-between">
                          <div>
                            <p className="font-medium">Purchase - Real Estate Token</p>
                            <p className="text-sm text-gray-400">May 10, 2025</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">1.2 REST</p>
                            <p className="text-sm text-yellow-400">Pending</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-gray-800 p-4 rounded-md text-center">
                        <p className="text-gray-400">Connect your wallet to view transaction history</p>
                      </div>
                    )}
                    <div className="flex justify-center mt-4">
                      <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                        View More
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              
              <CardFooter>
                <p className="text-sm text-gray-400 w-full text-center pt-4">
                  Need help? Contact support at support@tokenize.example
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
