# Nómbralo

PWA para aprender nomenclatura química inorgánica. HTML, CSS y JavaScript sin dependencias, sin base de datos y sin compilación.

## Publicar con Dokploy

1. Suba esta carpeta a un repositorio de GitHub.
2. En Dokploy: **Create Service → Application**, elija el repositorio y **Build Type: Dockerfile**.
3. En **Domains**, agregue el subdominio, puerto **80** y active **HTTPS (Let's Encrypt)**.
4. Pulse **Deploy**.

HTTPS es obligatorio: sin él no funcionan ni el micrófono ni la instalación.

## Probar en su computadora

`python -m http.server 8080` dentro de la carpeta y abra `http://localhost:8080`.

## Modificar el contenido

| Qué | Dónde |
|---|---|
| Elementos, iones y compuestos | `js/datos.js` |
| Textos de las lecciones | `js/lecciones.js` |
| Reglas para nombrar y corregir | `js/motor.js` |
| Colores | `css/app.css`, primeras líneas |

Para agregar una sal basta con el par de iones: en `PARES.oxisal` escriba `,Li SO4` y la fórmula, los nombres y la explicación se generan solos.

Después de cada cambio aumente `VERSION` en `sw.js`; si no, los teléfonos seguirán usando la copia guardada.

## Voz

Usa el reconocimiento de voz del navegador (Chrome, Edge y Safari). Necesita internet y puede enviar el audio al proveedor del navegador. Si no está disponible, el estudiante responde escribiendo. El progreso se guarda solo en cada dispositivo.

Tipografía: Lexend, licencia SIL OFL 1.1 (`fonts/LICENCIA-OFL.txt`).
