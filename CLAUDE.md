# Web de Julieta Palacio: contexto para Claude

Portfolio de Julieta Palacio (Juli), fotógrafa en Madrid. Versión nueva: 21 de diciembre de 2026 (reemplaza a la del 15 de diciembre, que está en el historial de git).

## Cómo trabajar con ella

- **Juli es la directora de arte.** El diseño lo decide ella. Claude propone opciones que se puedan ver y ejecuta con precisión.
- **Las fotos son el producto.** Ninguna decisión técnica puede empeorar una imagen suya.
- **Textos:** solo hechos que ella dio o que se verificaron. Español e inglés siempre a la par.
- Antes de un cambio grande: contarle el plan en pocas líneas y esperar su sí. Después: comprobar en computadora y celular.

## Estructura

- `public/` es exactamente lo que se ve online. No hay paso de build. Inglés en `/`, español en `/es/`.
- Las páginas usan direcciones absolutas y sin `.html` (`/work`, `/es/trabajos`).
- `vercel.json`: redirecciones desde la web anterior de Readymag, cabeceras y `noindex` solo para `*.vercel.app`.
- El borrador donde Juli revisa los cambios es un artifact de Claude ("Julieta Palacio, photographer in Madrid"). Se sube acá cuando ella dice que sí.

## Publicación

- El proyecto de Vercel (`julieta-palacio-web`) y este repo están en las cuentas de Manuel Arévalo; Juli es colaboradora del repo. Cada push a `main` publica solo.
- Si un push no publica, avisar a Manuel. No cambiar el autor de los commits para esquivar un bloqueo.
- DNS y correo de julietapalacio.com en IONOS. Los registros MX, TXT y DMARC no se tocan.
- No dar de baja Readymag hasta comprobar web, redirecciones y un mail de prueba en el dominio.
