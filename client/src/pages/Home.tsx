import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Globe, Bell, Users, DollarSign, Briefcase, Zap, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/useWallet";
import { useBnbPrice } from "@/hooks/useBnbPrice";
import { LIQUIDITY_AMOUNT, EXTERNAL_LINKS } from "@/lib/constants";
import WalletConnectionModal from "@/components/WalletConnectionModal";

export default function Home() {
  const [, navigate] = useLocation();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [liquidityDisplay, setLiquidityDisplay] = useState(LIQUIDITY_AMOUNT);
  const { isConnected, user } = useWallet();
  const { data: bnbPrice } = useBnbPrice();

  // Animate liquidity counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLiquidityDisplay(prev => prev + Math.floor(Math.random() * 1000));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleConnectWallet = () => {
    if (isConnected && user?.isVerified) {
      navigate("/vip-dashboard");
    } else {
      setShowWalletModal(true);
    }
  };

  const openBitNestLink = (path: string) => {
    window.open(`https://www.bitnest.finance${path}`, '_blank');
  };

  const openExternalLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-bitnest-dark-900 text-white">
      {/* Header */}
      <header className="bg-bitnest-dark-800 px-4 py-3 flex items-center justify-between" data-testid="header">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold gradient-text">BITNEST</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" data-testid="button-globe">
            <Globe className="w-5 h-5 text-gray-400" />
          </Button>
          
          <Button variant="ghost" size="icon" data-testid="button-notifications">
            <Bell className="w-5 h-5 text-gray-400" />
          </Button>
          
          <Button 
            onClick={handleConnectWallet}
            className="gradient-bg text-black px-4 py-2 rounded-full font-semibold text-sm"
            data-testid="button-connect"
          >
            {isConnected ? (user?.isVerified ? 'VIP Dashboard' : 'Verify Wallet') : 'Connect'}
          </Button>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        {/* Liquidity Display */}
        <div className="wave-bg rounded-2xl p-6 text-center relative" data-testid="liquidity-display">
          <div className="text-4xl font-bold gradient-text mb-2">
            {liquidityDisplay.toLocaleString()}
          </div>
          <div className="text-gray-400 text-sm uppercase tracking-wider">LIQUIDITY</div>
        </div>

        {/* Main Value Proposition */}
        <div className="text-center space-y-4" data-testid="hero-section">
          <h1 className="text-lg font-medium">
            <span className="gradient-text font-bold">№1</span> 
            <span className="text-white"> Join BitNest to create a new</span><br/>
            <span className="text-white">Web 3.0 economy financial system</span>
          </h1>
          
          <Button 
            onClick={() => openBitNestLink('/invite')}
            className="w-full gradient-bg text-black py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2"
            data-testid="button-invite-friends"
          >
            <span>Invite Friends</span>
            <FolderOpen className="w-5 h-5" />
          </Button>
        </div>
      </main>

      {/* BitNest Zone */}
      <section className="px-4 mb-6" data-testid="bitnest-zone">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold gradient-text">BitNest Zone</h2>
          <Button 
            onClick={() => openBitNestLink('/zone')}
            className="bg-secondary/20 text-secondary px-3 py-1 rounded-lg text-sm font-medium"
            data-testid="button-zone-more"
          >
            More →
          </Button>
        </div>
        
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: Users, label: "My Team", path: "/team" },
            { icon: Users, label: "Community", path: "/community" },
            { icon: DollarSign, label: "Earn Daily", path: "/earn" },
            { icon: Briefcase, label: "Partner", path: "/partner" }
          ].map((item, index) => (
            <div 
              key={index} 
              className="text-center cursor-pointer"
              onClick={() => openBitNestLink(item.path)}
              data-testid={`zone-item-${item.label.toLowerCase().replace(' ', '-')}`}
            >
              <div className="gradient-border rounded-2xl mb-2">
                <div className="gradient-border-content p-4 flex items-center justify-center h-16">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="text-xs text-gray-400">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Events Zone */}
      <section className="px-4 mb-6" data-testid="events-zone">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold gradient-text">Events Zone</h2>
          <Button 
            onClick={() => openBitNestLink('/events')}
            className="bg-secondary/20 text-secondary px-3 py-1 rounded-lg text-sm font-medium"
            data-testid="button-events-more"
          >
            More →
          </Button>
        </div>
        
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: DollarSign, label: "Swap" },
            { icon: Briefcase, label: "Apply Job" },
            { icon: Users, label: "Video Zone" },
            { icon: Zap, label: "AI Trading" }
          ].map((item, index) => (
            <div 
              key={index} 
              className="text-center cursor-pointer"
              onClick={() => openBitNestLink(`/${item.label.toLowerCase().replace(' ', '-')}`)}
              data-testid={`events-item-${item.label.toLowerCase().replace(' ', '-')}`}
            >
              <div className="gradient-border rounded-2xl mb-2">
                <div className="gradient-border-content p-4 flex items-center justify-center h-16">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="text-xs text-gray-400">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Product Cards */}
      <section className="px-4 space-y-4" data-testid="product-cards">
        {[
          {
            title: "BitNest Loop",
            description: "A circulation yield protocol based on the Ethereum Virtual Machine (EVM) enables individuals to provide cryptocurrency liquidity risk-free and earn returns.",
            action: "Join Now",
            path: "/loop"
          },
          {
            title: "Saving Box",
            description: "A PancakeSwap protocol based on blockchain technology, designed to provide users with safe and efficient savings services.",
            action: "Join Now",
            path: "/savings"
          },
          {
            title: "BitNest Savings",
            description: "A cryptocurrency savings protocol based on the Binance Smart Chain network, designed to provide users with a secure and efficient savings solution.",
            action: "Coming Soon",
            path: null
          },
          {
            title: "BitNest DAO",
            description: "Aimed at achieving a fair distribution of MellionCoin through a presale program, providing sustainable support for the development of BitNest's ecosystem.",
            action: "Coming Soon",
            path: null
          }
        ].map((card, index) => (
          <div key={index} className="bg-bitnest-dark-800 rounded-2xl p-6 relative triangle-pattern border border-gray-700" data-testid={`card-${card.title.toLowerCase().replace(' ', '-')}`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white">{card.title}</h3>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              {card.description}
            </p>
            <Button 
              onClick={() => {
                if (card.action === "Join Now") {
                  handleConnectWallet();
                } else if (card.path) {
                  openBitNestLink(card.path);
                }
              }}
              className={`w-full py-3 rounded-xl font-semibold ${
                card.action === "Join Now" || card.path 
                  ? "gradient-bg text-black" 
                  : "bg-gray-600 text-gray-300 cursor-not-allowed"
              }`}
              disabled={card.action === "Coming Soon"}
              data-testid={`button-${card.action.toLowerCase().replace(' ', '-')}`}
            >
              {card.action}
            </Button>
          </div>
        ))}
      </section>

      {/* BitNest Ecosystem Description */}
      <section className="px-4 py-8" data-testid="ecosystem-description">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold gradient-text">BitNest</h2>
          <Button 
            onClick={() => openBitNestLink('/ecosystem')}
            className="bg-secondary/20 text-secondary px-3 py-1 rounded-lg text-sm font-medium"
            data-testid="button-ecosystem-more"
          >
            More
          </Button>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white" data-testid="text-ecosystem-title">
            The ecosystem of the next generation cryptocurrency, known as 'Cryptocurrency Banking Smart Contract on Blockchain'
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed" data-testid="text-ecosystem-description">
            BitNest is a decentralized finance (DeFi) platform based on blockchain technology, aimed at establishing a distributed digital world system characterized by transparency, accessibility, and inclusiveness. It realizes a decentralized peer-to-peer economic circulation model that securely meets the savings needs of global users and institutions for capital flow, leasing, and alternating income while ensuring capital preservation.
          </p>
        </div>
      </section>

      {/* Full Automation Card */}
      <section className="px-4 mb-8" data-testid="full-automation">
        <div className="bg-bitnest-dark-800 rounded-2xl p-6 text-center border border-gray-700">
          <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-black" />
          </div>
          <h3 className="text-xl font-bold text-white mb-4" data-testid="text-automation-title">Full Automation</h3>
          <p className="text-gray-400 text-sm leading-relaxed" data-testid="text-automation-description">
            BitNest does not store your assets; all assets are fully stored on the blockchain, with assets automatically moving between participants and contracts.
          </p>
        </div>
      </section>

      {/* Technical Integrations */}
      <section className="px-4 mb-8" data-testid="technical-integrations">
        <h2 className="text-xl font-semibold gradient-text mb-6">Technical Integrations</h2>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { name: "METAMASK", icon: "M", color: "bg-orange-500", url: EXTERNAL_LINKS.METAMASK },
            { name: "TokenPocket", icon: "TP", color: "bg-blue-500", url: EXTERNAL_LINKS.TOKENPOCKET },
            { name: "CoinBase", icon: "C", color: "bg-blue-600", url: EXTERNAL_LINKS.COINBASE },
            { name: "AML Bot", icon: "A", color: "bg-gray-600", url: "" },
            { name: "ChainLink", icon: "L", color: "bg-blue-500", url: EXTERNAL_LINKS.CHAINLINK }
          ].map((integration, index) => (
            <div 
              key={index} 
              className="bg-bitnest-dark-800 rounded-2xl p-4 flex flex-col items-center justify-center h-20 border border-gray-700 cursor-pointer hover:border-gray-600 transition-colors"
              onClick={() => integration.url && openExternalLink(integration.url)}
              data-testid={`integration-${integration.name.toLowerCase()}`}
            >
              <div className={`w-8 h-8 ${integration.color} rounded-lg mb-2 flex items-center justify-center`}>
                <span className="text-white font-bold text-xs">{integration.icon}</span>
              </div>
              <span className="text-xs text-gray-400">{integration.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Language Selector and Social */}
      <section className="px-4 mb-8" data-testid="language-social">
        <div className="flex items-center justify-between mb-6">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-black" />
          </div>
          <select className="bg-bitnest-dark-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-400 text-sm" data-testid="select-language">
            <option>Choose Language</option>
            <option>English</option>
            <option>中文</option>
            <option>Español</option>
          </select>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <Button 
            onClick={() => openExternalLink(EXTERNAL_LINKS.BITNEST_TELEGRAM_GROUPS)}
            className="bg-blue-600 rounded-2xl py-4 flex items-center justify-center space-x-2"
            data-testid="button-telegram-groups"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
            <span className="text-sm font-medium">Telegram Groups</span>
          </Button>
          
          <Button 
            onClick={() => openExternalLink(EXTERNAL_LINKS.BITNEST_TELEGRAM_NEWS)}
            className="bg-blue-600 rounded-2xl py-4 flex items-center justify-center space-x-2"
            data-testid="button-telegram-news"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
            <span className="text-sm font-medium">Telegram News</span>
          </Button>
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="px-4 pb-8" data-testid="footer">
        <div className="space-y-6">
          <div>
            <h3 className="text-primary font-semibold mb-3">Ecology</h3>
            <div className="space-y-2">
              {[
                { name: "Loop", path: "/loop" },
                { name: "SavingBox", path: "/savings" },
                { name: "Lease()", path: "/lease" },
                { name: "Wallet", path: "/wallet" }
              ].map((item, index) => (
                <button 
                  key={index}
                  onClick={() => openBitNestLink(item.path)}
                  className="block text-gray-400 text-sm hover:text-gray-300 transition-colors"
                  data-testid={`link-ecology-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-primary font-semibold mb-3">Community</h3>
            <div className="space-y-2">
              {[
                { name: "Join Community", path: "/community" },
                { name: "Git Book", path: "/gitbook" },
                { name: "Telegram Groups", path: "/telegram-groups" },
                { name: "Telegram News", path: "/telegram-news" }
              ].map((item, index) => (
                <button 
                  key={index}
                  onClick={() => openBitNestLink(item.path)}
                  className="block text-gray-400 text-sm hover:text-gray-300 transition-colors"
                  data-testid={`link-community-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-primary font-semibold mb-3">About</h3>
            <div className="space-y-2">
              {[
                { name: "Domain", path: "/domain" },
                { name: "Legal Disclaimer", path: "/legal" },
                { name: "Terms of Use", path: "/terms" },
                { name: "Privacy Policy", path: "/privacy" }
              ].map((item, index) => (
                <button 
                  key={index}
                  onClick={() => openBitNestLink(item.path)}
                  className="block text-gray-400 text-sm hover:text-gray-300 transition-colors"
                  data-testid={`link-about-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-primary font-semibold mb-3">Support</h3>
            <div className="space-y-2">
              {[
                { name: "WhitePaper", path: "/whitepaper" },
                { name: "Security Audit", path: "/audit" },
                { name: "Contract", path: "/contract" }
              ].map((item, index) => (
                <button 
                  key={index}
                  onClick={() => openBitNestLink(item.path)}
                  className="block text-gray-400 text-sm hover:text-gray-300 transition-colors"
                  data-testid={`link-support-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-700">
          <p className="text-gray-500 text-xs text-center" data-testid="text-copyright">© 2022 BitNest Limited. all rights reserved</p>
          <p className="text-gray-600 text-xs text-center mt-2" data-testid="text-domain">bitnest.finance</p>
        </div>
      </footer>

      {showWalletModal && (
        <WalletConnectionModal onClose={() => setShowWalletModal(false)} />
      )}
    </div>
  );
}
