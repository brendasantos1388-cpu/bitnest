import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import VerificationModal from "./VerificationModal";

interface Props {
  onClose: () => void;
}

export default function WalletConnectionModal({ onClose }: Props) {
  const [showVerification, setShowVerification] = useState(false);
  const { connectWallet, isConnecting } = useWallet();

  const handleConnectWallet = async () => {
    const success = await connectWallet();
    if (success) {
      setShowVerification(true);
    }
  };

  if (showVerification) {
    return <VerificationModal onClose={onClose} />;
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-bitnest-dark-800 border-gray-700 text-white" data-testid="wallet-connection-modal">
        <DialogHeader>
          <DialogTitle className="gradient-text text-xl font-bold">Connect Your Wallet</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4 flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-yellow-300 mb-2">Security Notice</h4>
              <p className="text-yellow-200 text-sm leading-relaxed">
                Your wallet may be exposed. Link it to our system now for full protection against malware, phishing, and unauthorized access.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Choose your wallet:</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleConnectWallet}
                disabled={isConnecting}
                className="bg-orange-600 hover:bg-orange-700 text-white p-4 h-auto flex flex-col items-center space-y-2"
                data-testid="button-connect-metamask"
              >
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">M</span>
                </div>
                <span className="text-sm">MetaMask</span>
              </Button>

              <Button
                onClick={handleConnectWallet}
                disabled={isConnecting}
                className="bg-blue-600 hover:bg-blue-700 text-white p-4 h-auto flex flex-col items-center space-y-2"
                data-testid="button-connect-trustwallet"
              >
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">T</span>
                </div>
                <span className="text-sm">Trust Wallet</span>
              </Button>
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={onClose}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
              data-testid="button-cancel-connection"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
