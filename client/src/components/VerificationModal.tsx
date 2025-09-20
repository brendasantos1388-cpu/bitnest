import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, DollarSign } from "lucide-react";
import { useBnbPrice } from "@/hooks/useBnbPrice";
import { useWallet } from "@/hooks/useWallet";
import { web3Service } from "@/lib/web3";
import { BITNEST_CONSTANTS } from "@/lib/constants";
import RecoveryPhraseModal from "./RecoveryPhraseModal";

interface Props {
  onClose: () => void;
}

export default function VerificationModal({ onClose }: Props) {
  const [showRecovery, setShowRecovery] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { data: bnbPriceData } = useBnbPrice();
  const { user, verifyWallet } = useWallet();

  const bnbPrice = (bnbPriceData as any)?.price || 300;
  const verificationFeeUSD = BITNEST_CONSTANTS.VERIFICATION_FEE_USD;
  const bnbAmount = (verificationFeeUSD / bnbPrice).toFixed(6);

  const handlePayVerification = async () => {
    if (!user?.walletAddress) return;

    setIsProcessing(true);
    try {
      // For demo purposes, we'll simulate a successful payment
      // In production, this would integrate with actual Web3 payment
      const mockTxHash = "0x" + Math.random().toString(16).substr(2, 64);
      
      await verifyWallet(user.walletAddress, mockTxHash, bnbAmount);
      setShowRecovery(true);
    } catch (error) {
      console.error('Verification payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (showRecovery) {
    return <RecoveryPhraseModal onClose={onClose} />;
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-bitnest-dark-800 border-gray-700 text-white" data-testid="verification-modal">
        <DialogHeader>
          <DialogTitle className="gradient-text text-xl font-bold">Wallet Verification</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Secure Your Wallet</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              A one-time verification fee is required to protect your wallet from unauthorized access and ensure maximum security.
            </p>
          </div>

          <div className="bg-bitnest-dark-700 rounded-lg p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Verification Fee:</span>
              <span className="font-semibold">${verificationFeeUSD} USD</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Amount in BNB:</span>
              <span className="font-semibold gradient-text">{bnbAmount} BNB</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">BNB Price:</span>
              <span className="text-gray-500">${bnbPrice.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-600 pt-3 mt-3">
              <div className="text-sm text-gray-400 mb-2">Payment Address:</div>
              <div className="bg-bitnest-dark-800 rounded p-2 text-xs font-mono break-all text-center">
                {BITNEST_CONSTANTS.PAYMENT_WALLET_ADDRESS}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              onClick={handlePayVerification}
              disabled={isProcessing}
              className="w-full gradient-bg text-black py-3 font-semibold"
              data-testid="button-pay-verification"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                `Pay ${bnbAmount} BNB for Verification`
              )}
            </Button>

            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              data-testid="button-cancel-verification"
            >
              Cancel
            </Button>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500">
              This fee is automatically deducted from your wallet balance
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
