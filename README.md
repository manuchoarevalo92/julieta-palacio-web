# Web de Julieta Palacio

Sitio estático. Español en `/`, inglés en `/en/`. Lo que hay en `public/` es exactamente lo que se ve online: no hay paso de build.

- Cada cambio que se sube a `main` lo publica Vercel solo.
- `vercel.json`: redirecciones desde las direcciones de la web anterior (Readymag) y cabeceras. En las direcciones `*.vercel.app` agrega `noindex`.
- Dominio: `www.julietapalacio.com`. DNS y correo en IONOS; los registros de correo (MX, SPF, DMARC) no se tocan.
- La versión anterior del diseño (15 dic 2026) está en el historial de git.
- Si un cambio en `main` no aparece publicado, revisar en Vercel que exista un deployment para ese commit.
