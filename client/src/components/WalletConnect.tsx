import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/useWallet";

export default function WalletConnect() {
  const { connect, isConnecting, error } = useWallet();
  const [isOpen, setIsOpen] = useState(false);

  const wallets = [
    {
      name: "MetaMask",
      icon: "🦊",
      id: "metamask"
    },
    {
      name: "Trust Wallet",
      icon: "🛡️",
      id: "trustwallet"
    },
    {
      name: "WalletConnect",
      icon: "🔗",
      id: "walletconnect"
    }
  ];

  const handleConnect = async (walletId: string) => {
    try {
      await connect(walletId);
      setIsOpen(false);
    } catch (err) {
      console.error('Connection failed:', err);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="bg-bitnest-dark-800 border-gray-700 text-white">
        <DialogHeader>
          <DialogTitle className="gradient-text text-xl" data-testid="text-wallet-title">
            Connect Your Wallet
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {wallets.map((wallet) => (
            <Button
              key={wallet.id}
              onClick={() => handleConnect(wallet.id)}
              disabled={isConnecting}
              className="w-full p-6 bg-bitnest-dark-700 hover:bg-bitnest-dark-600 border border-gray-600 flex items-center space-x-4 text-left"
              data-testid={`button-wallet-${wallet.id}`}
            >
              <span className="text-2xl">{wallet.icon}</span>
              <div>
                <p className="font-semibold text-white">{wallet.name}</p>
                <p className="text-sm text-gray-400">
                  Connect using {wallet.name}
                </p>
              </div>
            </Button>
          ))}
          
          {error && (
            <div className="text-red-400 text-sm text-center" data-testid="text-wallet-error">
              {error}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
