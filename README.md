# Paquete JUNIOR PLAY SMART para APK (Android / Android TV)

Este paquete contiene la estructura base para compilar **JUNIOR PLAY SMART** como aplicación Android (`.apk`).

## Estructura incluida
- `www/index.html`: Reemplázalo con el código completo de `JUNIOR PLAY SMART` del chat anterior.
- `www/manifest.json`: Manifiesto PWA / Web App.
- `capacitor.config.json`: Configuración de Capacitor con soporte para `cleartext` y `allowMixedContent` (útil para flujos `.m3u8` / `.ts`).

## Pasos para generar el APK con Capacitor (recomendado)
1. Asegúrate de tener **Node.js** y **Android Studio** instalados.
2. En una carpeta de trabajo, crea el proyecto e instala Capacitor:
   ```bash
   npm init -y
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init "JUNIOR PLAY SMART" "com.juniorplaysmart.tv" --web-dir=www
   ```
3. Copia el contenido de la carpeta `www` de este ZIP dentro de tu carpeta `www/`.
4. Agrega la plataforma Android y compila el APK:
   ```bash
   npx cap add android
   npx cap copy android
   npx cap open android
   ```
5. En Android Studio, ve a **Build > Build Bundle(s) / APK(s) > Build APK(s)** para obtener tu archivo `app-debug.apk` (o firma el APK/AAB para distribución).
