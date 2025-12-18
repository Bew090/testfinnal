// // https://nuxt.com/docs/api/configuration/nuxt-config
// import tailwindcss from "@tailwindcss/vite";
// import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
// export default defineNuxtConfig({
//   ssr: false,
//   compatibilityDate: '2025-07-15',
//   devtools: { enabled: true },
//   css: ['~/assets/css/main.css'],
//   vite: {
//     plugins: [
//       tailwindcss(),
//       vuetify({ autoImport: true }),
//     ],
    
//   },
  
// });


// nuxt.config.ts
import tailwindcss from "@tailwindcss/vite";
import vuetify from 'vite-plugin-vuetify';

export default defineNuxtConfig({
  ssr: false,css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  vite: {
    plugins: [
      tailwindcss(),
      vuetify({ autoImport: true }),
    ],
   
  },
});
