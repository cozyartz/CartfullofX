import React, { useState } from 'react';
import ProductCard from 'components/product-card';
import { PRODUCT_CATEGORIES } from 'lib/amazon-affiliate';
import {
  ShowcaseContainer,
  ShowcaseHeader,
  FilterTabs,
  ProductGrid,
  LoadMore,
  EmptyState
} from './styles';

export default function ProductShowcase({
  products = [],
  title = 'Featured Products',
  subtitle = 'Hand-picked finds and honest reviews',
  showFilters = true,
  showLoadMore = false,
  initialItemsCount = 6,
  onLoadMore = null
}) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [visibleItems, setVisibleItems] = useState(initialItemsCount);

  // Get unique categories from products
  const availableCategories = React.useMemo(() => {
    const categories = new Set();
    products.forEach((product) => {
      if (product.category) {
        categories.add(product.category.key || product.category.name);
      }
    });
    return Array.from(categories);
  }, [products]);

  // Filter products based on active filter
  const filteredProducts = React.useMemo(() => {
    if (activeFilter === 'ALL') {
      return products;
    }
    return products.filter((product) => {
      const categoryKey = product.category?.key || product.category?.name;
      return categoryKey === activeFilter;
    });
  }, [products, activeFilter]);

  // Get visible products based on pagination
  const visibleProducts = filteredProducts.slice(0, visibleItems);
  const hasMoreProducts = visibleProducts.length < filteredProducts.length;

  const handleLoadMore = () => {
    if (onLoadMore) {
      onLoadMore();
    } else {
      setVisibleItems((prev) => prev + initialItemsCount);
    }
  };

  const filterTabs = [
    { key: 'ALL', name: 'All Products', icon: '🛍️' },
    ...Object.entries(PRODUCT_CATEGORIES)
      .filter(([key]) => availableCategories.includes(key))
      .map(([key, category]) => ({
        key,
        name: category.name,
        icon: category.icon
      }))
  ];

  if (products.length === 0) {
    return (
      <ShowcaseContainer>
        <ShowcaseHeader>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </ShowcaseHeader>
        <EmptyState>
          <div className="icon">📦</div>
          <h3>No products yet</h3>
          <p>Check back soon for awesome finds and deals!</p>
        </EmptyState>
      </ShowcaseContainer>
    );
  }

  return (
    <ShowcaseContainer>
      <ShowcaseHeader>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </ShowcaseHeader>

      {showFilters && filterTabs.length > 1 && (
        <FilterTabs>
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              className={`filter-tab ${
                activeFilter === tab.key ? 'active' : ''
              }`}
              onClick={() => {
                setActiveFilter(tab.key);
                setVisibleItems(initialItemsCount); // Reset pagination
              }}
            >
              <span className="icon">{tab.icon}</span>
              <span className="name">{tab.name}</span>
              <span className="count">
                {tab.key === 'ALL'
                  ? products.length
                  : products.filter(
                      (p) => (p.category?.key || p.category?.name) === tab.key
                    ).length}
              </span>
            </button>
          ))}
        </FilterTabs>
      )}

      <ProductGrid className={`columns-${Math.min(visibleProducts.length, 3)}`}>
        {visibleProducts.map((product, index) => (
          <ProductCard
            key={product.id || `product-${index}`}
            title={product.title}
            description={product.description}
            image={product.image}
            price={product.price}
            originalPrice={product.originalPrice}
            productUrl={product.productUrl}
            asin={product.asin}
            category={product.category}
            store={product.store}
            featured={product.featured}
            dealExpiry={product.dealExpiry}
            affiliateTag={product.affiliateTag}
            onClick={product.onClick}
          />
        ))}
      </ProductGrid>

      {showLoadMore && hasMoreProducts && (
        <LoadMore>
          <button className="load-more-btn" onClick={handleLoadMore}>
            Load More Products
            <span className="icon">↓</span>
          </button>
        </LoadMore>
      )}

      {filteredProducts.length === 0 && activeFilter !== 'ALL' && (
        <EmptyState>
          <div className="icon">🔍</div>
          <h3>No products in this category</h3>
          <p>Try selecting a different category or check back later.</p>
        </EmptyState>
      )}
    </ShowcaseContainer>
  );
}

// Sample product data for testing
export const sampleProducts = [
  {
    id: '1',
    title: 'ESP32-CAM WiFi + Bluetooth Camera Module',
    description:
      'Ultra-compact camera module with WiFi and Bluetooth. Perfect for IoT projects and surveillance systems.',
    image: null,
    price: 9.99,
    originalPrice: null,
    productUrl: 'https://amazon.com/dp/B07S5PVZKV',
    asin: 'B07S5PVZKV',
    category: PRODUCT_CATEGORIES.ELECTRONICS,
    store: 'Amazon',
    featured: true,
    dealExpiry: null
  },
  {
    id: '2',
    title: 'HC-SR505 Mini Infrared PIR Motion Sensor',
    description:
      'Tiny PIR motion sensor perfect for security cameras and automation projects. Ultra-low power consumption.',
    image: null,
    price: 6.99,
    originalPrice: null,
    productUrl: 'https://amazon.com/dp/B07KZW86YR',
    asin: 'B07KZW86YR',
    category: PRODUCT_CATEGORIES.ELECTRONICS,
    store: 'Amazon',
    featured: true,
    dealExpiry: null
  },
  {
    id: '3',
    title: 'Anker PowerCore 10000 Portable Charger',
    description:
      'Compact 10000mAh power bank perfect for daily carry. Fast charging for all devices.',
    image: null,
    price: 22.99,
    originalPrice: 35.99,
    productUrl: 'https://amazon.com/dp/B019GJLER8',
    asin: 'B019GJLER8',
    category: PRODUCT_CATEGORIES.TECH_GADGETS,
    store: 'Amazon',
    featured: false,
    dealExpiry: null
  },
  {
    id: '4',
    title: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker',
    description:
      'Multi-use programmable pressure cooker. Great for meal prep and quick dinners.',
    image: null,
    price: 79.95,
    originalPrice: 119.95,
    productUrl: 'https://amazon.com/dp/B00FLYWNYQ',
    asin: 'B00FLYWNYQ',
    category: PRODUCT_CATEGORIES.HOME_KITCHEN,
    store: 'Amazon',
    featured: false,
    dealExpiry: new Date('2025-08-15')
  },
  {
    id: '5',
    title: "Klein Tools Electrician's Scissors",
    description:
      'Heavy-duty scissors with comfortable grips. Essential for any toolbox.',
    image: null,
    price: 12.47,
    originalPrice: null,
    productUrl: 'https://amazon.com/dp/B0002RI7D6',
    asin: 'B0002RI7D6',
    category: PRODUCT_CATEGORIES.TOOLS_HARDWARE,
    store: 'Amazon',
    featured: false,
    dealExpiry: null
  }
];
