import React from 'react';
import {
  createAffiliateLink,
  PriceTracker,
  StoreUtils
} from 'lib/amazon-affiliate';
import {
  Card,
  ProductImage,
  ProductInfo,
  PriceSection,
  ActionButtons,
  DealBadge,
  StoreBadge,
  CategoryTag
} from './styles';

export default function ProductCard({
  title,
  description,
  image,
  price,
  originalPrice,
  productUrl,
  asin,
  category,
  store,
  featured = false,
  dealExpiry = null,
  affiliateTag = null,
  onClick = null
}) {
  const affiliateLink = createAffiliateLink(productUrl || asin, affiliateTag);
  const storeName = store || StoreUtils.getStoreFromUrl(productUrl || '');
  const storeIcon = StoreUtils.getStoreIcon(storeName);

  const discountPercent =
    originalPrice && price
      ? PriceTracker.calculateDiscount(originalPrice, price)
      : 0;

  const isGoodDeal =
    originalPrice && price
      ? PriceTracker.isGoodDeal(originalPrice, price)
      : false;

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Track click analytics here if needed
      window.open(affiliateLink, '_blank', 'noopener,noreferrer');
    }
  };

  const formatExpiry = (date) => {
    if (!date) return null;
    const expiryDate = new Date(date);
    const now = new Date();
    const diffTime = expiryDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) return 'Expired';
    if (diffDays === 1) return 'Ends today!';
    if (diffDays <= 3) return `${diffDays} days left`;
    return null;
  };

  return (
    <Card
      className={`${featured ? 'featured' : ''} ${
        isGoodDeal ? 'good-deal' : ''
      }`}
      onClick={handleCardClick}
    >
      {/* Deal Badge */}
      {isGoodDeal && <DealBadge>🔥 {discountPercent}% OFF</DealBadge>}

      {/* Store Badge */}
      <StoreBadge>
        <span className="icon">{storeIcon}</span>
        <span className="name">{storeName}</span>
      </StoreBadge>

      {/* Product Image */}
      <ProductImage>
        {image ? (
          <img src={image} alt={title} loading="lazy" />
        ) : (
          <div className="placeholder">
            <span>📦</span>
          </div>
        )}
      </ProductImage>

      <ProductInfo>
        {/* Category Tag */}
        {category && (
          <CategoryTag
            className={category.color || 'from-gray-600 to-gray-700'}
          >
            {category.icon} {category.name}
          </CategoryTag>
        )}

        {/* Title & Description */}
        <h3 className="title">{title}</h3>
        {description && <p className="description">{description}</p>}

        {/* Price Section */}
        <PriceSection>
          <div className="prices">
            {price && (
              <span className="current-price">
                {PriceTracker.formatPrice(price)}
              </span>
            )}
            {originalPrice && originalPrice > price && (
              <span className="original-price">
                {PriceTracker.formatPrice(originalPrice)}
              </span>
            )}
          </div>

          {dealExpiry && (
            <div className="expiry">⏰ {formatExpiry(dealExpiry)}</div>
          )}
        </PriceSection>

        {/* Action Buttons */}
        <ActionButtons>
          <button
            className="btn-primary"
            onClick={(e) => {
              e.stopPropagation();
              window.open(affiliateLink, '_blank', 'noopener,noreferrer');
            }}
          >
            {storeName === 'Amazon' ? 'View on Amazon' : `Check ${storeName}`}
            <span className="icon">→</span>
          </button>

          {asin && (
            <button
              className="btn-secondary"
              onClick={(e) => {
                e.stopPropagation();
                navigator.clipboard.writeText(affiliateLink);
                // Show toast notification
              }}
            >
              Copy Link
            </button>
          )}
        </ActionButtons>

        {/* Affiliate Disclosure */}
        <div className="disclosure">
          <small>
            As an Amazon Associate, I earn from qualifying purchases. Price and
            availability may change.
          </small>
        </div>
      </ProductInfo>
    </Card>
  );
}
