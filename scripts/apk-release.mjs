/**
 * Compila APK release (requiere keystore configurado para Play Store).
 * Para pruebas internas, usa `npm run apk:debug`.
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

const result = spawnSync(gradlew, ["assembleRelease"], {
  cwd: androidDir,
  stdio: "inherit",
  shell: isWin,
  env: process.env,
});

process.exit(result.status ?? 1);
