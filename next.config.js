/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://carousell.app.link/00hFN7MuP2b',
        permanent: false,
      },
    ]
  },
}

module.exports = nextConfig
