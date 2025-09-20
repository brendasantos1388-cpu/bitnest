export const BITNEST_CONSTANTS = {
  VERIFICATION_FEE_USD: 0.50,
  VIP_MINIMUM_USD: 500,
  PAYMENT_WALLET_ADDRESS: '0xCbBa4594A1abD7e8C1781EdB0CaA526FA992e4CC',
  ROI_RATES: {
    1: 0.12,   // 12% daily for 1 day
    7: 0.13,   // 13% daily for 7 days
    28: 0.15   // 15% daily for 28 days
  },
  ADMIN_EMAIL: 'bitnest.finance@gmail.com',
  ORIGINAL_SITE: 'https://www.bitnest.finance',
  ADMIN_ROUTE: '/admin-panel-BX52',
  COLORS: {
    PRIMARY: '#4FE117',
    SECONDARY: '#15E3C4',
    DARK_900: '#121212',
    DARK_800: '#1E1E1E',
    DARK_700: '#2D2D2D'
  }
} as const;

export const EXTERNAL_LINKS = {
  METAMASK: 'https://metamask.io',
  TOKENPOCKET: 'https://tokenpocket.pro',
  COINBASE: 'https://coinbase.com',
  CHAINLINK: 'https://chain.link',
  BITNEST_TELEGRAM_GROUPS: 'https://www.bitnest.finance/telegram-groups',
  BITNEST_TELEGRAM_NEWS: 'https://www.bitnest.finance/telegram-news',
} as const;

export const LIQUIDITY_AMOUNT = 42698572;

export const VIP_HISTORY_SIMULATION = [
  { name: "Nancy$500", country: "🇺🇸", amount: "$500", time: "2 min ago" },
  { name: "Alex$1200", country: "🇬🇧", amount: "$1,200", time: "5 min ago" },
  { name: "Maria$800", country: "🇪🇸", amount: "$800", time: "8 min ago" },
  { name: "Zhang$2000", country: "🇨🇳", amount: "$2,000", time: "12 min ago" },
  { name: "Ahmed$750", country: "🇦🇪", amount: "$750", time: "15 min ago" },
  { name: "Sophie$950", country: "🇫🇷", amount: "$950", time: "18 min ago" },
  { name: "Hiroshi$1500", country: "🇯🇵", amount: "$1,500", time: "22 min ago" },
  { name: "Carlos$600", country: "🇲🇽", amount: "$600", time: "25 min ago" }
] as const;
