# AGENT.md

## Proyecto

Obelisco es una web para una empresa creativa que ofrece servicios de avisos corporativos, avisos luminosos, impresion publicitaria, merchandising, diseno de branding y desarrollo web.

La meta principal del proyecto es presentar la empresa con una presencia visual fuerte, clara y comercial, mostrando tanto servicios fisicos como servicios digitales en una misma experiencia de marca.

## Objetivo del sitio

Construir una web moderna, responsiva y visualmente memorable que:

- presente los servicios principales de Obelisco;
- comunique confianza, criterio visual y capacidad de produccion;
- ayude a captar clientes potenciales;
- permita evolucionar luego hacia catalogo, formularios, integraciones o CMS si hace falta.

## Stack tecnologico

Stack aprobado para este proyecto:

- JavaScript
- HTML
- CSS
- Tailwind CSS
- React
- Node.js

Stack real actual del repo:

- Vite
- React 19
- Tailwind CSS 4
- Node.js para entorno de desarrollo y build
- `lucide-react` para iconografia
- `gsap` para animaciones cuando aporten valor real

## Direccion del producto

La empresa ofrece una mezcla de servicios fisicos y digitales. La web debe tratar ambas lineas como parte de una misma marca:

- Avisos corporativos
- Avisos luminosos
- Carteles y lonas
- Ropa y articulos corporativos
- Tarjetas y stickers
- Branding
- Diseno visual
- Desarrollo web

El tono de la marca debe sentirse:

- profesional;
- creativo;
- directo;
- visualmente fuerte;
- orientado a negocio, no a discurso abstracto.

## Criterios de UX y diseno

- Evitar layouts genericos de agencia.
- Priorizar una identidad visual con caracter.
- Mantener foco comercial: mostrar que la empresa resuelve necesidades reales.
- Equilibrar inspiracion visual con claridad de lectura.
- Cuidar mucho la version mobile.
- Usar animacion solo cuando mejore la percepcion del producto.
- No convertir toda la experiencia en un bloque de texto; apoyar el mensaje con piezas, secciones, ejemplos visuales y ritmos claros.

## Lineamientos tecnicos

- Mantener el proyecto en React con componentes simples y legibles.
- Usar Tailwind como base de estilos.
- Evitar dependencias innecesarias.
- Usar `gsap` solo para motion intencional.
- Preferir componentes reutilizables cuando aparezca repeticion real.
- Conservar el codigo facil de editar para futuras sesiones.

## Estado actual del repo

El proyecto ya esta montado con Vite y tiene esta base:

- `src/App.jsx`
- `src/main.jsx`
- `src/index.css`
- `package.json`
- `tailwind.config.js`
- `postcss.config.js`
- `vite.config.js`

Actualmente ya existe una landing inicial con enfoque en servicios creativos, branding y web. Antes de hacer cambios grandes, revisar el contenido y la direccion visual existente para decidir si se evoluciona o se reestructura.

## Convenciones de trabajo

- Hacer cambios pequenos y verificables.
- Mantener consistencia entre el mensaje comercial y la UI.
- Si se agrega una nueva seccion, debe tener una razon clara dentro del recorrido del usuario.
- Si se cambia el tono visual, actualizar tambien copies, espaciados y jerarquia para que todo se sienta coherente.
- Favorecer contenido concreto sobre frases vacias de agencia.

## Comandos utiles

- `npm.cmd install`
- `npm.cmd run dev`
- `npm.cmd run build`
- `npm.cmd run preview`

Nota: en este entorno PowerShell puede bloquear `npm.ps1`, asi que preferir `npm.cmd`.

## Preferencias para futuras sesiones

- Asumir que el usuario quiere implementacion directa, no solo propuestas.
- Cuando se trabaje copy de marketing, priorizar ofertas concretas.
- Cuando se hagan cambios visuales, validar desktop y mobile.
- Si se proponen mejoras, intentar apoyarlas en el stack ya instalado antes de sumar nuevas librerias.

## Contexto adicional que seria util sumar despues

Este archivo ya sirve como base. Si mas adelante se quiere afinar, conviene agregar:

- nombre exacto de la empresa tal como debe verse en la web;
- paleta o referencias visuales preferidas;
- ciudades o mercados donde opera;
- servicios mas rentables o prioritarios;
- CTA principal deseado: WhatsApp, formulario, llamada, Instagram u otro;
- ejemplos reales de productos o trabajos para convertirlos en casos o galerias.
