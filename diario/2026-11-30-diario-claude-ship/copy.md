Estado: programado en Buffer para el martes 1 de diciembre 19:27 (Buenos Aires)

# Claude Ship, de Anthropic, revisa, corrige y aprueba código — 23 de noviembre de 2026

## Noticia base
- Fecha del hecho: 23 de noviembre de 2026 (anuncio oficial de Anthropic). Tiene 7 días: ni hoy ni ayer hubo un anuncio oficial verificable y sin cubrir, así que se amplió el rango a 7 días. No se cubrió antes en fedex.ia (el 25 nov hay otro borrador, sobre Artifacts en la app de Claude; Claude Ship es un producto distinto).
- Disponibilidad: Code Review está disponible de forma general; PR Steward y Claude Approvals están en beta. Planes Claude Team y Enterprise, repositorios de GitHub. No está para organizaciones con Zero Data Retention, configuración HIPAA o claves de cifrado gestionadas por el cliente. No menciona Pro, Max ni API. No nombra países ni regiones.
- Oficial: https://claude.com/resources/articles/introducing-claude-ship
- Prensa: https://mlq.ai/news/anthropic-launches-claude-ship-to-review-fix-and-approve-pull-requests-under-team-set-rules/ (23 nov)
- Candidatas descartadas: Gemini 4 Carbon (oficial del 10 nov, viejo), Genie 4 en Project Genie (18 nov, solo Ultra, fuera de rango), ChatGPT Health en Android y escritorio (19 nov, fuera de rango y solo EE. UU.), Z.ai GLM-5.4 (sin fuente oficial leída), Cursor agentes en la nube (27-28 nov, solo digest, sin anuncio oficial leído). No encontré anuncio oficial de hoy ni de ayer.
- Aviso: es una herramienta para equipos de desarrollo; el impacto para creadores y pequeños negocios es indirecto.

## Hooks
1. Claude revisa, corrige y aprueba código.
2. ¿Dejarías que una IA apruebe código?

## Slides
1. Portada (blanco). «Claude revisa, corrige y aprueba código.» Bajada: «Anthropic lanzó Claude Ship. Qué hace y quién puede usarlo.» Pastillas: Claude Ship · Desliza →. Objeto 3D: tres cubos (dos perla, uno plata) y un cubo azul al frente. Alt: ver slides.json.
2. Oscuro. «Claude Ship revisa y corrige código.» Cuerpo: «Según Anthropic, Code Review revisa el código y PR Steward arregla fallos y comentarios. Claude Approvals aprueba cambios según un archivo de reglas del equipo.» Objeto: tres cubos en fila, el último azul.
3. Gris. «Solo para Team y Enterprise, en GitHub.» Cuerpo: «Code Review ya está disponible y las otras dos partes están en beta. Excluye organizaciones con Zero Data Retention, HIPAA o claves propias; no especifica países.» Objeto: marco azul con cilindro blanco sobre base grafito.
4. Oscuro. «Qué cambia si tu equipo programa.» Cuerpo: «Puede delegar parte de la revisión de cambios. Anthropic recomienda empezar en modo observación, que compara las decisiones de Claude con las de tus revisores.» Objeto: tres esferas (perla, plata, azul).
5. Cierre (blanco). «¿Dejarías que una IA apruebe código?» Cuerpo: «Guarda el post y compártelo con quien programa en tu equipo.» Pastillas: Seguí a @fedex.ia · Guardar. Fuente: claude.com. Objeto: cierre.

## Caption para copiar (133 palabras + 5 hashtags)
```text
Anthropic presentó el 23 de noviembre Claude Ship, un servicio que revisa los cambios de código de un equipo, arregla fallos y puede aprobar los que cumplen sus reglas. Según la empresa, Code Review ya está disponible y PR Steward y Claude Approvals están en beta.

Funciona en repositorios de GitHub y en los planes Claude Team y Enterprise. No está disponible para organizaciones con Zero Data Retention, la configuración HIPAA o claves de cifrado propias. Anthropic no especifica en qué países está disponible.

Claude Approvals solo actúa si el equipo escribe un archivo de reglas. Anthropic recomienda empezar en modo observación, antes de hacer obligatoria su aprobación.

Si tu equipo programa, pregunta quién revisa hoy los cambios. Guarda este post y sigue a @fedex.ia para ver cada novedad de IA en español.

#InteligenciaArtificial #NoticiasIA #IAenEspañol #Anthropic #Claude
```

## Comentario 1 · Fuentes
```text
Fuentes: claude.com/resources/articles/introducing-claude-ship (anuncio oficial de Anthropic) · mlq.ai/news/anthropic-launches-claude-ship-to-review-fix-and-approve-pull-requests-under-team-set-rules (nota de prensa)
```

## Comentario 2 · Pregunta
```text
¿Quién revisa hoy los cambios de código en tu equipo: una persona, una regla o nadie?
```

## Fuentes por slide
| Slide | Fuente |
|---|---|
| 1 | Sin línea de fuente (portada) |
| 2-4 | claude.com/resources/articles/introducing-claude-ship (se muestra solo en el cierre) |
| 5 | claude.com (anuncio oficial) |

## Verificación
| Dato | Fuente donde se comprobó |
|---|---|
| Anuncio el 23 nov 2026 | claude.com (artículo oficial) y mlq.ai |
| Tres partes: Code Review (disponible), PR Steward y Claude Approvals (beta) | claude.com y mlq.ai |
| Planes Team y Enterprise, repos de GitHub | claude.com y mlq.ai |
| Exclusiones: ZDR, HIPAA, claves gestionadas por el cliente | claude.com y mlq.ai |
| Claude Approvals usa un archivo de reglas en el repo | mlq.ai (cita «a smarter CODEOWNERS file») |
| Modo observación recomendado | mlq.ai; la búsqueda web lo atribuye a Anthropic, no lo pude leer literal en la página oficial |
| Países | Ninguno nombrado en la fuente |

Dejé afuera: cifras de la nota oficial (PR fusionados, créditos de 10.000 dólares para Enterprise) y citas de clientes, por no ser necesarias; el nombre exacto del archivo de reglas (.claude/approvals.yml), que solo aparece en prensa secundaria.
