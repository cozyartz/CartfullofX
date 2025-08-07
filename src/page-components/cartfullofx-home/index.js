import React from 'react';
import { useTranslation } from 'next-i18next';
import Layout from 'components/layout';
import ProductShowcase, { sampleProducts } from 'components/product-showcase';
import { Outer, Hero, CategoryGrid, RecentPosts, Newsletter } from './styles';
import { ItemCollection } from 'components/item-collection';

export default function CartfullofXHome({ data, preview }) {
  const { t } = useTranslation('common');

  // Extract content from Crystallize CMS
  const { folder, recentPosts = [] } = data || {};

  const categories = [
    {
      title: 'Projects',
      description: 'Build logs, experiments, how-tos',
      emoji: '⚡',
      url: '/category/projects',
      color: 'from-blue-600 to-purple-600'
    },
    {
      title: 'Finds & Hauls',
      description: "Costco, Sam's Club, online discoveries",
      emoji: '🛍️',
      url: '/category/finds-hauls',
      color: 'from-green-600 to-emerald-600'
    },
    {
      title: 'Unboxings',
      description: 'First impressions of new gear',
      emoji: '📦',
      url: '/category/unboxings',
      color: 'from-orange-600 to-red-600'
    },
    {
      title: 'Deals & Discounts',
      description: 'Sales, price drops, coupon finds',
      emoji: '💸',
      url: '/category/deals',
      color: 'from-pink-600 to-rose-600'
    },
    {
      title: 'Reviews',
      description: 'Long-term honest thoughts',
      emoji: '⭐',
      url: '/category/reviews',
      color: 'from-yellow-600 to-amber-600'
    },
    {
      title: 'Random Gear',
      description: "Cool or useful stuff that doesn't fit",
      emoji: '🎲',
      url: '/category/gear',
      color: 'from-indigo-600 to-violet-600'
    }
  ];

  return (
    <Layout
      title="Cart Full of X - Personal Discoveries & Gear Reviews"
      description="Exploring finds, hauls, projects, and gear - from Costco runs to tech experiments"
      preview={preview}
    >
      <Outer>
        {/* Hero Section */}
        <Hero>
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                Cart Full of <span className="highlight">X</span>
              </h1>
              <p className="tagline">
                Personal discoveries, gear reviews & project experiments
              </p>
              <p className="description">
                From Costco hauls to tech builds, affiliate finds to honest
                reviews. Real discoveries from a tinkerer, deal-hunter, and
                hobbyist.
              </p>
              <div className="cta-buttons">
                <a href="/latest" className="btn-primary">
                  Latest Finds
                </a>
                <a href="/deals" className="btn-secondary">
                  Hot Deals
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="floating-emoji">
                <span>🛒</span>
                <span>⚡</span>
                <span>🔧</span>
                <span>💡</span>
                <span>📱</span>
              </div>
            </div>
          </div>
        </Hero>

        {/* Categories Grid */}
        <section className="section">
          <div className="container">
            <h2 className="section-title">Explore Categories</h2>
            <CategoryGrid>
              {categories.map((category, index) => (
                <div
                  key={category.title}
                  className={`category-card ${category.color}`}
                >
                  <a href={category.url}>
                    <div className="emoji">{category.emoji}</div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <div className="arrow">→</div>
                  </a>
                </div>
              ))}
            </CategoryGrid>
          </div>
        </section>

        {/* Featured Products */}
        <section className="section">
          <ProductShowcase
            products={sampleProducts}
            title="Latest Finds & Reviews"
            subtitle="Hand-picked products with honest reviews and affiliate links"
            showFilters={true}
            showLoadMore={false}
            initialItemsCount={6}
          />
        </section>

        {/* Recent Posts */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Recent Discoveries</h2>
              <a href="/all-posts" className="view-all">
                View All →
              </a>
            </div>
            <RecentPosts>
              {recentPosts.length > 0 ? (
                <ItemCollection
                  items={recentPosts.slice(0, 6)}
                  gridCell={{
                    sizes: '(max-width: 700px) 100vw, 33vw'
                  }}
                />
              ) : (
                <div className="placeholder-posts">
                  {/* Placeholder content while CMS is being set up */}
                  <div className="post-card">
                    <div className="post-image">🧸</div>
                    <div className="post-content">
                      <span className="category">Finds & Hauls</span>
                      <h3>Giant Costco Teddy Bear Find</h3>
                      <p>
                        Found this massive teddy bear at Costco for $19.99...
                      </p>
                      <div className="meta">
                        <span>2 days ago</span>
                        <span>•</span>
                        <span>$19.99</span>
                      </div>
                    </div>
                  </div>

                  <div className="post-card">
                    <div className="post-image">🔌</div>
                    <div className="post-content">
                      <span className="category">Projects</span>
                      <h3>ESP32 WiFi Plant Monitor Build</h3>
                      <p>
                        Building a smart plant watering system with moisture
                        sensors...
                      </p>
                      <div className="meta">
                        <span>5 days ago</span>
                        <span>•</span>
                        <span>In Progress</span>
                      </div>
                    </div>
                  </div>

                  <div className="post-card">
                    <div className="post-image">📦</div>
                    <div className="post-content">
                      <span className="category">Unboxings</span>
                      <h3>AliExpress USB Power Tester</h3>
                      <p>
                        First impressions of this $12 USB multimeter from
                        AliExpress...
                      </p>
                      <div className="meta">
                        <span>1 week ago</span>
                        <span>•</span>
                        <span>$12.49</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </RecentPosts>
          </div>
        </section>

        {/* Newsletter/Subscribe Section */}
        <Newsletter>
          <div className="container">
            <div className="newsletter-content">
              <h2>Never Miss a Find</h2>
              <p>
                Get weekly updates on the latest discoveries, deals, and project
                updates.
              </p>
              <div className="newsletter-form">
                <input type="email" placeholder="Enter your email" />
                <button>Subscribe</button>
              </div>
              <p className="newsletter-note">
                No spam, just genuine finds and honest reviews.
              </p>
            </div>
          </div>
        </Newsletter>
      </Outer>
    </Layout>
  );
}
