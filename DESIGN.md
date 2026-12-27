---
name: Portafolio
description: Una sala de exposición donde los proyectos cuelgan como obras.
colors:
  wall: "#c8cfd0"
  paper: "#ffffff"
  room: "#f2f5f5"
  ink: "#20282b"
  ink-soft: "#465257"
  floor: "#8b9698"
  accent: "#2f5d50"
  accent-deep: "#234a3f"
typography:
  display:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "clamp(3.5rem, 17vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  lead:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
  lead-compact:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
  brand:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
  title:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
  body:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
rounded:
  control: "3px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
  walk-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    size: "56px"
  walk-button-hover:
    backgroundColor: "{colors.accent}"
  label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "16px 20px"
---

# Design System: Portafolio

## Overview

**Creative North Star: "La sala de exposición"**

La página es una sala: el nombre está en la pared, los proyectos cuelgan enmarcados y el visitante camina a lo largo del muro. Es semiformal y de pocos colores; el trabajo es lo que destaca.

**Key Characteristics:**

- Grises fríos y un solo acento, verde oscuro.
- Marcos gruesos con paspartú blanco y fichas de sala debajo.
- Cada sección es una superficie completa de un solo color.

## Colors

### Primary

- **Verde sala** (#2f5d50): acción principal, enlaces de las fichas y fondo de contacto.

### Neutral

- **Muro** (#c8cfd0): fondo del encabezado y la galería.
- **Sala clara** (#f2f5f5): fondo de "Sobre mí" y zócalo.
- **Papel** (#ffffff): paspartú y fichas.
- **Tinta** (#20282b): texto, marcos y controles. **Tinta suave** (#465257): datos secundarios sobre papel o sala clara.
- **Piso** (#8b9698): franja de controles y líneas divisorias.

**The One Accent Rule.** El verde es el único color; lo demás es neutro. El color adicional solo entra dentro de los marcos, con las capturas reales.

## Typography

Schibsted Grotesk en toda la página; la jerarquía sale del tamaño y el peso (400, 600 y 700). La monoespaciada del sistema se usa solo para código.

## Layout

Desde 1024 px la galería se recorre en horizontal, con márgenes de 64 px y 80 px entre obras. La primera obra es mayor (592 px) que las demás (488 px). Por debajo de 1024 px las obras se apilan; el margen es de 20 px en móvil y 64 px desde 640 px.

## Elevation & Depth

Solo lo que cuelga del muro proyecta sombra:

- **Marco** (`0 18px 26px rgb(32 40 43 / 0.27)`).
- **Ficha** (`0 3px 6px rgb(32 40 43 / 0.19)`).

## Shapes

Esquinas rectas en marcos y fichas; 3 px en los controles. Los marcos llevan borde de 14 px en tinta.

## Components

- **Obra:** marco con imagen, diagrama o código, y ficha con título, resumen, papel, año, tecnologías y enlaces. En escritorio se ilumina al entrar en la vista (`light-up`); con movimiento reducido aparece iluminada.
- **Controles del recorrido:** botones de 56 px sobre el piso. Al llegar al extremo se atenúan con `aria-disabled` y conservan el foco.
- **Botón principal:** verde con texto blanco; se oscurece al pasar el cursor.
- **Foco:** contorno de 3 px en tinta, o en blanco sobre verde.

## Do's and Don'ts

### Do:

- **Do** mostrar los proyectos sin interfaz con un diagrama o un fragmento de código.
- **Do** mantener las fichas legibles en todo momento; solo el marco cambia de luz.

### Don't:

- **Don't** agregar un segundo color de acento.
- **Don't** usar sombras fuera de marcos y fichas.
