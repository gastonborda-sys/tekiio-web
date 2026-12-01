import type { NextConfig } from 'next';
const config: NextConfig = {
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  // `/` → idioma por defecto. Redirección en la configuración (no en una página) para que funcione igual en Vercel.
  async redirects() { return [{ source: '/', destination: '/es', permanent: false }]; },
};
export default config;
