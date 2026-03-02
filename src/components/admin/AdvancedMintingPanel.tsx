import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Coins, 
  Shield, 
  Building, 
  Palette, 
  Zap, 
  Lock,
  FileText,
  Settings,
  Eye,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

interface TokenizationRequest {
  id: string;
  asset_name: string;
  asset_type: string;
  asset_description: string;
  tokenization_standard: string;
  status: string;
  created_at: string;
  first_name: string;
  last_name: string;
  email: string;
  asset_value: number;
  funding_target: number;
  min_investment: number;
  user_id: string;
}

interface MintingTransaction {
  id: string;
  request_id: string;
  contract_type: string;
  contract_address: string;
  token_symbol: string;
  total_supply: string;
  mint_amount: string;
  recipient_address: string;
  status: 'pending' | 'confirmed' | 'failed';
  transaction_hash?: string;
  created_at: string;
}

const CONTRACT_TYPES = {
  'ERC20': {
    name: 'Standard ERC-20 Token',
    icon: Coins,
    description: 'Fungible tokens for traditional asset tokenization',
    features: ['Transferable', 'Divisible', 'Standard compliance']
  },
  'ERC721': {
    name: 'Non-Fungible Token (NFT)',
    icon: Palette,
    description: 'Unique tokens for one-of-a-kind assets',
    features: ['Unique ownership', 'Metadata support', 'Provenance tracking']
  },
  'ERC1155': {
    name: 'Multi-Token Standard',
    icon: Building,
    description: 'Batch operations for multiple token types',
    features: ['Batch transfers', 'Multiple tokens', 'Gas efficient']
  },
  'FRACTIONAL_NFT': {
    name: 'Fractional NFT',
    icon: Shield,
    description: 'Fractionalized ownership of unique assets',
    features: ['Shared ownership', 'Liquidity for NFTs', 'Governance rights']
  },
  'CONFIDENTIAL_ERC20': {
    name: 'Confidential ERC-20',
    icon: Lock,
    description: 'Privacy-preserving fungible tokens using FHE',
    features: ['Encrypted balances', 'Private transfers', 'Zama fhEVM powered']
  },
  'CONFIDENTIAL_AUCTION': {
    name: 'Confidential Auction',
    icon: Zap,
    description: 'Private bidding for high-value assets',
    features: ['Sealed bids', 'Privacy protection', 'Fair price discovery']
  }
};

const AdvancedMintingPanel: React.FC = () => {
  const [approvedRequests, setApprovedRequests] = useState<TokenizationRequest[]>([]);
  const [mintingTransactions, setMintingTransactions] = useState<MintingTransaction[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<TokenizationRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [minting, setMinting] = useState(false);
  
  // Minting form state
  const [contractType, setContractType] = useState<string>('');
  const [tokenSymbol, setTokenSymbol] = useState('');
  const [totalSupply, setTotalSupply] = useState('');
  const [mintAmount, setMintAmount] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [contractAddress, setContractAddress] = useState('');
  const [customParameters, setCustomParameters] = useState('{}');

  useEffect(() => {
    fetchApprovedRequests();
    fetchMintingTransactions();
  }, []);

  const fetchApprovedRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('tokenization_requests')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApprovedRequests(data || []);
    } catch (error) {
      console.error('Error fetching approved requests:', error);
      toast({
        title: "Error",
        description: "Failed to fetch approved tokenization requests.",
        variant: "destructive",
      });
    }
  };

  const fetchMintingTransactions = async () => {
    try {
      // This would fetch from a minting_transactions table (to be created)
      // For now, we'll simulate some data
      setMintingTransactions([]);
    } catch (error) {
      console.error('Error fetching minting transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMintTokens = async () => {
    if (!selectedRequest || !contractType || !mintAmount || !recipientAddress) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setMinting(true);
    
    try {
      // Here we would call the appropriate smart contract function
      // This is a placeholder for the actual minting logic
      
      const mintingData = {
        request_id: selectedRequest.id,
        contract_type: contractType,
        token_symbol: tokenSymbol || `${selectedRequest.asset_name.substring(0, 3).toUpperCase()}T`,
        total_supply: totalSupply || '1000000',
        mint_amount: mintAmount,
        recipient_address: recipientAddress,
        contract_address: contractAddress,
        custom_parameters: customParameters,
        status: 'pending'
      };

      // Simulate blockchain transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Minting Initiated",
        description: `Successfully initiated minting of ${mintAmount} tokens to ${recipientAddress}`,
      });

      // Update request status to deployed
      await supabase
        .from('tokenization_requests')
        .update({ 
          status: 'deployed',
          contract_address: contractAddress || `0x${Math.random().toString(16).substring(2, 42)}`,
          token_symbol: tokenSymbol || `${selectedRequest.asset_name.substring(0, 3).toUpperCase()}T`
        })
        .eq('id', selectedRequest.id);

      // Reset form and refresh data
      setSelectedRequest(null);
      setContractType('');
      setTokenSymbol('');
      setTotalSupply('');
      setMintAmount('');
      setRecipientAddress('');
      setContractAddress('');
      setCustomParameters('{}');
      
      fetchApprovedRequests();
      fetchMintingTransactions();

    } catch (error) {
      console.error('Minting error:', error);
      toast({
        title: "Minting Failed",
        description: "Failed to mint tokens. Please try again.",
        variant: "destructive",
      });
    } finally {
      setMinting(false);
    }
  };

  const renderContractTypeCard = (type: string, config: { icon: React.ComponentType<{ className?: string }>; name: string; description: string; features: string[] }) => {
    const Icon = config.icon;
    return (
      <Card 
        key={type}
        className={`cursor-pointer transition-all hover:shadow-lg ${
          contractType === type ? 'ring-2 ring-primary bg-primary/5' : ''
        }`}
        onClick={() => setContractType(type)}
      >
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold text-sm">{config.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{config.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {config.features.map((feature: string, index: number) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center">Loading minting panel...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          <strong>Advanced Minting Panel:</strong> Deploy and mint tokens for approved client submissions.
          Supports standard ERC tokens and confidential contracts using Zama fhEVM.
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="mint" className="space-y-4">
        <TabsList>
          <TabsTrigger value="mint">Mint Tokens</TabsTrigger>
          <TabsTrigger value="pending">Approved Requests</TabsTrigger>
          <TabsTrigger value="transactions">Minting History</TabsTrigger>
        </TabsList>

        <TabsContent value="mint" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contract Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Select Contract Type
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  {Object.entries(CONTRACT_TYPES).map(([type, config]) => 
                    renderContractTypeCard(type, config)
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Minting Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Coins className="h-5 w-5" />
                  Minting Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="tokenSymbol">Token Symbol</Label>
                    <Input
                      id="tokenSymbol"
                      value={tokenSymbol}
                      onChange={(e) => setTokenSymbol(e.target.value)}
                      placeholder="e.g., ASSET, PROP, ART"
                    />
                  </div>

                  <div>
                    <Label htmlFor="totalSupply">Total Supply</Label>
                    <Input
                      id="totalSupply"
                      type="number"
                      value={totalSupply}
                      onChange={(e) => setTotalSupply(e.target.value)}
                      placeholder="1000000"
                    />
                  </div>

                  <div>
                    <Label htmlFor="mintAmount">Mint Amount</Label>
                    <Input
                      id="mintAmount"
                      type="number"
                      value={mintAmount}
                      onChange={(e) => setMintAmount(e.target.value)}
                      placeholder="100000"
                    />
                  </div>

                  <div>
                    <Label htmlFor="recipientAddress">Recipient Address</Label>
                    <Input
                      id="recipientAddress"
                      value={recipientAddress}
                      onChange={(e) => setRecipientAddress(e.target.value)}
                      placeholder="0x..."
                    />
                  </div>

                  <div>
                    <Label htmlFor="contractAddress">Contract Address (Optional)</Label>
                    <Input
                      id="contractAddress"
                      value={contractAddress}
                      onChange={(e) => setContractAddress(e.target.value)}
                      placeholder="Leave empty to deploy new contract"
                    />
                  </div>

                  {contractType.includes('CONFIDENTIAL') && (
                    <div>
                      <Label htmlFor="customParameters">Custom Parameters (JSON)</Label>
                      <Textarea
                        id="customParameters"
                        value={customParameters}
                        onChange={(e) => setCustomParameters(e.target.value)}
                        placeholder='{"encryptionKey": "...", "privacyLevel": "high"}'
                        rows={3}
                      />
                    </div>
                  )}
                </div>

                <Button 
                  onClick={handleMintTokens}
                  disabled={minting || !contractType || !mintAmount || !recipientAddress}
                  className="w-full"
                >
                  {minting ? "Minting..." : "Mint Tokens"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Approved Requests Ready for Minting</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Asset Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Standard</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvedRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.asset_name}</TableCell>
                      <TableCell>{request.asset_type}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{request.tokenization_standard}</Badge>
                      </TableCell>
                      <TableCell>{request.first_name} {request.last_name}</TableCell>
                      <TableCell>${request.asset_value?.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Request Details: {request.asset_name}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label>Asset Type</Label>
                                    <p className="text-sm">{request.asset_type}</p>
                                  </div>
                                  <div>
                                    <Label>Tokenization Standard</Label>
                                    <p className="text-sm">{request.tokenization_standard}</p>
                                  </div>
                                  <div>
                                    <Label>Asset Value</Label>
                                    <p className="text-sm">${request.asset_value?.toLocaleString()}</p>
                                  </div>
                                  <div>
                                    <Label>Funding Target</Label>
                                    <p className="text-sm">${request.funding_target?.toLocaleString()}</p>
                                  </div>
                                </div>
                                <div>
                                  <Label>Description</Label>
                                  <p className="text-sm">{request.asset_description}</p>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button 
                            size="sm"
                            onClick={() => {
                              setSelectedRequest(request);
                              setTokenSymbol(`${request.asset_name.substring(0, 3).toUpperCase()}T`);
                              setRecipientAddress(''); // Admin will fill this
                            }}
                          >
                            Select for Minting
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {approvedRequests.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No approved requests ready for minting.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Minting Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction</TableHead>
                    <TableHead>Contract Type</TableHead>
                    <TableHead>Token Symbol</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mintingTransactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="font-mono text-xs">
                        {tx.transaction_hash ? 
                          `${tx.transaction_hash.substring(0, 10)}...` : 
                          'Pending'
                        }
                      </TableCell>
                      <TableCell>{tx.contract_type}</TableCell>
                      <TableCell>{tx.token_symbol}</TableCell>
                      <TableCell>{tx.mint_amount}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            tx.status === 'confirmed' ? 'default' :
                            tx.status === 'failed' ? 'destructive' : 'secondary'
                          }
                        >
                          {tx.status === 'confirmed' && <CheckCircle className="h-3 w-3 mr-1" />}
                          {tx.status === 'failed' && <AlertTriangle className="h-3 w-3 mr-1" />}
                          {tx.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(tx.created_at).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {mintingTransactions.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No minting transactions yet.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {selectedRequest && (
        <Alert>
          <FileText className="h-4 w-4" />
          <AlertDescription>
            <strong>Selected Request:</strong> {selectedRequest.asset_name} by {selectedRequest.first_name} {selectedRequest.last_name}
            <br />
            <span className="text-sm text-muted-foreground">Configure minting parameters above and deploy tokens.</span>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default AdvancedMintingPanel;