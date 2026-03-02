
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthProvider';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, Calendar, DollarSign, Building, AlertCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface TokenizationRequest {
  id: string;
  asset_name: string;
  asset_type: string;
  asset_value: number;
  status: 'pending' | 'approved' | 'rejected' | 'deployed';
  created_at: string;
  rejection_reason?: string;
  tokenization_standard: string;
  company?: string;
}

const MyRequests = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState<TokenizationRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }

    fetchRequests();
  }, [user, navigate]);

  const fetchRequests = async () => {
    try {
      console.log('Fetching tokenization requests for user:', user?.id);
      
      const { data, error } = await supabase
        .from('tokenization_requests')
        .select('id, asset_name, asset_type, asset_value, status, created_at, rejection_reason, tokenization_standard, company')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching requests:', error);
        toast({
          title: "Error loading requests",
          description: "Could not load your tokenization requests.",
          variant: "destructive",
        });
        return;
      }

      console.log('Fetched requests:', data);
      // Type assertion to ensure the status field matches our interface
      const typedData = data?.map(item => ({
        ...item,
        status: item.status as 'pending' | 'approved' | 'rejected' | 'deployed'
      })) || [];
      
      setRequests(typedData);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'approved': return 'bg-green-500';
      case 'rejected': return 'bg-red-500';
      case 'deployed': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center">
            <div className="text-white">Loading your requests...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 py-12">
      <div className="container mx-auto px-4">
        <Button 
          variant="outline" 
          className="mb-6 border-gray-700 text-gray-300 hover:bg-gray-800"
          onClick={() => navigate('/tokenize')}
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Tokenize
        </Button>
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">My Tokenization Requests</h1>
          <p className="text-gray-400">Track the status of your asset tokenization submissions</p>
        </div>

        {requests.length === 0 ? (
          <Card className="bg-gray-900 border-gray-800 text-white">
            <CardContent className="pt-6 text-center">
              <Building className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No requests yet</h3>
              <p className="text-gray-400 mb-4">You haven't submitted any tokenization requests.</p>
              <Button 
                onClick={() => navigate('/tokenize/submit')}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Submit Your First Asset
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((request) => (
              <Card key={request.id} className="bg-gray-900 border-gray-800 text-white">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{request.asset_name}</CardTitle>
                    <Badge className={`${getStatusColor(request.status)} text-white capitalize`}>
                      {request.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-400">
                    {request.asset_type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <DollarSign className="h-4 w-4" />
                    <span>${request.asset_value?.toLocaleString() || 'Not specified'}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(request.created_at).toLocaleDateString()}</span>
                  </div>

                  <div className="text-sm text-gray-300">
                    <strong>Standard:</strong> {request.tokenization_standard}
                  </div>

                  {request.company && (
                    <div className="text-sm text-gray-300">
                      <strong>Company:</strong> {request.company}
                    </div>
                  )}

                  {request.status === 'rejected' && request.rejection_reason && (
                    <div className="flex items-start gap-2 text-sm text-red-300 bg-red-900/20 p-3 rounded">
                      <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Rejection Reason:</strong>
                        <p className="mt-1">{request.rejection_reason}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRequests;
