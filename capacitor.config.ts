import type { CapacitorConfig } from "@capacitor/cli";

/**
 * APK = WebView que carga la tienda en Vercel.
 * Así el APK queda delgado y siempre muestra el catálogo en vivo.
 *
 * Override opcional antes de `npm run cap:sync`:
 *   set CAPACITOR_SERVER_URL=https://computer-x.vercel.app   (Windows)
 *   export CAPACITOR_SERVER_URL=https://computer-x.vercel.app (Mac/Linux)
 */
const serverUrl =
  process.env.CAPACITOR_SERVER_URL ??
  process.env.NEXT_PUBLIC_APP_URL ??
  "https://computer-x.vercel.app";

const config: CapacitorConfig = {
  appId: "com.computerx.app",
  appName: "ComputerX",
  webDir: "capacitor-www",
  server: {
    url: serverUrl.replace(/\/$/, ""),
    cleartext: false,
    androidScheme: "https",
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#0a0e1a",
      showSpinner: false,
    },
    StatusBar: {
      style: "LIGHT",
      backgroundColor: "#0a0e1a",
    },
  },
};

export default config;
