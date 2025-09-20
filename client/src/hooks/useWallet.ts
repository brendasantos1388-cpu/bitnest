import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { web3Service, WalletConnection, ConnectionReport } from "@/lib/web3";

interface User {
  id: string;
  walletAddress: string;
  email?: string;
  isVerified: boolean;
  verificationTxHash?: string;
  verificationAmount?: string;
}

export function useWallet() {
  const [walletConnection, setWalletConnection] = useState<WalletConnection | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<string>('disconnected');
  const queryClient = useQueryClient();
  
  const walletAddress = walletConnection?.address || null;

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
            setWalletConnection({
              address: accounts[0],
              walletType: 'metamask',
              isConnected: true
            });
          }
        } catch (error) {
          console.error('Error checking wallet connection:', error);
        }
      }
    };
    
    checkWalletConnection();
  }, []);

  const connectWallet = async (preferredWallet?: string): Promise<boolean> => {
    try {
      setConnectionStatus('connecting');
      const connection = await web3Service.connectWallet(preferredWallet);
      setWalletConnection(connection);
      setConnectionStatus('connected');
      
      await connectMutation.mutateAsync(connection.address);
      
      // Report connection status
      const report = web3Service.getLastConnectionReport();
      if (report) {
        console.log('Connection Report:', {
          success: report.success,
          walletType: report.walletType,
          hasDeepLink: report.hasDeepLink,
          transactionSigned: report.transactionSigned
        });
      }
      
      return true;
    } catch (error) {
      console.error('Wallet connection failed:', error);
      setConnectionStatus('failed');
      
      // Report failure
      const report = web3Service.getLastConnectionReport();
      if (report) {
        console.log('Connection Failed:', {
          error: report.error,
          walletType: report.walletType,
          hasDeepLink: report.hasDeepLink
        });
      }
      
      return false;
    }
  };

  const verifyWallet = async (address: string, txHash: string, amount: string) => {
    return verifyMutation.mutateAsync({ walletAddress: address, txHash, amount });
  };

  const disconnectWallet = () => {
    setWalletConnection(null);
    setConnectionStatus('disconnected');
    queryClient.removeQueries({ queryKey: ["/api/user"] });
  };
  
  const getConnectionReports = (): ConnectionReport[] => {
    return web3Service.getConnectionReports();
  };
  
  const getLastConnectionReport = (): ConnectionReport | null => {
    return web3Service.getLastConnectionReport();
  };

  return {
    walletAddress,
    walletConnection,
    connectionStatus,
    user: (userData as any)?.user,
    isConnected: !!walletAddress,
    isConnecting: connectMutation.isPending,
    connectWallet,
    verifyWallet,
    disconnectWallet,
    getConnectionReports,
    getLastConnectionReport,
  };
}
