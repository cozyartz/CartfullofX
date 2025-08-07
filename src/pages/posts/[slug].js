import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import Layout from 'components/layout';
import ProductShowcase from 'components/product-showcase';
import { PRODUCT_CATEGORIES } from 'lib/amazon-affiliate';
import { getLocaleFromContext } from 'lib/app-config';
import nextI18NextConfig from '../../../next-i18next.config.js';

// Sample blog post data (in real implementation, this would come from Crystallize CMS)
const BLOG_POSTS = {
  'esp32-cam-smart-bird-feeder': {
    title:
      'Kicking Off Cartfullofx: Project #1 – Building a Smart Bird Feeder (or Security!) Cam with ESP32-CAM',
    description:
      'Welcome to my first project post! Building an AI-powered camera for backyard bird watching using ESP32-CAM and Cloudflare Workers AI.',
    pubDate: new Date('2025-08-07'),
    category: 'Projects',
    tags: [
      'ESP32',
      'IoT',
      'AI',
      'Camera',
      'Bird Watching',
      'Cloudflare',
      'DIY'
    ],
    featured: true,
    difficulty: 'Intermediate',
    timeToComplete: '2-3 hours',
    materials: [
      'ESP32-CAM camera board',
      'HC-SR505 PIR Motion Sensor',
      'MicroSD card',
      'FTDI programmer',
      'Jumper wires',
      'Weatherproof enclosure'
    ],
    relatedProducts: [
      {
        id: '1',
        title: 'ESP32-CAM WiFi + Bluetooth Camera Module',
        description:
          'Ultra-compact camera module with WiFi and Bluetooth. Perfect for IoT projects and surveillance systems.',
        price: 9.99,
        productUrl: 'https://amazon.com/dp/B07S5PVZKV',
        asin: 'B07S5PVZKV',
        category: PRODUCT_CATEGORIES.ELECTRONICS,
        store: 'Amazon',
        featured: true
      },
      {
        id: '2',
        title: 'HC-SR505 Mini Infrared PIR Motion Sensor',
        description:
          'Tiny PIR motion sensor perfect for security cameras and automation projects. Ultra-low power consumption.',
        price: 6.99,
        productUrl: 'https://amazon.com/dp/B07KZW86YR',
        asin: 'B07KZW86YR',
        category: PRODUCT_CATEGORIES.ELECTRONICS,
        store: 'Amazon',
        featured: true
      }
    ],
    content: `Welcome to **Cartfullofx.com**—my online notebook for everything I buy, build, and break (and sometimes even finish). There's nothing quite like finally putting a long-hoarded gadget to use, and today's first official project post does just that: dusting off my ESP32-CAM and putting it to work as an AI-powered camera for my garden.

## Why This Project?

I love watching the birds that stop by our backyard in Michigan—and as a tinkerer, I've always wanted to log who visits and when (plus, let's be real, catch the squirrels in the act). My goal? Build a weatherproof, Wi-Fi-connected camera that snaps photos and, using cloud AI, tells me which critters have dropped by.

## What You'll Need

I'm starting simple:

### For the core of the project:
**ESP32-CAM camera board**  
This is the brains and camera in one—and it only costs a few bucks!

### Planning security camera upgrades later?
**HC-SR505 Mini Infrared PIR Motion Sensor**  
This tiny, cheap sensor is great for motion-detecting smart cams (here for my next build).

> **Heads up:** Product links below are Amazon affiliate links—if you buy something after clicking, it helps support Cartfullofx (for more gadgets, snacks, or domain renewals—no extra cost to you!)

## Project Roadmap

**Step 1:** Get the ESP32-CAM snapping photos at regular intervals.

**Step 2:** Send those images up to the cloud (I'll use Cloudflare Workers/AI).

**Step 3:** Run object (or bird!) detection with AI, powered by models like ResNet-50.

**Step 4:** Display the results and best photos in a simple dashboard—so I can see who stopped by, and when.

## Why ESP32-CAM?

It's small, it's cheap, it's Wi-Fi ready, and the image quality is surprisingly good for the price. There's a huge ecosystem of open source code for it, and it's a classic for both IoT beginners and advanced builders.

## Why Cloudflare AI?

Big companies use cloud AI for surveillance—but now it's accessible for hobbyists, too. Cloudflare's Workers AI lets anyone run powerful models (like object or animal detection) at low cost, without a heavy duty server at home.

## So… Is This Security Cam or Bird Nerd Cam?

Honestly? Both. Right now I'm focused on a fun bird feeder monitor, but I'll definitely be adding motion sensors and security features (so keep an eye out for that project update!).

## Stay Tuned

If you love birds, projects, or want to follow an honest journey with hardware and coding (mistakes, dead ends, and "aha!" moments included), bookmark this site! Future posts will cover:

- Wiring up the ESP32-CAM
- Setting up Cloudflare Workers AI  
- Building a simple (but mobile-friendly) photo dashboard
- Lessons learned, bugs, and ideas for improvements

Thanks for reading the very first post on **Cartfullofx.com**!

If you have suggestions, want to see more sensor/camera builds, or just want to say hi, leave a comment.

Happy building—and happy birdwatching! 🐦📹`
  }
};

export default function BlogPostPage({ post, preview }) {
  if (!post) {
    return (
      <Layout title="Post Not Found" description="This blog post doesn't exist">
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
          <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>📝</div>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            Post Not Found
          </h1>
          <p style={{ color: '#b0bec5', marginBottom: '2rem' }}>
            Sorry, this blog post doesn't exist or has been moved.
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

  const formattedDate = post.pubDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <Layout
      title={post.title}
      description={post.description}
      image={`https://cartfullofx.com/og/blog-${post.slug}.png`}
    >
      <div
        style={{
          background:
            'linear-gradient(135deg, #0a0e13 0%, #151922 50%, #1a1f2b 100%)',
          minHeight: '100vh',
          color: '#ffffff'
        }}
      >
        {/* Blog Post Header */}
        <div
          style={{
            textAlign: 'center',
            padding: '4rem 2rem 2rem',
            maxWidth: '800px',
            margin: '0 auto'
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginBottom: '2rem',
              flexWrap: 'wrap'
            }}
          >
            <span
              style={{
                background: 'rgba(100, 255, 218, 0.2)',
                color: '#64ffda',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '600'
              }}
            >
              {post.category}
            </span>
            <span
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#b0bec5',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.9rem'
              }}
            >
              {formattedDate}
            </span>
            {post.difficulty && (
              <span
                style={{
                  background: 'rgba(255, 193, 7, 0.2)',
                  color: '#ffc107',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.9rem'
                }}
              >
                {post.difficulty}
              </span>
            )}
          </div>

          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              marginBottom: '1rem',
              lineHeight: '1.2'
            }}
          >
            {post.title}
          </h1>

          <p
            style={{
              fontSize: '1.2rem',
              color: '#b0bec5',
              lineHeight: '1.6'
            }}
          >
            {post.description}
          </p>
        </div>

        {/* Blog Post Content */}
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '2rem'
          }}
        >
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              padding: '2rem',
              lineHeight: '1.8',
              fontSize: '1.1rem'
            }}
          >
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2
                    key={index}
                    style={{
                      fontSize: '1.8rem',
                      fontWeight: '700',
                      marginTop: '2rem',
                      marginBottom: '1rem',
                      color: '#64ffda'
                    }}
                  >
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3
                    key={index}
                    style={{
                      fontSize: '1.4rem',
                      fontWeight: '600',
                      marginTop: '1.5rem',
                      marginBottom: '0.5rem',
                      color: '#1de9b6'
                    }}
                  >
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('**Step ')) {
                return (
                  <p
                    key={index}
                    style={{
                      fontWeight: '600',
                      marginBottom: '1rem',
                      color: '#ffffff'
                    }}
                  >
                    {paragraph}
                  </p>
                );
              }
              if (paragraph.startsWith('> **')) {
                return (
                  <blockquote
                    key={index}
                    style={{
                      background: 'rgba(100, 255, 218, 0.1)',
                      borderLeft: '4px solid #64ffda',
                      padding: '1rem',
                      margin: '1rem 0',
                      borderRadius: '0 8px 8px 0',
                      fontStyle: 'italic'
                    }}
                  >
                    {paragraph.replace('> ', '')}
                  </blockquote>
                );
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <li
                    key={index}
                    style={{
                      marginBottom: '0.5rem'
                    }}
                  >
                    {paragraph.replace('- ', '')}
                  </li>
                );
              }
              if (paragraph.trim()) {
                return (
                  <p
                    key={index}
                    style={{
                      marginBottom: '1rem'
                    }}
                  >
                    {paragraph}
                  </p>
                );
              }
              return null;
            })}
          </div>
        </div>

        {/* Related Products */}
        {post.relatedProducts && post.relatedProducts.length > 0 && (
          <div style={{ padding: '0 0 4rem' }}>
            <ProductShowcase
              products={post.relatedProducts}
              title="Products Used in This Project"
              subtitle="The components and tools I'm using for this build"
              showFilters={false}
              showLoadMore={false}
              initialItemsCount={10}
            />
          </div>
        )}
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  const paths = Object.keys(BLOG_POSTS).map((slug) => ({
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

  const post = BLOG_POSTS[params.slug];

  if (!post) {
    return {
      notFound: true
    };
  }

  return {
    props: {
      post: {
        ...post,
        slug: params.slug
      },
      preview: !!preview,
      ...(await serverSideTranslations(
        context.locale,
        ['common'],
        nextI18NextConfig
      ))
    },
    revalidate: 300 // 5 minutes
  };
}
