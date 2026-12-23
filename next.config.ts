import type { NextConfig } from 'next';
import { withIntlayer } from 'next-intlayer/server';

const nextConfig: NextConfig = {
  transpilePackages: ['intlayer', '@intlayer/types'],
  experimental: {
    // `app/global-not-found.tsx`: the localized 404 of unmatched URLs
    globalNotFound: true,
    // Tells the bundler to tree-shake these specific packages
    optimizePackageImports: ['intlayer', '@intlayer/types'],
  },
};

export default withIntlayer(nextConfig);
