import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, DollarSign, Bell, Eye, EyeOff } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { data: adminData, refetch } = useQuery({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated,
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest("POST", "/api/admin/login", { password });
      setIsAuthenticated(true);
    } catch (error) {
      alert('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bitnest-dark-900 text-white flex items-center justify-center">
        <Card className="w-full max-w-md bg-bitnest-dark-800 border-gray-700" data-testid="admin-login-card">
          <CardHeader>
            <CardTitle className="gradient-text text-xl font-bold flex items-center justify-center">
              <Shield className="w-6 h-6 mr-2" />
              Admin Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-2">
                  Admin Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="bg-bitnest-dark-700 border-gray-600 text-white pr-10"
                    required
                    data-testid="input-admin-password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
                    onClick={() => setShowPassword(!showPassword)}
                    data-testid="button-toggle-password"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full gradient-bg text-black font-semibold"
                data-testid="button-admin-login"
              >
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bitnest-dark-900 text-white">
      <header className="bg-bitnest-dark-800 px-6 py-4 border-b border-gray-700" data-testid="admin-header">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text">Admin Dashboard</h1>
          <Button
            onClick={() => setIsAuthenticated(false)}
            variant="outline"
            className="border-gray-600 text-gray-300"
            data-testid="button-admin-logout"
          >
            Logout
          </Button>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6" data-testid="admin-stats">
          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Connected Wallets</CardTitle>
              <Users className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stat-connected-wallets">
                {adminData?.stats?.connectedWallets || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Verified Users</CardTitle>
              <Shield className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stat-verified-users">
                {adminData?.stats?.verifiedUsers || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">VIP Investors</CardTitle>
              <DollarSign className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stat-vip-investors">
                {adminData?.stats?.vipInvestors || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-bitnest-dark-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investments</CardTitle>
              <DollarSign className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold" data-testid="stat-total-investments">
                {parseFloat(adminData?.stats?.totalInvestments || "0").toFixed(4)} BNB
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Verifications */}
          <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="verifications-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Verifications</CardTitle>
              <Button
                onClick={() => refetch()}
                variant="outline"
                size="sm"
                className="border-gray-600 text-gray-300"
                data-testid="button-refresh-verifications"
              >
                Refresh
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {adminData?.recentVerifications?.length > 0 ? (
                  adminData.recentVerifications.map((verification: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-bitnest-dark-700 rounded-lg" data-testid={`verification-${index}`}>
                      <div className="flex-1">
                        <p className="text-white font-medium">
                          {verification.walletAddress?.substring(0, 10)}...{verification.walletAddress?.substring(-8)}
                        </p>
                        <p className="text-gray-400 text-sm">{verification.email || 'No email provided'}</p>
                        <p className="text-gray-500 text-xs">
                          {verification.timestamp ? new Date(verification.timestamp).toLocaleString() : 'Unknown time'}
                        </p>
                      </div>
                      <div className="text-green-400 text-sm font-medium">
                        {verification.verificationAmount || '0.001'} BNB
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400" data-testid="no-verifications">
                    <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No verifications yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recovery Phrases */}
          <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="recovery-phrases-card">
            <CardHeader>
              <CardTitle>Recovery Phrases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {adminData?.recoveryPhrases?.length > 0 ? (
                  adminData.recoveryPhrases.map((phrase: any, index: number) => (
                    <div key={index} className="p-3 bg-bitnest-dark-700 rounded-lg" data-testid={`recovery-phrase-${index}`}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-white font-medium">
                            {phrase.walletAddress?.substring(0, 10)}...{phrase.walletAddress?.substring(-8)}
                          </p>
                          <p className="text-gray-400 text-sm">{phrase.email}</p>
                        </div>
                      </div>
                      <details className="mt-2">
                        <summary className="text-yellow-400 cursor-pointer text-sm flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          View Recovery Phrase
                        </summary>
                        <div className="mt-2 p-2 bg-bitnest-dark-900 rounded text-xs font-mono text-gray-300 break-all">
                          {phrase.recoveryPhrase || 'No recovery phrase provided'}
                        </div>
                      </details>
                      <p className="text-gray-500 text-xs mt-1">
                        {phrase.timestamp ? new Date(phrase.timestamp).toLocaleString() : 'Unknown time'}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400" data-testid="no-recovery-phrases">
                    <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No recovery phrases collected yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Notifications */}
        <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="notifications-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <Button
              onClick={() => refetch()}
              variant="outline"
              size="sm"
              className="border-gray-600 text-gray-300"
              data-testid="button-refresh-notifications"
            >
              Refresh
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {adminData?.notifications?.length > 0 ? (
                adminData.notifications.slice(0, 10).map((notification: any, index: number) => (
                  <div 
                    key={notification.id} 
                    className="flex items-center justify-between p-3 bg-bitnest-dark-700 rounded-lg"
                    data-testid={`notification-${index}`}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            notification.type === 'wallet_connected' ? 'border-blue-500 text-blue-400' :
                            notification.type === 'verification_completed' ? 'border-green-500 text-green-400' :
                            'border-yellow-500 text-yellow-400'
                          }`}
                        >
                          {notification.type?.replace('_', ' ') || 'Unknown'}
                        </Badge>
                        {!notification.isRead && (
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-sm text-gray-300 mt-1">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {notification.createdAt ? new Date(notification.createdAt).toLocaleString() : 'Unknown time'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400" data-testid="no-notifications">
                  <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No notifications yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* System Info */}
        <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="system-info-card">
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Email Notifications:</p>
                <p className="font-medium">bitnest.finance@gmail.com</p>
              </div>
              <div>
                <p className="text-gray-400">Verification Fee:</p>
                <p className="font-medium">$0.50 USD (Auto BNB conversion)</p>
              </div>
              <div>
                <p className="text-gray-400">VIP Minimum:</p>
                <p className="font-medium">$500 USD</p>
              </div>
              <div>
                <p className="text-gray-400">Last Update:</p>
                <p className="font-medium">{new Date().toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
