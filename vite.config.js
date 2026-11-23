import { fileURLToPath, URL } from 'node:url'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const PRELOAD_FONT = /inter-latin-wght-normal-[\w-]+\.woff2$/

function preloadFont() {
  let base = '/'
  return {
    name: 'collabspace:preload-font',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml(html, { bundle }) {
      const font = Object.keys(bundle ?? {}).find((fileName) => PRELOAD_FONT.test(fileName))
      if (!font) return html
      return [
        {
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'font',
            type: 'font/woff2',
            href: `${base}${font}`,
            crossorigin: '',
          },
          injectTo: 'head',
        },
      ]
    },
  }
}

function apiOriginFrom(env) {
  if (!env.VITE_API_URL) {
    throw new Error('VITE_API_URL is missing. Copy .env.example to .env and set the API address.')
  }
  return new URL(env.VITE_API_URL).origin
}

function contentSecurityPolicy(apiOrigin) {
  const policy = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    `img-src 'self' data: ${apiOrigin}`,
    `connect-src 'self' ${apiOrigin}`,
    "media-src 'self'",
    "manifest-src 'self'",
    "worker-src 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ')

  return {
    name: 'collabspace:content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
        injectTo: 'head-prepend',
      },
    ],
  }
}

export default defineConfig(({ mode }) => {
  const apiOrigin = apiOriginFrom(loadEnv(mode, process.cwd(), 'VITE_'))

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
      preloadFont(),
      contentSecurityPolicy(apiOrigin),
    ],
    server: {
      proxy: {
        '/api': { target: apiOrigin, changeOrigin: true, secure: true },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      target: 'es2022',
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'react-vendor',
                test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
              },
              {
                name: 'icons',
                test: /node_modules[\\/]lucide-react[\\/]/,
              },
              {
                name: 'app-data',
                test: /src[\\/](data|lib|api)[\\/]/,
              },
            ],
          },
        },
      },
    },
  }
})
