# Web de Julieta Palacio

Sitio estático, sin framework. Español en `/`, inglés en `/en/`.

- `src/data.mjs`: única fuente de textos y datos (proyectos, encargos, contacto). Lo que dice BORRADOR lo revisa Juli.
- `src/style.css`, `src/app.js`: diseño y comportamiento.
- `src/images.json`: medidas de cada foto. Lo genera `build/images.py` junto con las versiones de 800 y 1600 px en `public/img/`.
- `build/build.mjs`: arma el HTML en `public/` (y una vista previa de un solo archivo en `preview/`).
- `vercel.json`: redirecciones desde las direcciones de la web anterior y cabeceras.

Para cambiar un texto: editar `src/data.mjs` y subir a `main`. Vercel ejecuta `npm run build` y publica.

Mientras la web está en una dirección `*.vercel.app` lleva `noindex` por cabecera; desaparece sola en el dominio definitivo.
