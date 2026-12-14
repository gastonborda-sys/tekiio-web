import type { NextConfig } from 'next';
const config: NextConfig = {
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  // `/` → idioma por defecto. Redirección en la configuración (no en una página) para que funcione igual en Vercel.
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }, { key: 'Permissions-Policy', value: `camera=(), microphone=(${process.env.NEXT_PUBLIC_FEEDBACK?.trim().toLowerCase() === 'true' ? 'self' : ''}), geolocation=()` }] }];
  },
  async redirects() { return [{ source: '/', destination: '/es', permanent: false }, { source: '/:lang/soluciones/:path*', destination: '/:lang/servicios/:path*', permanent: true }]; },
};
export default config;
