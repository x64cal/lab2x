// Static export so the site can be hosted on GitHub Pages.
// BASE_PATH is set by the GitHub Actions workflow to "/<repo-name>".
// When you move to a custom domain, set BASE_PATH to "" (or delete it).
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
