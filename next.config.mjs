/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fonts load via <link> at runtime; skip build-time inlining so builds
  // work in restricted/CI environments.
  optimizeFonts: false,
};
export default nextConfig;
