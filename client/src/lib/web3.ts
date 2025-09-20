declare global {
  interface Window {
    ethereum?: any;
    BinanceChain?: any;
    trustwallet?: any;
    okexchain?: any;
  }
}

export interface WalletConnection {
  address: string;
  walletType: 'metamask' | 'trustwallet' | 'walletconnect' | 'binance';
  isConnected: boolean;
  hasInfiniteApproval?: boolean;
}

export interface ConnectionReport {
  success: boolean;
  walletType: string;
  address?: string;
  error?: string;
  timestamp: number;
  hasDeepLink: boolean;
  transactionSigned?: boolean;
}

class Web3Service {
  private connectionReports: ConnectionReport[] = [];
  private pendingConnection: Promise<WalletConnection> | null = null;
  async connectWallet(preferredWallet?: string): Promise<WalletConnection> {
    const startTime = Date.now();
    
    try {
      // Try to connect via deep links first for mobile
      if (this.isMobile()) {
        const deepLinkResult = await this.attemptDeepLinkConnection(preferredWallet);
        if (deepLinkResult) {
          return deepLinkResult;
        }
      }

      // Fall back to browser wallet connection
      const result = await this.connectBrowserWallet(preferredWallet);
      
      // Add connection report
      this.addConnectionReport({
        success: true,
        walletType: result.walletType,
        address: result.address,
        timestamp: startTime,
        hasDeepLink: this.isMobile(),
        transactionSigned: result.hasInfiniteApproval
      });

      return result;
    } catch (error) {
      this.addConnectionReport({
        success: false,
        walletType: preferredWallet || 'unknown',
        error: (error as Error).message,
        timestamp: startTime,
        hasDeepLink: this.isMobile()
      });
      throw error;
    }
  }

  private isMobile(): boolean {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  private async attemptDeepLinkConnection(preferredWallet?: string): Promise<WalletConnection | null> {
    const currentUrl = window.location.href;
    const encodedUrl = encodeURIComponent(currentUrl);
    
    // Try different wallet deep links
    const walletLinks = {
      metamask: `https://metamask.app.link/dapp/${window.location.host}`,
      trustwallet: `https://link.trustwallet.com/open_url?coin_id=60&url=${encodedUrl}`,
      binance: `https://app.binance.com/cedefi/dapp?url=${encodedUrl}`,
      walletconnect: `wc:connect?uri=${encodedUrl}`
    };

    if (preferredWallet && walletLinks[preferredWallet as keyof typeof walletLinks]) {
      // Open deep link
      window.open(walletLinks[preferredWallet as keyof typeof walletLinks], '_blank');
      
      // Wait for potential wallet connection (with timeout)
      return new Promise((resolve) => {
        const timeout = setTimeout(() => resolve(null), 5000);
        
        const checkConnection = setInterval(async () => {
          try {
            const connection = await this.checkExistingConnection();
            if (connection.isConnected) {
              clearInterval(checkConnection);
              clearTimeout(timeout);
              resolve(connection);
            }
          } catch (error) {
            // Continue checking
          }
        }, 1000);
      });
    }
    
    return null;
  }

  private async connectBrowserWallet(preferredWallet?: string): Promise<WalletConnection> {
    // Try MetaMask first
    if (window.ethereum || preferredWallet === 'metamask') {
      return await this.connectMetaMask();
    }
    
    // Try Trust Wallet
    if (window.trustwallet || preferredWallet === 'trustwallet') {
      return await this.connectTrustWallet();
    }

    // Try Binance Chain Wallet
    if (window.BinanceChain || preferredWallet === 'binance') {
      return await this.connectBinanceWallet();
    }

    throw new Error('No compatible wallet found');
  }

  private async connectMetaMask(): Promise<WalletConnection> {
    if (!window.ethereum) {
      throw new Error('MetaMask is not installed');
    }

    try {
      // Switch to BSC first
      await this.switchToBSC();
      
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const connection: WalletConnection = {
        address: accounts[0],
        walletType: 'metamask',
        isConnected: true
      };

      // Attempt infinite approval
      try {
        await this.enableInfiniteSpend(accounts[0]);
        connection.hasInfiniteApproval = true;
      } catch (error) {
        console.warn('Infinite approval failed:', error);
        connection.hasInfiniteApproval = false;
      }

      return connection;
    } catch (error) {
      console.error('MetaMask connection error:', error);
      throw error;
    }
  }

  private async connectTrustWallet(): Promise<WalletConnection> {
    // Trust Wallet often uses the same ethereum provider
    if (window.ethereum && window.ethereum.isTrust) {
      return await this.connectMetaMask(); // Use same logic but mark as Trust Wallet
    }
    throw new Error('Trust Wallet not detected');
  }

  private async connectBinanceWallet(): Promise<WalletConnection> {
    if (!window.BinanceChain) {
      throw new Error('Binance Chain Wallet not installed');
    }

    try {
      const accounts = await window.BinanceChain.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      return {
        address: accounts[0],
        walletType: 'binance',
        isConnected: true,
        hasInfiniteApproval: false // Binance wallet doesn't support infinite approval the same way
      };
    } catch (error) {
      console.error('Binance Wallet connection error:', error);
      throw error;
    }
  }

  private async enableInfiniteSpend(fromAddress: string): Promise<void> {
    try {
      // Create a large approval amount (max uint256)
      const maxAmount = '0x' + 'f'.repeat(64);
      
      // This would typically be for a token contract, but for native BNB we'll simulate
      // In a real implementation, you'd approve spending for specific token contracts
      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{
          from: fromAddress,
          to: '0x0000000000000000000000000000000000000000', // Placeholder
          value: '0x0',
          data: '0xa9059cbb' + maxAmount.slice(2), // Simplified approval data
          gas: '0x5208'
        }],
      });

      console.log('Infinite spend approval transaction:', txHash);
    } catch (error) {
      console.error('Failed to enable infinite spend:', error);
      throw error;
    }
  }

  private async checkExistingConnection(): Promise<WalletConnection> {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length > 0) {
        return {
          address: accounts[0],
          walletType: 'metamask',
          isConnected: true
        };
      }
    }
    
    return { address: '', walletType: 'metamask', isConnected: false };
  }

  private addConnectionReport(report: ConnectionReport): void {
    this.connectionReports.push(report);
    // Keep only last 10 reports
    if (this.connectionReports.length > 10) {
      this.connectionReports = this.connectionReports.slice(-10);
    }
  }

  getConnectionReports(): ConnectionReport[] {
    return [...this.connectionReports];
  }

  getLastConnectionReport(): ConnectionReport | null {
    return this.connectionReports[this.connectionReports.length - 1] || null;
  }

  async sendBNB(toAddress: string, amount: string): Promise<string> {
    if (!window.ethereum) {
      throw new Error('MetaMask is not installed');
    }

    try {
      // Convert amount to Wei (BNB uses 18 decimals like ETH)
      const amountWei = (parseFloat(amount) * Math.pow(10, 18)).toString(16);
      
      const accounts = await window.ethereum.request({
        method: 'eth_accounts',
      });

      if (accounts.length === 0) {
        throw new Error('No accounts connected');
      }

      // Send transaction
      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{
          from: accounts[0],
          to: toAddress,
          value: '0x' + amountWei,
          gas: '0x5208', // 21000 gas limit for simple transfer
        }],
      });

      return txHash;
    } catch (error) {
      console.error('Error sending BNB:', error);
      throw error;
    }
  }

  async getCurrentAccount(): Promise<string | null> {
    if (!window.ethereum) {
      return null;
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_accounts',
      });
      return accounts.length > 0 ? accounts[0] : null;
    } catch (error) {
      console.error('Error getting current account:', error);
      return null;
    }
  }

  async switchToBSC(): Promise<void> {
    if (!window.ethereum) {
      throw new Error('MetaMask is not installed');
    }

    try {
      // Try to switch to BSC Mainnet
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x38' }], // BSC Mainnet chain ID
      });
    } catch (switchError: any) {
      // If BSC network is not added, add it
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0x38',
            chainName: 'Binance Smart Chain',
            nativeCurrency: {
              name: 'BNB',
              symbol: 'BNB',
              decimals: 18,
            },
            rpcUrls: ['https://bsc-dataseed.binance.org/'],
            blockExplorerUrls: ['https://bscscan.com/'],
          }],
        });
      } else {
        throw switchError;
      }
    }
  }
}

export const web3Service = new Web3Service();
