---
name: "Aula Java & Spring Boot — Design System"
description: "Sistema de diseño minimalista y luminoso para el aula virtual de 15 días de Java y Spring Boot de Day y Rafael, con temas intercambiables y colores compartidos para seguimiento y evaluaciones."
---

## Overview

El aula virtual está diseñada para que **Day (Dayanara)** y **Rafael** sigan su plan intensivo de 15 días aprendiendo Java y Spring Boot (3 horas diarias: 1 h de video, 1 h 30 min de práctica y 30 min de ejercicios). La interfaz prioriza la claridad, el enfoque diario y el seguimiento mutuo sin distracciones.

El estilo es **minimalista y limpio**: fondos claros con mucho espacio en blanco, tarjetas con esquinas suavemente redondeadas y el color reservado exclusivamente para detalles funcionales (barras de progreso, casillas por persona, etiquetas de evaluación y bordes activos). Incluye dos personalidades visuales intercambiables según quién use la PC —el tema pastel fresco inspirado en NewJeans para Day y el tema sobrio en azul acero para Rafael— manteniendo intactos los colores identitarios de cada uno en las vistas compartidas.

## Colors

La paleta combina roles semánticos accesibles para superficies y texto con los colores personales de Day y Rafael, más los colores comunes para notas y evaluaciones.

- **Tema de Day (pastel):** Fondo blanco crema (`#FBFAF7`), celeste pastel (`#9CC9F0`) como color principal, rosado pastel (`#F7B7CF`) como acento, lila suave (`#CDBDF2`) para detalles y azul marino suave (`#2E3A59`) para texto.
- **Tema de Rafael (sobrio):** Fondo gris muy claro (`#F6F7F9`), azul acero (`#5B8DEF`) como color principal, verde menta (`#8FD3B6`) como acento y gris oscuro (`#1D2330`) para texto, con soporte opcional de modo oscuro.
- **Colores comunes:** Evaluaciones en lila (`#9C7FE0`), notas aprobadas desde 13 en verde (`#5FB98A`), en riesgo 11–12 en ámbar (`#E8B04B`) y desaprobado menor a 11 en coral (`#E57373`). En comparativas, Day siempre usa `#9CC9F0` y Rafael siempre usa `#5B8DEF`.

```yaml
colors:
  day-bg: "#FBFAF7"
  day-primary: "#9CC9F0"
  day-accent: "#F7B7CF"
  day-lilac: "#CDBDF2"
  day-text: "#2E3A59"
  rafa-bg: "#F6F7F9"
  rafa-primary: "#5B8DEF"
  rafa-accent: "#8FD3B6"
  rafa-text: "#1D2330"
  eval-lilac: "#9C7FE0"
  grade-pass: "#5FB98A"
  grade-risk: "#E8B04B"
  grade-fail: "#E57373"
  light:
    primary: "#1A58B7"
    on-primary: "#FFFFFF"
    primary-container: "#D8E2FF"
    on-primary-container: "#001A43"
    secondary: "#4D5E84"
    on-secondary: "#FFFFFF"
    surface: "#FBFAF7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6F7F9"
    surface-container: "#EDEDF6"
    surface-container-high: "#E7E7F0"
    on-surface: "#2E3A59"
    on-surface-variant: "#5A657E"
    outline: "#737784"
    outline-variant: "#E2E5EE"
  dark:
    primary: "#AEC6FF"
    on-primary: "#002E6B"
    primary-container: "#35466B"
    on-primary-container: "#D8E2FF"
    secondary: "#B5C6F2"
    on-secondary: "#1E3053"
    surface: "#111319"
    surface-container-lowest: "#0C0E14"
    surface-container-low: "#191B22"
    surface-container: "#1D1F26"
    surface-container-high: "#282A30"
    on-surface: "#E1E2EA"
    on-surface-variant: "#C3C6D4"
    outline: "#8D909E"
    outline-variant: "#2E323D"
```

## Typography

Se emplea **Nunito** para titulares y etiquetas por su trazo redondo y amigable, **Commissioner** para textos de lectura y descripciones por su alta legibilidad, y **Source Code Pro** para bloques de código Java/Spring Boot, tiempos y métricas numéricas (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Nunito"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.2px
  code-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

El aula utiliza una grilla fluida centrada con un ancho máximo de `1160px` en escritorio, dejando márgenes generosos alrededor del contenido. La escala de espaciado parte de una base de `4px` con ritmo principal de `8px` (`16px` entre controles internos, `24px` dentro de tarjetas, `32px` entre secciones principales).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 32px
```

## Elevation & Depth

Se evita el exceso de sombras pesadas. La jerarquía visual se logra mediante **capas tonales suaves** (`surface` → `surface-container-lowest` en tarjetas blancas) combinadas con **bordes sutiles de 1px** (`outline-variant`). El día activo o la tarjeta destacada utiliza un borde de acento en el color principal del usuario activo.

## Shapes

Las formas son suaves y amigables, con radios generosos en tarjetas (`16px` a `20px`) y botones o etiquetas tipo píldora (`9999px`) para casillas de verificación por persona, stickers de evaluación y selectores de tema.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son ligeras y rápidas (`120ms` para cambios de estado en casillas y botones; `220ms` para cambios de tema o apertura de detalles). Se respeta `prefers-reduced-motion` y solo se animan `opacity`, `transform` y `color`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tono:** Cercano, claro y motivador, sin tecnicismos innecesarios en la navegación. En el tema de Day se permiten mensajes breves de ánimo al completar un día (ej. `"Día 3 listo ✿"`). En el tema de Rafael el tono es directo y sobrio.
- **Capitalización:** Oración normal (*sentence case*) en títulos, botones y etiquetas.
- **Botones de acción:** Verbos claros orientados a la acción (`"Marcar como visto"`, `"Exportar avance"`, `"Guardar bitácora"`).
- **Números y fechas:** Escala de notas de `0` a `20`, tiempos en formato `1 h 30 min`, porcentajes con `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
