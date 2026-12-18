# Zarpa

App de entrenamiento (carrera híbrida, funcional, running y musculación) instalable en la pantalla de inicio.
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

Las cuentas nuevas usan un correo real (verificación y recuperación de contraseña por correo).
Las cuentas antiguas sin correo (`usuario@entreno-hyrox.app`) siguen entrando con su usuario y pueden
añadir su correo desde Perfil › Ajustes. Desde ahí también se puede borrar la cuenta con todos sus datos.
Política de privacidad: `privacidad.html`.
