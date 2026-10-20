import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig(({mode})=>({server:{hmr:mode==='e2e'?false:undefined},plugins:[react(),tailwind(),VitePWA({registerType:'prompt',includeAssets:['cat.svg','icon-192.png','icon-512.png'],manifest:{name:'English Trainer: Cat Edition',short_name:'Cat English',lang:'ru',description:'Учим английский вместе с котиком',theme_color:'#F97316',background_color:'#FFF8F0',display:'standalone',start_url:'/',icons:[{src:'/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]},workbox:{globPatterns:['**/*.{js,css,html,svg,png,woff2}'],navigateFallback:'index.html',cleanupOutdatedCaches:true}})]}));
