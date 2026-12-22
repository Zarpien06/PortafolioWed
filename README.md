# Oscar Cruz · Portafolio

[Español](https://oscarcruzdev.netlify.app/) · [English](https://oscarcruzdev.netlify.app/en/) · [GitHub](https://github.com/Zarpien06) · [Credly](https://www.credly.com/users/oscar-cruz.bacef29c/badges/credly)

![Oscar Cruz, desarrollador full stack en Bogotá](public/social-es.jpg)

Portafolio personal bilingüe con experiencia, proyectos, formación y una hoja de vida de una página por idioma. El filtro **En línea** muestra las demos y los sitios públicos. Las fichas de trabajo interno utilizan ilustraciones con datos de ejemplo.

## Desarrollo

Con Node.js 22.12 o posterior y npm, instala las dependencias y abre el servidor local.

```sh
npm ci
npm run dev
```

La dirección local predeterminada es [localhost:5173](http://localhost:5173). El comando reconstruye las páginas al cambiar módulos importados por el generador. Para cambios en la plantilla, el CSS o recursos públicos, reinicia el comando y recarga la página.

## Verificación

```sh
npm run lint
npm test
npx playwright install chromium firefox webkit
npm run test:browser
npm run preview
```

- `npm test` compila el sitio, revisa rutas, enlaces internos, etiquetas canónicas, traducciones, datos estructurados, mapa del sitio y la extensión de los PDF.
- `npm run test:browser` usa la última compilación en el puerto 4187 para Chromium. Para Firefox o WebKit, define la variable de entorno `BROWSER` como `firefox` o `webkit` y vuelve a ejecutar la misma prueba. Usan los puertos 4191 y 4192. Comprueba anchos de pantalla, navegación, cambio de tema e idioma, teclado, filtros, copia del correo y descarga del CV. También ejecuta reglas automáticas de accesibilidad con axe. Se puede indicar un Chromium local mediante `CHROMIUM_PATH`.
- Las pruebas automáticas se complementan con revisión visual y navegación manual.

## De la V1 a la V2

La tarjeta **Mi evolución** en Experiencia abre `/evolucion/` o `/en/journey/`. La primera portada se reconstruyó a partir del código del 9 de septiembre de 2025, sin la edad ni los datos de contacto. La segunda muestra el rediseño de diciembre de 2026. Las capturas en español son históricas. La cronología y los textos alternativos están en los dos idiomas.

Usa los botones V1 y V2 para ver una portada completa. El botón Comparar centra el separador. Se puede mover con el dedo, el ratón o las flechas del teclado. Sin JavaScript aparecen ambas imágenes seguidas. La tarjeta de la portada usa una miniatura independiente.

Las tres notas técnicas en Habilidades explican la sincronización con Flutter y SQLite, la revisión de documentación con IA local y las comprobaciones antes de publicar una demo. Los ejemplos usan datos ficticios.

## Simulador de punto de venta

Abre `/demo/pos/` o `/en/demo/pos/` en el servidor local o en el despliegue. Selecciona Cumbre, registra la venta, conecta la caja y reenvía el recibo. También puedes registrar varias ventas antes de conectarte. Comprueba los contadores de pendientes y sincronizadas.

El ejemplo funciona en memoria, con títulos y precios ficticios. El interruptor simula el estado de la conexión. La recarga borra la sesión y ningún dato se envía fuera de la página. Para explicar el caso sin JavaScript, las dos versiones incluyen texto y enlaces en el HTML.

## Edición

| Archivo | Responsabilidad |
| --- | --- |
| `src/content.js` | Perfil, experiencia, enlaces públicos, credenciales y avisos de privacidad |
| `src/projects.js` | Catálogo en dos idiomas. Los tres primeros proyectos aparecen en la portada y en el CV |
| `src/App.jsx` y `src/Artwork.jsx` | Componentes de página e ilustraciones SVG |
| `src/Evolution.jsx` y `src/journey.css` | Cronología, comparación de portadas y estilos de las notas |
| `src/notes.js` y `src/Note.jsx` | Notas técnicas en ambos idiomas y flujo de sincronización |
| `src/Demo.jsx`, `src/Books.jsx` y `src/demo.css` | Simulador, portadas de libros y estilos |
| `src/register.js` y `src/demo.js` | Reglas del ejemplo y controles del navegador |
| `src/index.css` | Temas, tipografía, diseño adaptable y preferencias de movimiento |
| `src/main.js` y `public/theme.js` | Navegación, preferencias locales, búsqueda y portapapeles |
| `scripts/site.jsx` | HTML, metadatos, datos estructurados, alternativos de idioma y sitemap |
| `scripts/resume.js` | Composición de los PDF y enlaces de contacto |
| `netlify.toml` | Entorno de compilación y redirecciones |
| `scripts/delivery.js` | Precarga de la tipografía, CSS de portada y cabeceras de Netlify |

Para agregar un proyecto, usa un identificador estable, escribe ambas versiones del caso y define una portada en `Artwork.jsx`. Incluye un repositorio solo si es público. Revisa los títulos, los enlaces y las dos hojas de vida antes de publicar.

## Publicación y búsquedas

Netlify ejecuta `npm run build` y publica `dist/`. React genera el HTML en la compilación y Vite prepara los recursos. Las páginas se leen sin ejecutar JavaScript. Cada proyecto cuenta con su propia URL y enlaces a la versión equivalente en el otro idioma. Las vistas previas de Netlify llevan `noindex`. La dirección de las imágenes para redes y los enlaces del PDF se adapta a `DEPLOY_PRIME_URL` durante la revisión. Las URL canónicas y el sitemap apuntan al sitio de producción.

Las portadas incluyen el CSS compilado y todas las páginas aplican el tema guardado antes del primer renderizado. El generador calcula las huellas SHA-256 de esos bloques y escribe la política de seguridad en `dist/_headers`. Los permisos para el panel de Netlify se limitan al contexto `deploy-preview`. Si cambian sus estilos, comprueba su origen y contenido antes de actualizar la huella. Las pruebas de navegador aplican la política generada en la última compilación.

El dominio de producción se define en `src/content.js` y se referencia en `public/robots.txt` y en el CV. Se conservan los métodos de verificación de Google. Tras publicar, revisa las URL principales y el mapa [sitemap.xml](https://oscarcruzdev.netlify.app/sitemap.xml) en las consolas de búsqueda. La verificación del dominio es independiente de la analítica de visitantes.

El generador también crea `/llms.txt` como índice opcional de lectura. Para comprobar la visibilidad tras el lanzamiento, revisa la indexación de las dos portadas, un proyecto y una nota. Compara consultas, impresiones y clics a lo largo del tiempo. Las vistas previas deben conservar `noindex` y cada versión pública debe apuntar a su propia URL canónica.

## Recursos y privacidad

El sitio utiliza fuentes locales DM Sans e IBM Plex Mono mediante Fontsource, iconos de Lucide y Simple Icons, y el contorno de Colombia de Natural Earth mediante world-atlas. Las licencias de las fuentes se copian en `dist/assets/`. El avatar 3D y el favicon interpretan el diseño del avatar original del repositorio. Se incluyen versiones SVG, PNG e ICO y un manifiesto de iconos para móviles.

El tema elegido se guarda en el navegador. El sitio enlaza directamente al correo y a los perfiles profesionales. No envía formularios a un servidor ni incorpora etiquetas de seguimiento. Si cambia el tratamiento de datos, revisa los avisos en ambos idiomas.
