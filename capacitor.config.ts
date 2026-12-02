import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kelompok1.belajartawakal',
  appName: 'Belajar Tawakal',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  android: {
    backgroundColor: '#F6F2E9',
    allowMixedContent: false
  }
};

export default config;
