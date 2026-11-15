/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // The CV used to live here; keep old links working.
        source: '/images/projects/ReyResume.pdf',
        destination: '/cv.pdf',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
