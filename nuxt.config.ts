// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
    css: [
    '@/assets/scss/app.scss'
  ],
  postcss: { // CSS 屬性加上瀏覽器相容性前綴
    plugins: {
      autoprefixer: true
    }
  },
   app: {
       head: {
          link: [
              { rel: 'stylesheet', href: 'https://use.typekit.net/wel8ibk.css' },
              { rel: 'stylesheet', href: 'https://unpkg.com/aos@next/dist/aos.css' },
            ],
          script: [
            
            { src: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js" },
            { src: "https://unpkg.com/aos@next/dist/aos.js" },
             
          ],
        }
   },
    modules: [
      'nuxt-swiper','@hypernym/nuxt-gsap',
    ],
    swiper: {
      modules: ['navigation', 'pagination', 'effect-creative' ]
    },
    gsap: {
      extraPlugins: {
        scrollTrigger: true,
      },
    },
    vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @import "@/assets/scss/_color.scss";
            @import "@/assets/scss/_variables.scss";
          `
        }
      }
    }
  }
})
