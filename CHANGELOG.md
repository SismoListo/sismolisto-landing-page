# Changelog — SismoListo Landing Page

Registro de cambios del proyecto SismoListo.
Se utilizan Semantic Versioning y Conventional Commits.

## [1.1.0] — 2026-11-27

### Added
- Experiencia móvil interactiva completa integrada en la web: elección de espacio con 4 selectores dependientes (`Sede`, `Pabellón`, `Piso`, `Ambiente`) y alta de espacios, evaluación guiada de 5 pasos con validación obligatoria, registro/edición de riesgos con fotografía o mediante `Omitir foto`, mapa interactivo con 4 filtros (`Todo`, `Riesgos`, `Zonas seguras`, `Rutas`) y navegación por teclado, rutas normales y alternas, micro-simulacros de 60 segundos en dos etapas (`SITUACIÓN` e `IMPREVISTO`) con temporizador y pausa/reanudación, checklist con hoja inferior para agregar ítems, historial filtrable, recomendaciones priorizadas y tablero `Mi preparación`.
- Distribución oficial local de la tipografía **Inter Variable** (`public/assets/fonts/inter/*.woff2`) junto a su licencia **SIL Open Font License 1.1** (`LICENSE.txt`).

### Changed
- Fidelidad visual integral respecto a los mockups de Figma en escritorio (1440×900), móvil (375×812) y vistas de aplicación (360×800), eliminando puntos finales en titulares, reemplazando emojis del sistema por iconos SVG y ajustando el orden canónico de secciones.
- Limpieza del repositorio publicado retirando artefactos internos de QA, cachés y documentos temporales, conservando únicamente la aplicación bajo `public/`, el workflow de GitHub Pages y la documentación esencial.
- Actualización de `README.md`, `VERSION.md` y `.gitignore`.

### Fixed
- Validación obligatoria en la evaluación del entorno (`eval-next`) impidiendo avanzar o finalizar sin respuesta seleccionada.
- Posicionamiento `position: fixed` en los diálogos modales `<dialog>` y comportamiento exclusivo garantizado en el acordeón de preguntas frecuentes (`HU-024 E2`).
- Ocultamiento de la barra inferior móvil, el FAB y el botón `Volver arriba` en pantallas donde no corresponden.
- Eliminación de dependencias externas a Google Fonts que generaban errores de red en entornos restringidos.

## [1.0.0] — 2026-11-16

### Changed
- Migración de la Landing Page a una única estructura modular bajo `public/` y `public/assets/`.
- Configuración del workflow `.github/workflows/deploy-pages.yml` para desplegar `public/` en GitHub Pages (PR #8 y PR #9).

## [0.1.0] — 2026-11-07

### Added
- Primera implementación del Landing Page de SismoListo en HTML5, CSS3 modular y JavaScript (PR #3 y PR #4).
