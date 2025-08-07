import App from 'next/app';
import { DefaultSeo } from 'next-seo';
import { QueryClient, QueryClientProvider } from 'react-query';
import { appWithTranslation } from 'next-i18next';

import { AuthProvider } from 'components/auth';
import { SettingsProvider } from 'components/settings-context';
import { BasketProvider } from 'components/basket';
import { simplyFetchFromGraph } from 'lib/graph';
import { getLocaleFromContext, defaultLocale } from 'lib/app-config';

import nextI18NextConfig from '../../next-i18next.config.js';

const queryClient = new QueryClient();

function MyApp({ Component, pageProps, commonData }) {
  const { mainNavigation, locale } = commonData;

  /**
   * SEO settings for Cart Full of X
   */
  const SEOSettings = {
    title: 'Cart Full of X - Personal Discoveries & Gear Reviews',
    description:
      'Exploring finds, hauls, projects, and gear - from Costco runs to tech experiments. Real discoveries from a tinkerer, deal-hunter, and hobbyist.',
    openGraph: {
      type: 'website',
      locale: locale?.appLanguage || 'en-US',
      url: 'https://cartfullofx.com/',
      site_name: 'Cart Full of X',
      title: 'Cart Full of X - Personal Discoveries & Gear Reviews',
      description:
        'Exploring finds, hauls, projects, and gear - from Costco runs to tech experiments.',
      images: [
        {
          url: 'https://cartfullofx.com/static/xlogo640.png',
          width: 640,
          height: 640,
          alt: 'Cart Full of X Logo'
        }
      ]
    },
    twitter: {
      cardType: 'summary_large_image'
    },
    additionalMetaTags: [
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1.0'
      },
      {
        name: 'theme-color',
        content: '#0a0e13'
      }
    ]
  };

  return (
    <>
      <DefaultSeo {...SEOSettings} />
      <QueryClientProvider client={queryClient}>
        <SettingsProvider mainNavigation={mainNavigation}>
          <AuthProvider>
            <BasketProvider locale={locale}>
              <Component {...pageProps} />
            </BasketProvider>
          </AuthProvider>
        </SettingsProvider>
      </QueryClientProvider>
    </>
  );
}

MyApp.getInitialProps = async function (appContext) {
  const appProps = await App.getInitialProps(appContext);

  try {
    const locale = getLocaleFromContext(appContext.router);

    /**
     * Get shared data for all pages
     * - Tenant settings
     * - Main navigation
     */
    const {
      data: {
        tenant,
        mainNavigation: { children: mainNavigation }
      }
    } = await simplyFetchFromGraph({
      query: `
        query COMMON_DATA($language: String!) {
          mainNavigation: catalogue(language: $language, path: "/") {
            children {
              type
              name
              path
            }
          }

          tenant(language: $language) {
            name
          }
        }
      `,
      variables: {
        language: locale.crystallizeCatalogueLanguage
      }
    });

    return {
      ...appProps,
      commonData: {
        locale,
        tenant,
        mainNavigation: mainNavigation?.filter((i) => !i.name.startsWith('_'))
      }
    };
  } catch (error) {
    console.error(error);
    console.warn('Could not fetch common page data');

    // Fallback values with custom CartfullofX navigation
    return {
      ...appProps,
      commonData: {
        mainNavigation: [
          { name: 'Projects', path: '/category/projects', type: 'folder' },
          {
            name: 'Finds & Hauls',
            path: '/category/finds-hauls',
            type: 'folder'
          },
          { name: 'Unboxings', path: '/category/unboxings', type: 'folder' },
          { name: 'Deals', path: '/category/deals', type: 'folder' },
          { name: 'Reviews', path: '/category/reviews', type: 'folder' },
          { name: 'Gear', path: '/category/gear', type: 'folder' }
        ],
        locale: defaultLocale,
        tenant: { name: 'Cart Full of X' }
      }
    };
  }
};

export default appWithTranslation(MyApp, nextI18NextConfig);
