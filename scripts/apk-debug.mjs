/**
 * Compila APK debug (Windows: gradlew.bat / Mac-Linux: ./gradlew).
 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const androidDir = resolve(root, "android");

if (!existsSync(androidDir)) {
  console.error("Falta la carpeta android/. Ejecuta primero: npx cap add android && npm run cap:sync");
  process.exit(1);
}

const isWin = process.platform === "win32";
const gradlew = isWin ? "gradlew.bat" : "./gradlew";

const result = spawnSync(gradlew, ["assembleDebug"], {
  cwd: androidDir,
  stdio: "inherit",
  shell: isWin,
  env: process.env,
});

if ((result.status ?? 1) === 0) {
  console.log(
    "\nAPK listo:\n  android/app/build/outputs/apk/debug/app-debug.apk\n",
  );
}

process.exit(result.status ?? 1);
