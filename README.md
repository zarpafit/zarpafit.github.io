# Entreno

App de entrenamiento (Hyrox, CrossFit y musculación) instalable en la pantalla de inicio.
Web estática en GitHub Pages, con Firebase Authentication (usuario y contraseña) y Firestore.

## Archivos
- `index.html`: la app.
- `fb.js`: inicio de sesión y base de datos (Firebase 13.5.1 empaquetado, sin CDN).
- `firebase-config.js`: aquí va el firebaseConfig del proyecto.
- `manifest.webmanifest`, `sw.js`, `icons/`: lo que la hace instalable y usable sin conexión.
- `firestore.rules`: reglas de seguridad para pegar en la consola de Firebase.

## Datos
- `users/{uid}/items/{id}`: entrenos y ajustes de cada persona (solo los ve su dueño).
- `board/{uid}`: nombre, puntos y retos para la liga (lo leen todos los que han entrado).

El usuario se guarda en Firebase como `usuario@entreno-hyrox.app` (un correo ficticio), así que
la contraseña no se puede recuperar por correo: si alguien la olvida, se cambia desde la consola de Firebase.
