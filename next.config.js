/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    ELEVENLABS_API_KEY: process.env.ELEVENLABS_API_KEY,
    TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN,
    TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER,
    WHATSAPP_API_URL: process.env.WHATSAPP_API_URL,
    WHATSAPP_TOKEN: process.env.WHATSAPP_TOKEN,
    EMAN_WHATSAPP: process.env.EMAN_WHATSAPP,
    GMAIL_USER: process.env.GMAIL_USER,
    GMAIL_PASS: process.env.GMAIL_PASS,
    EMAN_EMAIL: process.env.EMAN_EMAIL,
  },
}

module.exports = nextConfig
