import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useRouter } from 'next/router';
import Layout from 'components/layout';
import ProductShowcase, { sampleProducts } from 'components/product-showcase';
import { PRODUCT_CATEGORIES } from 'lib/amazon-affiliate';
import { getLocaleFromContext } from 'lib/app-config';
import nextI18NextConfig from '../../../next-i18next.config.js';

const CATEGORY_CONFIGS = {
  projects: {
    title: 'Projects',
    description: 'Build logs, experiments, how-tos, and DIY adventures',
    emoji: '⚡',
    color: 'from-blue-600 to-purple-600',
    keywords: ['DIY', 'build', 'project', 'experiment', 'how-to', 'maker']
  },
  'finds-hauls': {
    title: 'Finds & Hauls',
    description:
      "Costco runs, Sam's Club discoveries, and online treasure hunts",
    emoji: '🛍️',
    color: 'from-green-600 to-emerald-600',
    keywords: ['Costco', 'Sams Club', 'haul', 'find', 'discovery', 'shopping']
  },
  unboxings: {
    title: 'Unboxings',
    description: 'First impressions of new gear and gadgets',
    emoji: '📦',
    color: 'from-orange-600 to-red-600',
    keywords: ['unboxing', 'first impression', 'new', 'review', 'gadget']
  },
  deals: {
    title: 'Deals & Discounts',
    description: 'Sales alerts, price drops, and coupon codes',
    emoji: '💸',
    color: 'from-pink-600 to-rose-600',
    keywords: ['deal', 'sale', 'discount', 'coupon', 'price drop', 'bargain']
  },
  reviews: {
    title: 'Reviews',
    description: 'Long-term honest thoughts and recommendations',
    emoji: '⭐',
    color: 'from-yellow-600 to-amber-600',
    keywords: ['review', 'opinion', 'recommendation', 'experience', 'honest']
  },
  gear: {
    title: 'Random Gear',
    description: "Cool or useful stuff that doesn't fit elsewhere",
    emoji: '🎲',
    color: 'from-indigo-600 to-violet-600',
    keywords: ['gear', 'gadget', 'tool', 'accessory', 'random', 'misc']
  }
};

export default function CategoryPage({ category, products, preview }) {
  const router = useRouter();

  if (router.isFallback) {
    return (
      <Layout title="Loading..." description="Loading category page...">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '50vh',
            color: '#ffffff'
          }}
        >
          Loading...
        </div>
      </Layout>
    );
  }

  if (!category) {
    return (
      <Layout
        title="Category Not Found"
        description="This category doesn't exist"
      >
        <div
          style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            color: '#ffffff',
            background:
              'linear-gradient(135deg, #0a0e13 0%, #151922 50%, #1a1f2b 100%)',
            minHeight: '100vh'
          }}
        >
          <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>🔍</div>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            Category Not Found
          </h1>
          <p style={{ color: '#b0bec5', marginBottom: '2rem' }}>
            Sorry, this category doesn't exist or has been moved.
          </p>
          <a
            href="/"
            style={{
              color: '#64ffda',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >
            ← Back to Home
          </a>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      title={`${category.title} | Cart Full of X`}
      description={category.description}
      image={`https://cartfullofx.com/og/category-${category.slug}.png`}
    >
      <div
        style={{
          background:
            'linear-gradient(135deg, #0a0e13 0%, #151922 50%, #1a1f2b 100%)',
          minHeight: '100vh',
          paddingTop: '2rem'
        }}
      >
        {/* Category Header */}
        <div
          style={{
            textAlign: 'center',
            padding: '4rem 2rem 2rem',
            maxWidth: '800px',
            margin: '0 auto'
          }}
        >
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
            {category.emoji}
          </div>
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: '700',
              marginBottom: '1rem',
              background: `linear-gradient(135deg, ${category.color})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: '#ffffff'
            }}
          >
            {category.title}
          </h1>
          <p
            style={{
              fontSize: '1.2rem',
              color: '#b0bec5',
              lineHeight: '1.6',
              marginBottom: '2rem'
            }}
          >
            {category.description}
          </p>

          {/* Category Stats */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2rem',
              flexWrap: 'wrap',
              marginBottom: '2rem'
            }}
          >
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '1rem 2rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div
                style={{
                  color: '#64ffda',
                  fontWeight: '700',
                  fontSize: '1.5rem'
                }}
              >
                {products.length}
              </div>
              <div style={{ color: '#78909c', fontSize: '0.9rem' }}>
                Products
              </div>
            </div>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '1rem 2rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div
                style={{
                  color: '#64ffda',
                  fontWeight: '700',
                  fontSize: '1.5rem'
                }}
              >
                {products.filter((p) => p.featured).length}
              </div>
              <div style={{ color: '#78909c', fontSize: '0.9rem' }}>
                Featured
              </div>
            </div>
          </div>
        </div>

        {/* Products Showcase */}
        <div style={{ padding: '0 0 4rem' }}>
          <ProductShowcase
            products={products}
            title=""
            subtitle=""
            showFilters={false}
            showLoadMore={true}
            initialItemsCount={9}
          />
        </div>
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  const paths = Object.keys(CATEGORY_CONFIGS).map((slug) => ({
    params: { slug }
  }));

  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps(context) {
  const { params, preview } = context;
  const locale = getLocaleFromContext(context);

  const category = CATEGORY_CONFIGS[params.slug];

  if (!category) {
    return {
      notFound: true
    };
  }

  // Filter sample products by category
  // In real implementation, fetch from Crystallize CMS
  const categoryProducts = sampleProducts.filter((product) => {
    const productCategoryKey = Object.keys(PRODUCT_CATEGORIES).find(
      (key) => PRODUCT_CATEGORIES[key].name === product.category?.name
    );
    return (
      productCategoryKey?.toLowerCase().replace('_', '-') ===
      params.slug.replace('s', '')
    );
  });

  return {
    props: {
      category: {
        ...category,
        slug: params.slug
      },
      products: categoryProducts,
      preview: !!preview,
      ...(await serverSideTranslations(
        context.locale,
        ['common', 'product'],
        nextI18NextConfig
      ))
    },
    revalidate: 300 // 5 minutes
  };
}
