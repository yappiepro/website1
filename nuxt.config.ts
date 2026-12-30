import tailwindcss from '@tailwindcss/vite'
import { articles } from './data/blog.js'
import { topics } from './data/knowledge/topics.js'
import { existsSync, readFileSync } from 'fs'

const blogSlugs = articles.map((article) => article.slug).filter((slug) => Boolean(slug))

const blogRoutes = blogSlugs.map((slug) => `/blog/${slug}`)
const blogPreviewRoutes = blogSlugs.map((slug) => `/blog2/${slug}`)

const blogClusters = Array.from(
  new Set(articles.map((article) => article.cluster).filter((cluster) => Boolean(cluster)))
).map((cluster) => `/blog/cluster/${cluster}`)

// Маршруты для базы знаний
const knowledgeRoutes = topics.map((topic) => `/knowledge/${topic.slug}`)

// Маршруты для постов базы знаний — читаем JSON динамически
const postsDataPath = new URL('./data/knowledge/posts-data.json', import.meta.url)
const postsData: Array<{ id: string | number }> = JSON.parse(readFileSync(postsDataPath, 'utf-8'))
const knowledgePostRoutes = postsData.map((post) => `/knowledge/post/${post.id}`)

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'],

  // Игнорировать папку scripts при сборке
  ignore: ['scripts/**', 'website1/**'],

  modules: [
    '@nuxt/icon',
    '@vueuse/nuxt',
    '@vite-pwa/nuxt',
  ],
  hooks: {
    ready(nuxt) {
      // Run after modules register their components. Nuxt can then import Icon
      // only on pages that use it, instead of prefetching it on every page.
      nuxt.hook('components:extend', (components) => {
        const icon = components.find(component =>
          component.pascalName === 'Icon' && component.filePath.replace(/\\/g, '/').includes('/@nuxt/icon/')
        )
        if (icon) icon.global = false
      })
    },
  },
  icon: {
    provider: 'iconify',
    clientBundle: {
      scan: { globInclude: ['pages/**/*.vue', 'components/**/*.vue', 'app.vue'] },
    },
    mode: 'svg',
    class: '',
    fetchTimeout: 5000,
  },

  vite: {
    base: import.meta.env.DEV ? '/' : '/',
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ['**/website1/**'],
      },
    },
    build: {
      sourcemap: false,
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (/[\\/]node_modules[\\/](vue|vue-router)[\\/]/.test(id)) return 'vendor'
          },
        },
      },
    },
    optimizeDeps: {
      include: ['lucide-vue-next'],
    },
  },

  // Inline styles needed for the initial render to avoid a blocking CSS request.
  features: {
    inlineStyles: true,
  },

  // Оптимизация CSS
  experimental: {
    appManifest: false,
    renderJsonPayloads: true,
    viewTransition: false,
    // Отключаем payload pre-fetching для SSG
    payloadExtraction: false,
  },

  alias: {
    '@': '.',
  },

  // Static Site Generation (SSG) for GitHub Pages
  ssr: true,
  nitro: {
    output: {
      publicDir: 'dist',
    },
    prerender: {
      crawlLinks: true,
      ignore: ['/admin/contacts'],
      routes: [
        '/',
        '/main2',
        '/blog-telegram',
        '/404',
        '/admin/seo',
        // '/offline',
        '/_robots.txt',
        '/blog',
        '/blog2',
        '/consultation',
        '/mentorship',
        '/networking',
        '/networking-rules',
        '/business',
        '/yappie',
        '/study',
        '/knowledge',
        '/part1',
        '/part2',
        '/part3',
        '/mice',
        '/services',
        '/services/kontent-marketing-i-socseti',
        '/services/sozdanie-sajtov',
        '/services/seo-prodvizhenie',
        '/services/internet-reklama',
        '/services/avtomatizaciya-i-chat-boty',
        '/services/kompleksnyj-marketing',
        '/services/personal-brand-promotion',
        '/services/marketing-strategy',
        '/services/marketing-audit',
        '/services/sozdanie-sajtov-petrozavodsk',
        '/services/vk-advertising',
        '/services/sales-funnel',
        '/services/avtomatizaciya-biznes-processov',
        ...knowledgeRoutes,
        ...knowledgePostRoutes,
        ...blogClusters,
        ...blogRoutes,
        ...blogPreviewRoutes,
      ],
      failOnError: true,
    },
    // Настройка заголовков для кэширования
    routeRules: {
      // Статические ресурсы - кэш 1 год
      '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/images/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/reference/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      // HTML страницы - проверка при каждом посещении
      '/': {
        prerender: true,
        headers: {
          'cache-control': 'public, max-age=0, must-revalidate',
          'Critical-CH': 'Sec-CH-Prefers-Color-Scheme',
        },
      },
      '/**': {
        headers: {
          'cache-control': 'public, max-age=0, must-revalidate',
          'Critical-CH': 'Sec-CH-Prefers-Color-Scheme',
        },
      },
    },
    // Копирование _headers в dist
    publicAssets: [
      {
        dir: 'public',
        maxAge: 31536000,
      },
      ...(existsSync(new URL('./.cache/blog-mobile-images', import.meta.url))
        ? [{ dir: '.cache/blog-mobile-images', baseURL: '/images/blog/mobile', maxAge: 31536000 }]
        : []),
    ],
  },

  // Sitemap генерируется отдельно через scripts/generate-sitemap.mjs
  // SEO мета-теги задаются вручную в useHead() на уровне страниц

  app: {
    baseURL: '/',
    head: {
      title: 'Артём Селифанов',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'author', content: 'Артём Селифанов' },
        {
          name: 'description',
          content: 'Артём Селифанов — личный бренд, веб-разработка и AI для бизнеса.',
        },
        { name: 'yandex-verification', content: '27bf0858465d6882' },
        {
          name: 'google-site-verification',
          content: 'nkHL1rKgFkFrUT52eBMxJ6dh49idk2fFznkxXrfyrxo',
        },
        { name: 'msapplication-TileColor', content: '#7c3aed' },
        { name: 'msapplication-TileImage', content: '/favicons/mstile-144x144.png' },
        { name: 'theme-color', content: '#7c3aed' },
      ],
      link: [
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/manrope-cyrillic.woff2', crossorigin: 'anonymous' },
        // Favicon для разных устройств
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicons/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicons/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicons/favicon-16x16.png' },
        // Manifest для PWA
        { rel: 'manifest', href: '/site.webmanifest' },
        // Preconnect для важных ресурсов
        { rel: 'preconnect', href: 'https://api.iconify.design', crossorigin: 'anonymous' },
        { rel: 'dns-prefetch', href: 'https://api.iconify.design' },
        // Preload изображений hero-секции для LCP задаются на уровне страницы
      ],
      // Критический CSS инлайн - убирает блокировку рендеринга
      style: [
        {
          innerHTML: `::-webkit-scrollbar{height:6px;width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff4d;border-radius:10px}::-webkit-scrollbar-thumb:hover{background:#ffffff80}`,
          tagPosition: 'head',
        },
      ],
      script: [
        // Дополнительные скрипты можно добавить здесь
      ],
      htmlAttrs: {
        lang: 'ru',
      },
    },
  },
	  runtimeConfig: {
	    public: {
	      siteUrl: 'https://artemselifanov.ru',
          formEndpoint: process.env.NUXT_PUBLIC_FORM_ENDPOINT || 'https://functions.yandexcloud.net/d4eo1fhbapr2iujhmcjv',
	      yandexMetrikaId: 107703484,
	      firebaseApiKey: process.env.NUXT_FIREBASE_API_KEY,
	      firebaseAuthDomain: process.env.NUXT_FIREBASE_AUTH_DOMAIN,
	      firebaseProjectId: process.env.NUXT_FIREBASE_PROJECT_ID,
	      firebaseStorageBucket: process.env.NUXT_FIREBASE_STORAGE_BUCKET,
      firebaseMessagingSenderId: process.env.NUXT_FIREBASE_MESSAGING_SENDER_ID,
      firebaseAppId: process.env.NUXT_FIREBASE_APP_ID,
      firebaseMeasurementId: process.env.NUXT_FIREBASE_MEASUREMENT_ID,
      firebaseVapidKey: process.env.NUXT_FIREBASE_VAPID_KEY,
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL,
      supabaseAnonKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY,
      telegramChatId: process.env.NUXT_TELEGRAM_CHAT_ID,
    },
  },
  typescript: {
    strict: true,
    typeCheck: false,
  },

  // PWA Configuration
  pwa: {
    manifest: {
      name: 'artemselifanov.ru — Личный бренд для предпринимателей и экспертов',
      short_name: 'artemselifanov',
      description: 'Помогаю предпринимателям и экспертам создать личный бренд, который продаёт',
      start_url: '/',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#7c3aed',
      orientation: 'portrait-primary',
      icons: [
        {
          src: '/favicons/android-chrome-192x192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'any maskable',
        },
        {
          src: '/favicons/android-chrome-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable',
        },
        {
          src: '/favicons/apple-touch-icon.png',
          sizes: '180x180',
          type: 'image/png',
          purpose: 'any',
        },
      ],
      categories: ['business', 'productivity'],
      lang: 'ru-RU',
    },
    maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
    generateSW: {
      navigateFallback: null,
      globPatterns: ['_nuxt/**/*.{css,woff,woff2}'],
      // Исключаем дубли 404 из precache: /404 и /404.html нормализуются в один URL
      globIgnores: ['**/404.html', '**/404/index.html', '**/404', '**/images/blog/**'],
      cleanupOutdatedCaches: true,
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/cdn\.iconify\.sh\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'iconify-cache',
            expiration: { maxEntries: 100, maxAgeSeconds: 86400 },
          },
        },
        {
          urlPattern: /^https:\/\/.*\.(jpg|jpeg|png|gif|webp|avif)$/i,
          handler: 'NetworkFirst',
          options: {
            cacheName: 'images-cache',
            networkTimeoutSeconds: 5,
            expiration: { maxEntries: 100, maxAgeSeconds: 86400 },
          },
        },
        {
          urlPattern: /^https:\/\/fonts\.(gstatic|googleapis)\.com\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'google-fonts-cache',
            expiration: { maxEntries: 30, maxAgeSeconds: 31536000 },
          },
        },
      ],
    },
    devOptions: { enabled: false },
    registerType: 'autoUpdate',
    strategies: 'generateSW',
    injectRegister: 'script',
    includeAssets: ['favicon.ico', 'favicons/apple-touch-icon.png'],
    // offlinePage: '/offline',
    client: {
      installPrompt: true,
      // Обновления проверяет plugins/pwa-update.client.ts.
      periodicSyncForUpdates: 0,
    },
  },

  // Оптимизация загрузки CSS перенесена в единый блок nitro
})
