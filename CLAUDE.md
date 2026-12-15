# Web de Julieta Palacio: contexto para Claude

Portfolio de Julieta Palacio (Juli), fotógrafa y directora de arte en Madrid. Primera versión: 15 de diciembre de 2026.

## Cómo trabajar con ella

- **Juli es la directora de arte.** El diseño lo decide ella. Claude mide, propone opciones que se puedan ver (no descritas) y ejecuta con precisión. No imponer un estilo propio.
- **Las fotos son el producto.** Ninguna decisión técnica (recorte, compresión, animación) puede empeorar una imagen suya. Cuando algo es cuestión de gusto, elige ella entre opciones numeradas o manda la suya.
- **Textos:** solo hechos que ella dio o que se verificaron. Sobrios, en primera persona, sin remates de marketing. Español e inglés siempre a la par. Nada de testimonios, cifras o premios inventados.
- No publicar una foto sin saber qué muestra. En los textos alternativos, lo que no se sabe qué es se describe sin nombrarlo.
- Antes de un cambio grande: contarle el plan en pocas líneas y esperar su sí.
- Después de cada cambio: comprobar en 1440, 820 y 390 de ancho, sin desborde horizontal ni errores de JavaScript.

## Estado (15 dic 2026)

- Publicada en dirección provisoria: https://julieta-palacio-web.vercel.app (lleva `noindex` hasta estar en el dominio definitivo).
- `julietapalacio.com` sigue en Readymag y no se toca hasta que Juli dé la web por terminada. Hoy el dominio sin `www` da error.
- El proyecto de Vercel (`julieta-palacio-web`) y este repo están en las cuentas de Manuel Arévalo; Juli es colaboradora del repo. Cada push a `main` publica solo.
- Las ramas que no son `main` generan una vista previa aparte en Vercel; la web publicada no cambia.
- Si un push no publica, avisar a Manuel: el panel de Vercel lo ve él. No cambiar el autor de los commits para esquivar un bloqueo.

## Estructura

- `src/data.mjs`: única fuente de textos y datos (proyectos, categorías, encargos, contacto). Lo marcado BORRADOR espera confirmación de Juli.
- `src/style.css`, `src/app.js`: diseño y comportamiento. Clases con prefijo `jp-`.
- `src/images.json` y `public/img/<proyecto>/NN-800.jpg` / `NN-1600.jpg`: los genera `build/images.py` a partir de una carpeta de originales.
- `build/build.mjs`: arma `public/` (22 páginas, sitemap, robots) y `preview/index.html` (vista previa de un solo archivo, no se sube).
- `vercel.json`: redirecciones 301 desde las direcciones de Readymag y cabeceras.
- Rutas: español en `/`, `/trabajo/<proyecto>/`, `/info/`; inglés en `/en/`, `/en/work/<proyecto>/`, `/en/info/`.

Para probar: `node build/build.mjs` y servir `public/` con cualquier servidor estático.

## Diseño actual y de dónde sale

Se midieron 22 webs de fotógrafos y directores de arte (cuatro japonesas). Lo que quedó:

- **Portada en tira** (referencia: photoyoshi.com, adaptada): todas las fotos a alto completo en una fila horizontal; la del centro en color, las vecinas apagadas; abajo la categoría en grande con su cantidad de fotos. Segundo modo, "Índice": lista de proyectos con desenfoque por distancia.
- **La web no tiene paleta propia:** el fondo y el texto toman la luz de cada proyecto (`bg` / `ink` en `data.mjs`).
- **Filas de fotos pegadas, sin separación,** como en su web de Readymag. Clic en una foto abre el visor.
- **Tipografía:** la pedida es Neue Haas Grotesk Display por Adobe Fonts. Falta el ID del Web Project de Juli: va en `site.adobeKit` (estilos 55 Roman, 65 Medium, 75 Bold). Hasta entonces se ve Inter Tight, alojada en `public/fonts/`. Libre Caslon Text para textos largos.
- **Encargos sin precios,** discretos, en la página Info.

## Borradores que Juli tiene que confirmar

- Categorías de la tira y su reparto (`cats` y `cat` de cada proyecto).
- Foto de portada (`cover`, `second`) y colores (`bg`, `ink`) de cada proyecto, para el modo Índice.
- Nombres y textos de los encargos.
- Traducción al español de su texto de presentación.
- Si las categorías van en inglés también en la versión en español.

## Pendientes

- ID del Web Project de Adobe Fonts.
- Retrato de Juli para la página Info.
- Fotogramas de los dos videos (Estraperlo, Art of the title): hoy Art of the title usa una placa tipográfica.
- Descripción, cliente y año de Macarena, Andrea, PAU Coworking y Las pepas (su web anterior no los tenía).
- Estraperlo: tres imágenes del collage no se incluyeron. Que ella diga cuáles van.
- Las fotos se bajaron de Readymag a 2400 px. Si pasa originales, regenerar con `build/images.py`.
- Formulario de contacto (hoy: mail, Instagram, LinkedIn, SoundCloud), imagen Open Graph de 1200 × 630 y favicon definitivo.
- Cambio de dominio, en este orden: web terminada → mover el DNS copiando antes los registros de correo → comprobar web, redirecciones y un mail de prueba → recién ahí dar de baja Readymag.
