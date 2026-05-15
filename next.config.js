/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.pixabay.com' },
    ],
  },
  env: {
    DB_HOST:     process.env.DB_HOST,
    DB_PORT:     process.env.DB_PORT,
    DB_NAME:     process.env.DB_NAME,
    DB_USER:     process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    SMTP_HOST:   process.env.SMTP_HOST,
    SMTP_PORT:   process.env.SMTP_PORT,
    SMTP_USER:   process.env.SMTP_USER,
    SMTP_PASS:   process.env.SMTP_PASS,
    CONTACT_EMAIL: process.env.CONTACT_EMAIL,
  },
}

module.exports = nextConfig
