import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { web3Service } from "@/lib/web3";

interface User {
  id: string;
  walletAddress: string;
  email?: string;
  isVerified: boolean;
  verificationTxHash?: string;
  verificationAmount?: string;
}

export function useWallet() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Get user data when wallet is connected
  const { data: userData } = useQuery({
    queryKey: ["/api/user", walletAddress],
    enabled: !!walletAddress,
  });

  // Connect wallet mutation
  const connectMutation = useMutation({
    mutationFn: async (address: string) => {
      const response = await apiRequest("POST", "/api/wallet/connect", {
        walletAddress: address
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user", walletAddress] });
    }
  });

  // Verify wallet mutation
  const verifyMutation = useMutation({
    mutationFn: async ({ walletAddress, txHash, amount }: { 
      walletAddress: string; 
      txHash: string; 
      amount: string; 
    }) => {
      const response = await apiRequest("POST", "/api/wallet/verify", {
        walletAddress,
        txHash,
        amount
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user", walletAddress] });
    }
  });

  // Check if wallet is already connected on mount
  useEffect(() => {
    const checkWalletConnection = async () => {
      if (window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) {
            setWalletAddress(accounts[0]);
          }
        } catch (error) {
          console.error('Error checking wallet connection:', error);
        }
      }
    };
    
    checkWalletConnection();
  }, []);

  const connectWallet = async (): Promise<boolean> => {
    try {
      const address = await web3Service.connectWallet();
      setWalletAddress(address);
      await connectMutation.mutateAsync(address);
      return true;
    } catch (error) {
      console.error('Wallet connection failed:', error);
      return false;
    }
  };

  const verifyWallet = async (address: string, txHash: string, amount: string) => {
    return verifyMutation.mutateAsync({ walletAddress: address, txHash, amount });
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    queryClient.removeQueries({ queryKey: ["/api/user"] });
  };

  return {
    walletAddress,
    user: userData?.user,
    isConnected: !!walletAddress,
    isConnecting: connectMutation.isPending,
    connectWallet,
    verifyWallet,
    disconnectWallet,
  };
}
