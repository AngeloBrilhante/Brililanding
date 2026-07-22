/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A landing page é totalmente estática — podemos exportar como site estático se quiser (`output: 'export'`).
  // Deixamos comentado para permitir `next dev` normal e futuras rotas de API (ex.: form de contato).
  // output: 'export',
};

export default nextConfig;
