import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import CartfullofXHome from 'page-components/cartfullofx-home';
import { getLocaleFromContext } from 'lib/app-config';

import nextI18NextConfig from '../../next-i18next.config.js';

export async function getStaticProps(context) {
  const { preview } = context;
  const locale = getLocaleFromContext(context);

  // For now, we'll create mock data. Later we can integrate with Crystallize CMS
  const data = {
    folder: {
      name: 'Cart Full of X'
    },
    recentPosts: [] // Will be populated from Crystallize later
  };

  return {
    props: {
      data,
      preview,
      ...(await serverSideTranslations(
        context.locale,
        ['common', 'basket'],
        nextI18NextConfig
      ))
    },
    revalidate: 1
  };
}

export default CartfullofXHome;
