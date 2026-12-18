/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // WebP at the size each screen needs. (AVIF is ~20% smaller but far slower to encode on first request.)
    formats: ["image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
}

export default nextConfig
