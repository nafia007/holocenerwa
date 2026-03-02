
import React from 'react';
import { useThirdweb } from '@/context/ThirdwebProvider';
import { useAuth } from '@/context/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, ExternalLink, Copy, Check, Link, User, Mail } from 'lucide-react';

export function UserProfile() {
  const { address, isConnected, disconnect, linkWalletToProfile } = useThirdweb();
  const { user, signOut } = useAuth();
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = () => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!user) {
    return null;
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-gray-900 border-gray-800 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="text-blue-500" /> Your Profile
        </CardTitle>
        <CardDescription className="text-gray-400">
          Manage your account and wallet
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-gray-400">Account Information</div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-3 bg-gray-800 rounded-md">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="text-sm truncate flex-1">{user.email}</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-gray-800 rounded-md">
              <User className="h-4 w-4 text-gray-400" />
              <span className="text-sm truncate flex-1">
                {user.user_metadata?.username || 'No username set'}
              </span>
            </div>
          </div>
        </div>

        {isConnected && address && (
          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-400">Connected Wallet</div>
            <div className="flex items-center gap-2 p-3 bg-gray-800 rounded-md">
              <span className="text-sm font-mono truncate flex-1">
                {address}
              </span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={copyToClipboard} 
                className="hover:bg-gray-700"
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                className="hover:bg-gray-700"
                onClick={() => window.open(`https://polygonscan.com/address/${address}`, '_blank')}
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {!isConnected && (
          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-400">Wallet Status</div>
            <div className="flex items-center gap-2 p-3 bg-yellow-900/20 rounded-md">
              <span className="text-yellow-400">No wallet connected</span>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        {isConnected && (
          <Button 
            onClick={linkWalletToProfile} 
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            <Link className="mr-2 h-4 w-4" />
            Link Wallet to Profile
          </Button>
        )}
        {isConnected && (
          <Button 
            variant="outline" 
            className="w-full border-gray-700 text-gray-300 hover:bg-gray-800" 
            onClick={disconnect}
          >
            Disconnect Wallet
          </Button>
        )}
        <Button 
          variant="outline" 
          className="w-full border-gray-700 text-gray-300 hover:bg-gray-800" 
          onClick={signOut}
        >
          Sign Out
        </Button>
      </CardFooter>
    </Card>
  );
}
