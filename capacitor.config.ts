// capacitor.config.ts
import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.yourname.mynovel',
  appName: '私の小説',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};
export default config;