// capacitor.config.ts
import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.yourname.mynovel',
  appName: '私の小説',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
  },
  server: {
    androidScheme: 'https',
    allowNavigation: [
      '*',
      '/',
      '/chapters/*',
    ],
    iosScheme: 'capacitor',
    hostname: 'localhost',
  },
};

export default config;
