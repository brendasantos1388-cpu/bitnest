import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, TrendingUp, Calculator, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useWallet } from "@/hooks/useWallet";
import { useLocation } from "wouter";
import { VIP_HISTORY_SIMULATION } from "@/lib/constants";
import VipCalculator from "@/components/VipCalculator";

export default function VipDashboard() {
  const [, navigate] = useLocation();
  const { user } = useWallet();
  const [showCalculator, setShowCalculator] = useState(false);

  const { data: userData } = useQuery({
    queryKey: ["/api/user", user?.walletAddress],
    enabled: !!user?.walletAddress,
  });

  if (!user?.isVerified) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-bitnest-dark-900 text-white">
      {/* Header */}
      <header className="bg-bitnest-dark-800 px-4 py-4 flex items-center justify-between" data-testid="vip-header">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate("/")}
            data-testid="button-back-home"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold gradient-text">VIP Dashboard</h1>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Connected</p>
          <p className="text-sm font-mono">{user.walletAddress?.slice(0, 6)}...{user.walletAddress?.slice(-4)}</p>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* VIP Status */}
        <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="vip-status-card">
          <CardHeader>
            <CardTitle className="gradient-text flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              VIP Investment System
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center space-y-2">
              <p className="text-lg font-semibold">Security-Cleared Investors Only</p>
              <p className="text-xl font-bold gradient-text">Protect. Earn. Win Big.</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-bitnest-dark-700 rounded-lg p-3">
                <p className="text-2xl font-bold text-green-400">12%</p>
                <p className="text-xs text-gray-400">Daily Return (1 Day)</p>
              </div>
              <div className="bg-bitnest-dark-700 rounded-lg p-3">
                <p className="text-2xl font-bold text-green-400">13%</p>
                <p className="text-xs text-gray-400">Daily Return (7 Days)</p>
              </div>
              <div className="bg-bitnest-dark-700 rounded-lg p-3">
                <p className="text-2xl font-bold text-green-400">15%</p>
                <p className="text-xs text-gray-400">Daily Return (28 Days)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Investment Calculator */}
        <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="calculator-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calculator className="w-5 h-5 mr-2" />
              Investment Calculator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button
              onClick={() => setShowCalculator(true)}
              className="w-full gradient-bg text-black py-3 font-semibold"
              data-testid="button-open-calculator"
            >
              Calculate Returns
            </Button>
          </CardContent>
        </Card>

        {/* VIP History Simulation */}
        <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="vip-history-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Recent VIP Investors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {VIP_HISTORY_SIMULATION.slice(0, 5).map((investor, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-bitnest-dark-700 rounded-lg" data-testid={`investor-${index}`}>
                  <div className="flex items-center space-x-3">
                    <span>{investor.country}</span>
                    <span className="font-medium">{investor.name}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-400">{investor.amount}</p>
                    <p className="text-xs text-gray-400">{investor.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* My Investments */}
        {userData?.investments && userData.investments.length > 0 && (
          <Card className="bg-bitnest-dark-800 border-gray-700" data-testid="my-investments-card">
            <CardHeader>
              <CardTitle>My Investments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {userData.investments.map((investment: any, index: number) => (
                  <div key={index} className="p-3 bg-bitnest-dark-700 rounded-lg" data-testid={`my-investment-${index}`}>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{investment.amount} BNB</p>
                        <p className="text-sm text-gray-400">{investment.duration} days @ {investment.dailyReturn}% daily</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium capitalize">{investment.status}</p>
                        <p className="text-xs text-gray-400">{new Date(investment.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Minimum Investment Notice */}
        <div className="text-center p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg" data-testid="minimum-notice">
          <p className="text-yellow-300 font-semibold">Minimum Investment: $500 USD</p>
          <p className="text-yellow-200 text-sm mt-1">All investments are processed in BNB equivalent</p>
        </div>
      </main>

      {showCalculator && (
        <VipCalculator onClose={() => setShowCalculator(false)} />
      )}
    </div>
  );
}
