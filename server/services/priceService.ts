class PriceService {
  private cache: { price: number; timestamp: number } | null = null;
  private cacheTimeout = 60000; // 1 minute cache

  async getBNBPrice(): Promise<number> {
    // Check if we have valid cached data
    if (this.cache && (Date.now() - this.cache.timestamp) < this.cacheTimeout) {
      return this.cache.price;
    }

    try {
      // Try CoinGecko first
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=binancecoin&vs_currencies=usd');
      
      if (response.ok) {
        const data = await response.json();
        const price = data.binancecoin?.usd;
        
        if (price && typeof price === 'number') {
          this.cache = { price, timestamp: Date.now() };
          return price;
        }
      }
    } catch (error) {
      console.error('CoinGecko API error:', error);
    }

    try {
      // Fallback to CoinMarketCap
      const response = await fetch('https://api.coinmarketcap.com/v1/ticker/binance-coin/');
      
      if (response.ok) {
        const data = await response.json();
        const price = parseFloat(data[0]?.price_usd);
        
        if (price && !isNaN(price)) {
          this.cache = { price, timestamp: Date.now() };
          return price;
        }
      }
    } catch (error) {
      console.error('CoinMarketCap API error:', error);
    }

    // Return cached price if available, otherwise fallback
    if (this.cache) {
      return this.cache.price;
    }

    // Ultimate fallback price
    const fallbackPrice = 300;
    this.cache = { price: fallbackPrice, timestamp: Date.now() };
    return fallbackPrice;
  }
}

export const priceService = new PriceService();
