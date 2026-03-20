export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/cart/', '/checkout/'],
    },
    sitemap: 'https://fenix-book.com/sitemap.xml',
  }
}