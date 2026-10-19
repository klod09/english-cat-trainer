import {defineConfig,devices} from '@playwright/test';

// Только фиктивный локальный API: тесты не используют настоящий Supabase/SMTP.
export default defineConfig({
 testDir:'./tests/e2e-participants',outputDir:'./test-results/participants',fullyParallel:true,workers:process.env.CI?2:undefined,
 use:{baseURL:'http://127.0.0.1:4174',launchOptions:{executablePath:process.env.PLAYWRIGHT_CHROMIUM_PATH,args:['--no-sandbox']}},
 webServer:{command:'node node_modules/vite/bin/vite.js --mode e2e --host 127.0.0.1 --port 4174 --strictPort',port:4174,reuseExistingServer:false,
  env:{VITE_SUPABASE_URL:'http://127.0.0.1:54321',VITE_SUPABASE_PUBLISHABLE_KEY:'test-public-key'}},
 projects:[{name:'desktop',use:{...devices['Desktop Chrome']}},{name:'mobile',use:{...devices['iPhone 13'],defaultBrowserType:'chromium'}}],
});
