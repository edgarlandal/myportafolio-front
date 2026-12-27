<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portafolio

Landing page de una sola página: el portafolio de Software Engineer (no solo frontend). Su objetivo es que quien la visite vea los proyectos y haga contacto.

## Flujo de trabajo

Sigue estos pasos, en orden, en toda tarea que modifique el proyecto:

1. **Entender:** lee la petición y el código que toca. Si una duda cambia el resultado, pregunta.
2. **Planear:** muestra al usuario qué vas a cambiar, en qué archivos y cómo lo vas a verificar. Para un cambio puntual basta una línea.
3. **Confirmar:** espera su aprobación antes de editar. Si la petición ya describe el cambio exacto y es puntual, cuenta como aprobación.
4. **Implementar:** haz solo lo aprobado. Si el plan deja de servir, detente y vuelve al paso 2.
5. **Verificar:** completa la lista de "Antes de terminar".
6. **Reportar:** resume qué cambió, qué verificaste y qué queda pendiente.

### Commits y push

Deja los cambios sin commit para que el usuario los revise. Haz `git commit` o `git push` solo cuando lo autorice de forma explícita: muestra antes los archivos y el mensaje propuesto. Cada autorización vale para esa única acción; autorizar un commit no autoriza el push.

## Contenido

- El contenido vive en `src/data/profile.ts` y `src/data/projects.ts` y sale del CV del usuario. Todo proyecto, métrica, cliente o testimonio publicado debe venir de él; no publiques su teléfono.
- El sitio existe en español (`/es`) e inglés (`/en`). Todo texto visible, incluidos `alt` y `aria-label`, lleva ambas versiones: los de interfaz en `src/i18n/dictionaries.ts` y los de contenido junto a su dato.

## Código

- `src/app/[lang]/page.tsx` solo compone secciones; cada una es un componente en `src/components/`. Al agregar, quitar o renombrar una, actualiza el nav en `site-header.tsx`.
- La interfaz obtiene los proyectos solo con `getProjects()`. La futura API la reemplaza por dentro, sin tocar los componentes.
- Mantén la página como Server Component y pon `"use client"` solo en la pieza interactiva.
- React Compiler está activo: escribe componentes sin `useMemo`, `useCallback` ni `memo`.
- Tailwind 4 se configura en `src/app/globals.css` con `@theme`; ahí van los tokens nuevos.
- Consulta al usuario antes de agregar una dependencia.

### SOLID y clean code

Prioriza que otra persona entienda y cambie el código dentro de un año. SOLID aplicado a React:

- **Responsabilidad única:** un componente muestra una sola cosa. La lógica con estado va en un hook y el contenido (proyectos, enlaces) en datos tipados, fuera del JSX.
- **Abierto/cerrado:** agregar un proyecto es agregar un dato. Varía los componentes por composición (`children`) antes que con props booleanas.
- **Sustitución:** un componente que envuelve un elemento nativo acepta sus props y conserva su comportamiento (`ComponentProps<"a">`).
- **Segregación de interfaces:** cada componente recibe solo las props que usa.
- **Inversión de dependencias:** los datos y callbacks entran por props; los servicios externos quedan detrás de una función propia.

Crea una abstracción cuando haya un segundo uso real; hasta entonces, código directo. Usa nombres que expresen intención y comentarios que expliquen el porqué.

### Guías de frontend

- HTML semántico y WCAG 2.2 AA: un solo `h1`, encabezados en orden, contraste suficiente y todo operable con teclado.
- Diseño mobile-first.
- Core Web Vitals en verde: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Imágenes con `next/image` y fuentes con `next/font`.
- TypeScript estricto: modela los tipos en lugar de usar `any` o `as`.

## Diseño

### Interfaz nueva o rediseño

Usa siempre la skill `impeccable` (`impeccable:impeccable`) antes de escribir código de interfaz. Está declarada en `.claude/settings.json`; si no está disponible, avisa al usuario. Aplica a páginas, secciones, componentes visuales nuevos y rediseños:

1. Con la skill, presenta 2 o 3 propuestas realmente distintas en composición, tipografía y color. Explica en cada una la idea, su ventaja y su costo, y recomienda una.
2. Espera a que el usuario elija.
3. Implementa la elegida y revísala con la skill hasta resolver sus hallazgos importantes.

Un ajuste puntual (texto, espaciado, un bug) va directo, sin propuestas.

### Estilo actual

Está documentado en `DESIGN.md`; léelo antes de tocar la interfaz. Si el usuario aprueba una propuesta que lo cambie, actualízalo.

- Toda animación, incluido el scroll suave, respeta `prefers-reduced-motion`.

## Antes de terminar

1. `npm run lint` y `npm run build` pasan sin errores.
2. Si cambió la interfaz, revísala en el navegador a 375 px y 1280 px: sin scroll horizontal, con foco visible al navegar con teclado y con todos los enlaces del nav funcionando.
