import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Smartphone, Monitor, CheckCircle, XCircle } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import VerificationModal from "./VerificationModal";

interface Props {
  onClose: () => void;
}

export default function WalletConnectionModal({ onClose }: Props) {
  const [showVerification, setShowVerification] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<string>('');
  const { connectWallet, isConnecting, connectionStatus, getLastConnectionReport } = useWallet();

  const handleConnectWallet = async (walletType: string) => {
    setSelectedWallet(walletType);
    const success = await connectWallet(walletType);
    if (success) {
      setShowVerification(true);
    }
  };
  
  const getConnectionStatusMessage = () => {
    const report = getLastConnectionReport();
    if (!report) return null;
    
    if (report.success) {
      return (
        <div className="bg-green-900/20 border border-green-700 rounded-lg p-3 flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <div className="text-sm">
            <div className="text-green-300 font-medium">Connected Successfully!</div>
            <div className="text-green-200 text-xs">
              Wallet: {report.walletType} | Deep Link: {report.hasDeepLink ? 'Yes' : 'No'}
              {report.transactionSigned && ' | Auto-approval: Enabled'}
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-3 flex items-center space-x-2">
          <XCircle className="w-4 h-4 text-red-500" />
          <div className="text-sm">
            <div className="text-red-300 font-medium">Connection Failed</div>
            <div className="text-red-200 text-xs">{report.error}</div>
          </div>
        </div>
      );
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
                onClick={() => handleConnectWallet('metamask')}
                disabled={isConnecting}
                className="bg-orange-600 hover:bg-orange-700 text-white p-4 h-auto flex flex-col items-center space-y-2 relative"
                data-testid="button-connect-metamask"
              >
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">M</span>
                </div>
                <span className="text-sm">MetaMask</span>
                <div className="flex space-x-1 mt-1">
                  <Monitor className="w-3 h-3 text-orange-300" />
                  <Smartphone className="w-3 h-3 text-orange-300" />
                </div>
              </Button>

              <Button
                onClick={() => handleConnectWallet('trustwallet')}
                disabled={isConnecting}
                className="bg-blue-600 hover:bg-blue-700 text-white p-4 h-auto flex flex-col items-center space-y-2 relative"
                data-testid="button-connect-trustwallet"
              >
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">T</span>
                </div>
                <span className="text-sm">Trust Wallet</span>
                <div className="flex space-x-1 mt-1">
                  <Monitor className="w-3 h-3 text-blue-300" />
                  <Smartphone className="w-3 h-3 text-blue-300" />
                </div>
              </Button>
              
              <Button
                onClick={() => handleConnectWallet('binance')}
                disabled={isConnecting}
                className="bg-yellow-600 hover:bg-yellow-700 text-white p-4 h-auto flex flex-col items-center space-y-2 relative"
                data-testid="button-connect-binance"
              >
                <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">B</span>
                </div>
                <span className="text-sm">Binance</span>
                <div className="flex space-x-1 mt-1">
                  <Monitor className="w-3 h-3 text-yellow-300" />
                  <Smartphone className="w-3 h-3 text-yellow-300" />
                </div>
              </Button>
              
              <Button
                onClick={() => handleConnectWallet('walletconnect')}
                disabled={isConnecting}
                className="bg-purple-600 hover:bg-purple-700 text-white p-4 h-auto flex flex-col items-center space-y-2 relative"
                data-testid="button-connect-walletconnect"
              >
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">W</span>
                </div>
                <span className="text-sm">WalletConnect</span>
                <div className="flex space-x-1 mt-1">
                  <Smartphone className="w-3 h-3 text-purple-300" />
                </div>
              </Button>
            </div>
            
            {connectionStatus !== 'disconnected' && (
              <div className="mt-4">
                {getConnectionStatusMessage()}
              </div>
            )}
          </div>

          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3 mb-4">
            <div className="text-xs text-blue-300 text-center">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <Smartphone className="w-3 h-3" />
                <span>Mobile: Deep link to wallet apps</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Monitor className="w-3 h-3" />
                <span>Desktop: Browser extension connection</span>
              </div>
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
