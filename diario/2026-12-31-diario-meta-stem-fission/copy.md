Estado: programado en Buffer para el sábado 2 de enero 06:27 (Buenos Aires)

# Meta Stem Fission — 2026-12-31

## Noticia base
- Hecho: Meta publicó Stem Fission, modelo de código abierto que separa una canción en voz, batería, bajo y otros. Primera cobertura de prensa: 29 de diciembre de 2026 (aiweekly.co, 07:59 UTC). El repo de Hugging Face tiene su primer commit el 26 de diciembre y la última modificación el 30; Meta no publica una fecha de lanzamiento. El paper es del 17 de diciembre. No hay noticia más fuerte y sin cubrir de hoy ni de ayer (30 y 31), así que se amplió el rango a 7 días.
- Disponibilidad: código y pesos con licencia MIT en GitHub y Hugging Face, sin acceso restringido. Requiere Python 3.11+ y se recomienda GPU (v1-Large 7 GB bf16, v1-Small 4 GB). Meta no especifica países.
- Oficial: github.com/facebookresearch/stem-fission y huggingface.co/facebook/stem-fission
- Prensa: aiweekly.co/alerts/meta-open-sources-stem-fission-four-stem-music-separator

## Hooks
1. Separa la voz de cualquier canción.
2. Una canción, cuatro pistas, gratis.

## Slides
1. Portada (blanco). Meta · 29 de diciembre. «Separa la voz de cualquier canción.» Bajada: «Meta publicó Stem Fission. Qué hace y qué necesitas.» Pastillas: Stem Fission / Desliza →. Objeto: cuatro bloques de distinta altura, uno azul. Alt: Ilustración 3D de cuatro bloques de distinta altura, uno azul, sobre una base.
2. (oscuro) «Stem Fission divide una canción en cuatro pistas.» Según Meta, separa voz, batería, bajo y el resto de los instrumentos. Otro modelo quita la reverb de una voz aislada. Objeto: un disco grande y cuatro discos finos, uno azul. Alt: Ilustración 3D de un disco grande a la izquierda y cuatro discos finos apilados a la derecha, uno azul.
3. (gris) «Es gratis, pero hay que instalarlo.» El código y los modelos están en GitHub y Hugging Face con licencia MIT, y Meta recomienda usar una GPU. No especifica en qué países está disponible. Objeto: caja grafito con esfera azul. Alt: Ilustración 3D de una caja oscura con una esfera azul encima.
4. (oscuro) «Sirve para sacar la voz de una canción.» Si editas videos o haces remixes, puedes aislar la voz o el ritmo de un tema. Revisa que tengas los derechos de la canción antes de usarla. Objeto: barras tipo onda, una azul. Alt: Ilustración 3D de una fila de barras de distinta altura, como una onda de sonido, con una barra azul.
5. Cierre (blanco). «¿A qué canción le sacarías la voz?» Guarda el post por si lo necesitas en tu próximo video. Pastillas: Seguí a @fedex.ia / Guardar. Fuente: github.com. Objeto: cierre. Alt: Ilustración 3D de un marcador azul sobre una tarjeta perla.

## Caption para copiar (124 palabras + 5 hashtags)

```text
Meta publicó Stem Fission, un modelo de código abierto que separa una canción en cuatro pistas: voz, batería, bajo y el resto de los instrumentos. Según Meta, otro modelo quita la reverb de una voz aislada.

El código y los modelos están en GitHub y Hugging Face con licencia MIT. Se instala con Python 3.11 o superior, y Meta recomienda usar una GPU: el modelo grande necesita 7 GB de memoria de video y el chico, 4 GB. Meta no especifica en qué países está disponible.

Si editas videos, haces remixes o necesitas una voz limpia, puedes probarlo. Revisa que tengas los derechos de la canción antes de usarla.

Guarda este post y sigue a @fedex.ia para ver cada novedad de IA en español.

#InteligenciaArtificial #NoticiasIA #IAenEspañol #Meta #IAmusical
```

## Comentario 1 · Fuentes

```text
Fuentes: github.com/facebookresearch/stem-fission y huggingface.co/facebook/stem-fission (Meta, oficial). Prensa: aiweekly.co/alerts/meta-open-sources-stem-fission-four-stem-music-separator
```

## Comentario 2 · Pregunta

```text
¿Lo usarías para remixar, editar videos o practicar un instrumento? Cuéntanos cuál.
```

## Fuentes por slide
Todas las slides: github.com/facebookresearch/stem-fission (README) y huggingface.co/facebook/stem-fission (model card). Misma fuente en todas, la línea va solo en el cierre.

## Verificación
| Dato | Fuente |
|---|---|
| Separa voz, batería, bajo y otros | README GitHub y model card HF |
| Modelo de dereverb para voz aislada | README GitHub |
| Licencia MIT, sin acceso restringido | model card HF (gated: false vía API de HF) |
| Python 3.11+, GPU recomendada, 7 GB y 4 GB | README GitHub |
| Fecha 29 dic | aiweekly.co (primera nota); HF: primer commit 26 dic |
| Sin países nombrados | README y model card no mencionan ninguno |

Dejado afuera: cifra de 14,97 dB y comparaciones con Apple (cifras de los autores, comparación no equivalente según la prensa); tiempos de procesamiento; prueba con oyentes (11 personas, hecha por Meta). Candidatas descartadas: Codex Cloud en iPhone (ya publicado), Google y código copiado de Gemini (sin impacto práctico y fuente solo secundaria), Muse y consumidores alemanes (sin anuncio oficial leído), Nvidia y L&T (sin impacto para creadores).
