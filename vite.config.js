import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// CSP blocks injected/third-party scripts (XSS would otherwise read the token in web storage).
// Build only: the dev server injects an inline React Refresh script that script-src 'self' would block.
function csp(apiUrl) {
  const policy = [
    "default-src 'self'",
    "script-src 'self'",
    // A relative API URL is same-origin, already covered by 'self'.
    `connect-src 'self'${/^https?:\/\//.test(apiUrl) ? ` ${new URL(apiUrl).origin}` : ''}`,
    "img-src 'self' data: https://res.cloudinary.com https://images.unsplash.com https://vietqr.app",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
  return {
    name: 'csp',
    apply: 'build',
    transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policy }, injectTo: 'head-prepend' }],
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), csp(env.VITE_API_URL || 'http://localhost:8080')],
  }
})
