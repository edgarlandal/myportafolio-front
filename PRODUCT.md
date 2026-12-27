# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Reclutadores que evalúan perfiles de ingeniería de software. Necesitan entender rápido quién es la persona, ver sus proyectos y decidir si la contactan o descargan su CV.

## Product Purpose

Portafolio de Software Engineer, en una sola página. Abarca ingeniería de software en general; frontend es solo una parte. Tiene éxito cuando un reclutador revisa los proyectos y hace contacto.

## Capabilities and Constraints

- Contenido en español e inglés, con selector de idioma.
- Los proyectos se agregan de forma dinámica mediante una API simple.
- Supuesto, pendiente de confirmar: API propia con base de datos; lectura pública y escritura protegida con una clave secreta. Proveedor sin decidir.
- Stack existente: Next.js 16 (App Router), React 19, Tailwind 4.

## Evidence on Hand

- El CV del dueño es la fuente de `src/data/profile.ts` y `src/data/projects.ts`: experiencia, métricas, tecnologías y estudios.
- Proyectos principales: Jireh CRM (backend público; el frontend aún no está subido), Job List y My Wallet (repositorios públicos).
- Aún no están en el código, y se publican como "en desarrollo": presupuestos y facturas (Jireh CRM), agenda de entrevistas y reporte semanal (Job List), avisos por correo (My Wallet).
- Los otros tres trabajos de la galería salen de su experiencia laboral, sin capturas ni enlaces.
- Pendientes: capturas de los proyectos, y un CV en PDF sin teléfono para ofrecer su descarga.
- No hay testimonios. No inventarlos.

## Product Principles

- El trabajo real va antes que las afirmaciones sobre uno mismo.
- Un reclutador con poco tiempo encuentra proyectos y contacto sin buscar.
- Agregar un proyecto no requiere cambiar el diseño ni el código.
- Los dos idiomas tienen la misma calidad y el mismo contenido.

## Accessibility & Inclusion

WCAG 2.2 AA.
