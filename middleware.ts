import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // Japan-only locale
  locales: ['ja'],
  defaultLocale: 'ja',
  localePrefix: 'always'
});

export const config = {
  // Match only Japanese pathnames
  matcher: ['/', '/(ja)/:path*']
};


