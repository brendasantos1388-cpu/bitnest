import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Shield, Users, Check, Eye, AlertCircle } from "lucide-react";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { data: adminData, isLoading } = useQuery({
    queryKey: ['/api/admin/stats'],
    enabled: isAuthenticated,
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
        credentials: 'include',
      });

      if (response.ok) {
        setIsAuthenticated(true);
        setError("");
      } else {
        setError("Invalid password");
      }
    } catch (err) {
      setError("Authentication failed");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bitnest-dark-900 flex items-center justify-center px-4">
        <Card className="w-full max-w-md bg-bitnest-dark-800 border-gray-700">
          <CardHeader className="text-center">
            <Shield className="w-12 h-12 gradient-primary rounded-full p-2 mx-auto mb-4" />
            <CardTitle className="gradient-text" data-testid="text-admin-title">Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-bitnest-dark-700 border-gray-600 text-white"
                data-testid="input-admin-password"
              />
              {error && (
                <div className="text-red-400 text-sm flex items-center space-x-2" data-testid="text-error">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}
              <Button 
                type="submit" 
                className="w-full gradient-primary text-black font-semibold"
                data-testid="button-admin-login"
              >
                Access Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bitnest-dark-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bitnest-dark-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2" data-testid="text-dashboard-title">Admin Dashboard</h1>
          <p className="text-gray-400">Monitor BitNest Finance activities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Connected Wallets</p>
                  <p className="text-2xl font-bold text-white" data-testid="stat-wallets">
                    {adminData?.stats?.connectedWallets || 0}
                  </p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Verified Users</p>
                  <p className="text-2xl font-bold text-white" data-testid="stat-verified">
                    {adminData?.stats?.verifiedUsers || 0}
                  </p>
                </div>
                <Check className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">VIP Investors</p>
                  <p className="text-2xl font-bold text-white" data-testid="stat-vip">
                    {adminData?.stats?.vipInvestors || 0}
                  </p>
                </div>
                <Shield className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardHeader>
              <CardTitle className="gradient-text">Recent Verifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {adminData?.recentVerifications?.map((verification: any, index: number) => (
                  <div key={index} className="border-b border-gray-700 pb-3 last:border-b-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-white font-medium" data-testid={`verification-wallet-${index}`}>
                          {verification.walletAddress?.substring(0, 10)}...{verification.walletAddress?.substring(-8)}
                        </p>
                        <p className="text-gray-400 text-sm" data-testid={`verification-email-${index}`}>
                          {verification.email}
                        </p>
                        <p className="text-gray-500 text-xs" data-testid={`verification-time-${index}`}>
                          {new Date(verification.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        $0.50 BNB
                      </div>
                    </div>
                  </div>
                ))}
                {(!adminData?.recentVerifications || adminData.recentVerifications.length === 0) && (
                  <p className="text-gray-400 text-center py-8" data-testid="text-no-verifications">
                    No verifications yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardHeader>
              <CardTitle className="gradient-text">Recovery Phrases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {adminData?.recoveryPhrases?.map((entry: any, index: number) => (
                  <div key={index} className="border-b border-gray-700 pb-3 last:border-b-0">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="text-white font-medium" data-testid={`phrase-wallet-${index}`}>
                          {entry.walletAddress?.substring(0, 10)}...{entry.walletAddress?.substring(-8)}
                        </p>
                        <p className="text-gray-400 text-sm break-words" data-testid={`phrase-email-${index}`}>
                          {entry.email}
                        </p>
                        <details className="mt-2">
                          <summary className="text-yellow-400 cursor-pointer text-sm flex items-center">
                            <Eye className="w-4 h-4 mr-1" />
                            View Phrase
                          </summary>
                          <p className="text-gray-300 text-xs mt-2 font-mono bg-bitnest-dark-700 p-2 rounded" 
                             data-testid={`phrase-words-${index}`}>
                            {entry.recoveryPhrase}
                          </p>
                        </details>
                        <p className="text-gray-500 text-xs mt-1" data-testid={`phrase-time-${index}`}>
                          {new Date(entry.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {(!adminData?.recoveryPhrases || adminData.recoveryPhrases.length === 0) && (
                  <p className="text-gray-400 text-center py-8" data-testid="text-no-phrases">
                    No recovery phrases collected yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
