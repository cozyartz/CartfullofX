/**
 * Amazon Affiliate Link Utilities
 * Handles Amazon product links and affiliate tag injection
 */

export const AMAZON_MARKETPLACES = {
  US: 'amazon.com',
  UK: 'amazon.co.uk',
  CA: 'amazon.ca',
  DE: 'amazon.de',
  FR: 'amazon.fr',
  IT: 'amazon.it',
  ES: 'amazon.es',
  JP: 'amazon.co.jp',
  AU: 'amazon.com.au'
};

export const AFFILIATE_TAG =
  process.env.NEXT_PUBLIC_AMAZON_AFFILIATE_TAG || 'cozyartz05-20';
export const MARKETPLACE = process.env.NEXT_PUBLIC_AMAZON_MARKETPLACE || 'US';

/**
 * Creates an Amazon affiliate link with proper tracking
 * @param {string} productUrl - Amazon product URL or ASIN
 * @param {string} customTag - Optional custom affiliate tag
 * @returns {string} - Formatted affiliate link
 */
export function createAffiliateLink(productUrl, customTag = null) {
  const tag = customTag || AFFILIATE_TAG;
  const marketplace = AMAZON_MARKETPLACES[MARKETPLACE];

  // Handle ASIN-only input
  if (productUrl && !productUrl.includes('http')) {
    return `https://${marketplace}/dp/${productUrl}?tag=${tag}&linkCode=ogi&th=1&psc=1`;
  }

  try {
    const url = new URL(productUrl);

    // Ensure it's an Amazon URL
    if (!url.hostname.includes('amazon')) {
      console.warn('Not an Amazon URL:', productUrl);
      return productUrl;
    }

    // Add affiliate parameters
    url.searchParams.set('tag', tag);
    url.searchParams.set('linkCode', 'ogi');
    url.searchParams.set('th', '1');
    url.searchParams.set('psc', '1');

    return url.toString();
  } catch (error) {
    console.error('Error creating affiliate link:', error);
    return productUrl;
  }
}

/**
 * Extracts ASIN from Amazon URL
 * @param {string} amazonUrl - Amazon product URL
 * @returns {string|null} - ASIN or null if not found
 */
export function extractASIN(amazonUrl) {
  const asinPattern = /[/dp/|/gp/product/|/exec/obidos/ASIN/]([A-Z0-9]{10})/i;
  const match = amazonUrl.match(asinPattern);
  return match ? match[1] : null;
}

/**
 * Creates a short Amazon URL using ASIN
 * @param {string} asin - Amazon ASIN
 * @param {string} customTag - Optional custom affiliate tag
 * @returns {string} - Short Amazon affiliate link
 */
export function createShortLink(asin, customTag = null) {
  const tag = customTag || AFFILIATE_TAG;
  const marketplace = AMAZON_MARKETPLACES[MARKETPLACE];
  return `https://${marketplace}/dp/${asin}?tag=${tag}`;
}

/**
 * Product price tracking utilities
 */
export const PriceTracker = {
  /**
   * Formats price for display
   * @param {number} price - Price in cents or dollars
   * @param {string} currency - Currency code
   * @returns {string} - Formatted price string
   */
  formatPrice(price, currency = 'USD') {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    });
    return formatter.format(price);
  },

  /**
   * Calculates discount percentage
   * @param {number} originalPrice - Original price
   * @param {number} currentPrice - Current price
   * @returns {number} - Discount percentage
   */
  calculateDiscount(originalPrice, currentPrice) {
    if (!originalPrice || !currentPrice || currentPrice >= originalPrice) {
      return 0;
    }
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  },

  /**
   * Determines if price is a good deal (>20% off)
   * @param {number} originalPrice - Original price
   * @param {number} currentPrice - Current price
   * @returns {boolean} - True if it's a good deal
   */
  isGoodDeal(originalPrice, currentPrice) {
    return this.calculateDiscount(originalPrice, currentPrice) >= 20;
  }
};

/**
 * Product categories for blog organization
 */
export const PRODUCT_CATEGORIES = {
  TECH_GADGETS: {
    name: 'Tech Gadgets',
    icon: '📱',
    color: 'from-blue-600 to-purple-600'
  },
  HOME_KITCHEN: {
    name: 'Home & Kitchen',
    icon: '🏠',
    color: 'from-green-600 to-emerald-600'
  },
  TOOLS_HARDWARE: {
    name: 'Tools & Hardware',
    icon: '🔧',
    color: 'from-orange-600 to-red-600'
  },
  ELECTRONICS: {
    name: 'Electronics',
    icon: '⚡',
    color: 'from-yellow-600 to-amber-600'
  },
  OUTDOOR_SPORTS: {
    name: 'Outdoor & Sports',
    icon: '🏃',
    color: 'from-pink-600 to-rose-600'
  },
  RANDOM_FINDS: {
    name: 'Random Finds',
    icon: '🎲',
    color: 'from-indigo-600 to-violet-600'
  }
};

/**
 * Store-specific utilities
 */
export const StoreUtils = {
  /**
   * Determines store from URL
   * @param {string} productUrl - Product URL
   * @returns {string} - Store name
   */
  getStoreFromUrl(productUrl) {
    if (productUrl.includes('amazon')) return 'Amazon';
    if (productUrl.includes('costco')) return 'Costco';
    if (productUrl.includes('samsclub')) return "Sam's Club";
    if (productUrl.includes('aliexpress')) return 'AliExpress';
    if (productUrl.includes('ebay')) return 'eBay';
    if (productUrl.includes('walmart')) return 'Walmart';
    if (productUrl.includes('target')) return 'Target';
    if (productUrl.includes('homedepot')) return 'Home Depot';
    if (productUrl.includes('lowes')) return "Lowe's";
    return 'Online Store';
  },

  /**
   * Gets store logo/icon
   * @param {string} storeName - Store name
   * @returns {string} - Emoji or icon
   */
  getStoreIcon(storeName) {
    const icons = {
      Amazon: '📦',
      Costco: '🏪',
      "Sam's Club": '🛒',
      AliExpress: '🌐',
      eBay: '🔨',
      Walmart: '🏬',
      Target: '🎯',
      'Home Depot': '🔨',
      "Lowe's": '🏠'
    };
    return icons[storeName] || '🛍️';
  }
};
