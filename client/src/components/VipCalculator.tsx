import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, TrendingUp } from "lucide-react";
import { useBnbPrice } from "@/hooks/useBnbPrice";
import { useWallet } from "@/hooks/useWallet";
import { apiRequest } from "@/lib/queryClient";
import { BITNEST_CONSTANTS } from "@/lib/constants";

interface Props {
  onClose: () => void;
}

const ROI_RATES = BITNEST_CONSTANTS.ROI_RATES;

export default function VipCalculator({ onClose }: Props) {
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState<keyof typeof ROI_RATES | "">("");
  const [isInvesting, setIsInvesting] = useState(false);
  const { data: bnbPriceData } = useBnbPrice();
  const { user } = useWallet();

  const bnbPrice = bnbPriceData?.price || 300;
  const amountUSD = parseFloat(amount) || 0;
  const bnbAmount = (amountUSD / bnbPrice).toFixed(6);
  const dailyRate = duration ? ROI_RATES[duration] : 0;
  const dailyReturn = amountUSD * dailyRate;
  const totalReturn = duration ? dailyReturn * duration : 0;
  const totalValue = amountUSD + totalReturn;

  const handleInvest = async () => {
    if (!user?.id || !duration || amountUSD < BITNEST_CONSTANTS.VIP_MINIMUM_USD) return;

    setIsInvesting(true);
    try {
      await apiRequest("POST", "/api/vip/invest", {
        userId: user.id,
        amount: bnbAmount,
        duration: duration,
        dailyReturn: (dailyRate * 100).toFixed(2),
        status: "pending"
      });

      alert(`Investment created! ${bnbAmount} BNB for ${duration} days at ${(dailyRate * 100).toFixed(1)}% daily return.`);
      onClose();
    } catch (error) {
      console.error('Investment failed:', error);
      alert('Investment failed. Please try again.');
    } finally {
      setIsInvesting(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-bitnest-dark-800 border-gray-700 text-white max-w-lg" data-testid="vip-calculator-modal">
        <DialogHeader>
          <DialogTitle className="gradient-text text-xl font-bold flex items-center">
            <Calculator className="w-6 h-6 mr-2" />
            VIP Investment Calculator
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="amount" className="text-sm font-medium mb-2 block">
                Investment Amount (USD)
              </Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={`Enter amount (minimum $${BITNEST_CONSTANTS.VIP_MINIMUM_USD})`}
                className="bg-bitnest-dark-700 border-gray-600 text-white"
                min={BITNEST_CONSTANTS.VIP_MINIMUM_USD}
                data-testid="input-investment-amount"
              />
              {amountUSD > 0 && (
                <p className="text-sm text-gray-400 mt-1">
                  ≈ {bnbAmount} BNB (${bnbPrice.toFixed(2)} per BNB)
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="duration" className="text-sm font-medium mb-2 block">
                Investment Duration
              </Label>
              <Select value={duration.toString()} onValueChange={(value) => setDuration(parseInt(value) as keyof typeof ROI_RATES)}>
                <SelectTrigger className="bg-bitnest-dark-700 border-gray-600 text-white" data-testid="select-duration">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent className="bg-bitnest-dark-700 border-gray-600">
                  <SelectItem value="1">1 Day (12% daily)</SelectItem>
                  <SelectItem value="7">7 Days (13% daily)</SelectItem>
                  <SelectItem value="28">28 Days (15% daily)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {amountUSD > 0 && duration && (
            <div className="bg-bitnest-dark-700 rounded-lg p-4 space-y-3" data-testid="calculation-results">
              <div className="flex items-center justify-center mb-3">
                <TrendingUp className="w-5 h-5 text-green-400 mr-2" />
                <span className="font-semibold">Investment Summary</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400">Initial Investment:</p>
                  <p className="font-semibold">${amountUSD.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-400">Daily Return:</p>
                  <p className="font-semibold text-green-400">${dailyReturn.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-400">Total Return:</p>
                  <p className="font-semibold text-green-400">${totalReturn.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-400">Final Value:</p>
                  <p className="font-semibold text-green-400">${totalValue.toFixed(2)}</p>
                </div>
              </div>

              <div className="text-center pt-3 border-t border-gray-600">
                <p className="text-sm text-gray-400">
                  {(dailyRate * 100).toFixed(1)}% daily return for {duration} days
                </p>
                <p className="text-lg font-bold text-green-400">
                  +{((totalReturn / amountUSD) * 100).toFixed(1)}% total profit
                </p>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <Button
              onClick={handleInvest}
              disabled={isInvesting || amountUSD < BITNEST_CONSTANTS.VIP_MINIMUM_USD || !duration}
              className="w-full gradient-bg text-black py-3 font-semibold"
              data-testid="button-create-investment"
            >
              {isInvesting ? "Creating Investment..." : "Create Investment"}
            </Button>

            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              data-testid="button-close-calculator"
            >
              Close Calculator
            </Button>
          </div>

          {amountUSD > 0 && amountUSD < BITNEST_CONSTANTS.VIP_MINIMUM_USD && (
            <div className="text-center p-3 bg-red-900/20 border border-red-700 rounded-lg">
              <p className="text-red-300 text-sm">Minimum investment is ${BITNEST_CONSTANTS.VIP_MINIMUM_USD} USD</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
