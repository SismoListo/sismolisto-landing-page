# SismoListo

Landing Page y experiencia web interactiva de **SismoListo**, solución académica de preparación situacional ante sismos desarrollada en el curso **1ASI0385 — IHC y Tecnologías Móviles** de la Universidad Peruana de Ciencias Aplicadas (UPC, 2026-2).

- **Sitio publicado (GitHub Pages):** https://sismolisto.github.io/sismolisto-landing-page/
- **Versión oficial:** `v1.1.0` (27 de noviembre de 2026)

## Propuesta de valor

SismoListo ayuda a reconocer riesgos en espacios habituales, identificar zonas seguras, consultar rutas situacionales, practicar decisiones bajo presión mediante micro-simulacros de 60 segundos y dar seguimiento al progreso personal de preparación.

## Segmentos objetivo

- **Estudiantes universitarios:** evaluación rápida al cambiar de aula o laboratorio, zonas seguras por pabellón y micro-simulacros breves entre clases.
- **Trabajadores de oficina:** identificación de objetos que pueden caer, rutas alternas por piso y checklist de preparación personal.

## Funcionalidades principales

- **Landing Page informativa y educativa:** propuesta de valor, problemática sísmica en Lima y Callao, proceso en 4 pasos, vista previa de funcionalidades, comparativa, beneficios filtrables, testimonios, recursos preventivos, guías descargables, preguntas frecuentes y contacto.
- **Experiencia móvil interactiva integrada:**
  - Elección de espacio con selectores dependientes (`Sede`, `Pabellón`, `Piso`, `Ambiente`) y alta de espacios personalizados.
  - Evaluación guiada del entorno en 5 pasos con validación obligatoria y guardado de avance.
  - Registro y edición de riesgos con fotografía o mediante `Omitir foto` y descripción.
  - Mapa interactivo con filtros (`Todo`, `Riesgos`, `Zonas seguras`, `Rutas`), zoom, detalle por marcador y cálculo de ruta normal o alterna.
  - Micro-simulacros de 60 segundos con situación inicial, imprevisto, temporizador, pausa/continuación y retroalimentación inmediata.
  - Checklist personal con hoja inferior para agregar ítems, historial filtrable, recomendaciones priorizadas y tablero `Mi preparación`.

## Tecnologías

- **HTML5** semántico y accesible.
- **CSS3** modular (20 hojas bajo `public/assets/styles/`, sin frameworks externos) con diseño responsive verificado de 320 px a 1440 px y orientación horizontal.
- **JavaScript** nativo (ES Modules) con persistencia local en navegador.
- **Tipografía:** Inter Variable alojada localmente (`public/assets/fonts/inter/`, licencia SIL OFL 1.1).

## Estructura del proyecto

```text
.github/
  workflows/deploy-pages.yml   # Despliegue automático de public/ en GitHub Pages
public/
  index.html                   # Punto de entrada único
  favicon.ico
  assets/
    fonts/inter/               # Fuente Inter Variable (.woff2) y licencia SIL OFL 1.1
    icons/                     # Favicon SVG
    images/                    # Recursos gráficos e ilustraciones
    scripts/                   # main.js, app.js y acceptance.js
    styles/                    # styles.css y 20 módulos CSS por responsabilidad
CHANGELOG.md
CONTRIBUTING.md
README.md
VERSION.md
```

## Ejecución local

Desde la raíz del repositorio:

```powershell
py -m http.server 8000 --directory public
```

Luego abrir `http://localhost:8000/` en el navegador. No requiere backend ni instalación de dependencias externas para su ejecución.

## Equipo

- Aguilar Aguayo, Jeferson Renzo
- Alminagorda Capcha, Gian Franco
- Espinoza Ricaldi, Ángel
- Homola, Tomás
- Jimenez Abarca, Cristian John
- Vallejos Salazar, Dusting Jhair

## Advertencia académica

Esta aplicación es un prototipo académico. El registro, inicio de sesión, formulario de contacto, modo sin conexión, planos esquemáticos y rutas de evacuación son **simulaciones locales en navegador** y **no sustituyen planos oficiales, señalización institucional ni protocolos de emergencia de INDECI o Defensa Civil**.
