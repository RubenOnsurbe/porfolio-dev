# ROHDEV · Mini guía de marca

**Ruben Onsurbe Heredia · Desarrollador Web y Técnico de Sistemas · Elche, España · [rohdev.es](https://www.rohdev.es/)**
Tecnologías clave: Astro, PHP, Python, Node.js, JavaScript, TypeScript, Laravel.
Referencia: la web en producción y `public/brand/` (revisada el 14/12/2026). Lo marcado con **[SUPUESTO]** está pendiente de confirmación.

---

## 1. Paleta

| Rol | Color | Uso | Contraste sobre #050810 |
|---|---|---|---|
| Fondo | `#050810` | Fondo de todas las piezas. Nunca blanco ni gris claro. | — |
| Texto principal | `#FFFFFF` | Nombre, titulares. | 20:1 |
| Texto secundario | blanco al 80 % (`rgba(255,255,255,.8)`) | Párrafos, descripciones. | 12,6:1 |
| Texto terciario | blanco al 60 % | Metadatos, fechas, etiquetas. Mínimo 12 px. Por debajo del 60 % no cumple contraste AA. | 7,3:1 |
| Decorativo | blanco al 25 % o menos | Retículas, líneas de escaneo, marcos. Nunca texto informativo. | 2,1:1 |
| Cian | `#0ea5e9` | Acento principal: marcas de mira, iconos, enlaces, prompt `$`. | 7,2:1 |
| Violeta | `#8b5cf6` | Acento intermedio del degradado. | 4,7:1 |
| Rosa | `#ec4899` | Cierre del degradado, toques puntuales. | 5,7:1 |

**Degradado de marca** (el del monograma): `linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 55%, #ec4899 100%)`.

Variantes que ya usan la web y `public/brand/`:
- **Horizontal para texto y líneas**: `linear-gradient(90deg, #0ea5e9 0%, #8b5cf6 50%, #ec4899 100%)`.
- **Suave para fondos de tarjeta**: cian → violeta al 10–20 % de opacidad.
- **Texto destacado**: cian claro `#67e8f9` → blanco → violeta claro `#c4b5fd`, solo en palabras clave.

Reglas:
- El degradado completo es para el anillo del monograma, líneas finas y una o dos palabras clave. No para bloques grandes de texto ni para el fondo entero.
- Proporción aproximada: 85 % fondo oscuro, 10 % blanco, 5 % acentos.
- **[SUPUESTO]** La web también usa cian claro (`#22d3ee`, `#67e8f9`) en detalles HUD y verde `#4ade80` para estados («ONLINE», «ID_OK»). Se tratan como colores **funcionales**, no de marca: el verde solo para indicar estado.

## 2. Tipografía

| Rol | Fuente | Peso | Notas |
|---|---|---|---|
| Titulares y nombre | **Onest** (variable) | 700 | Sin mayúsculas forzadas, interletraje normal o ligeramente negativo en tamaños grandes. |
| Texto de lectura | **Onest** | 400–500 | Interlineado 1,5. |
| Detalles técnicos | **Monoespaciada** | 400–500 | En MAYÚSCULAS, interletraje abierto (+0,05 a +0,1 em), tamaño pequeño. Coordenadas, estados, etiquetas tipo `R.ONSURBE · ID_OK`, comandos `$ …`. |

- **[PREGUNTA]** La web no carga ninguna monoespaciada propia: usa la del sistema (`ui-monospace, SF Mono, Menlo, Consolas…`), así que cada dispositivo ve una distinta. Propuesta: **JetBrains Mono** (libre, legible en tamaños pequeños).
- La monoespaciada nunca se usa para el nombre ni para frases largas.
- Onest y la monoespaciada elegida se descargan libres desde Google Fonts.
- **[SUPUESTO]** El banner de `public/brand/` usa Arial y Consolas, no Onest. Las piezas nuevas pasarán a Onest + la monoespaciada que se fije.

## 3. Monograma «RO»

Archivo fuente: `public/brand/monogram.svg`. Es un «RO» blanco dentro de un anillo punteado con el degradado de marca, un anillo interior cian al 35 % y cuatro marcas de mira cian en los ejes, sobre un cuadrado `#050810` con esquinas redondeadas.

**Uso correcto**
- Sobre `#050810` o sobre una zona oscura sin ruido detrás.
- Con margen libre de al menos el 25 % de su ancho.
- Tamaño mínimo: 32 px en pantalla. A 48 px se mantienen el «RO» y el anillo; las marcas de mira pueden quedar casi invisibles.
- Escalar siempre en proporción, desde el SVG.
- Versión de un color (cian o blanco) solo si el medio no admite degradados.

**Uso incorrecto**
- Cambiar las letras, la fuente o el orden del «RO», o redibujarlo como un logotipo nuevo.
- Cambiar los colores del degradado o invertirlo (rosa → cian).
- Ponerlo sobre fondos claros, fotos o fondos con mucho detalle.
- Estirarlo, girarlo, añadirle sombras, brillos o biseles.
- Quitar el anillo y dejar solo las letras, o usar el anillo sin letras como marca.
- Meterlo en otro contenedor (círculo blanco, insignia) o rodearlo de texto pegado.

**[SUPUESTO]** El SVG actual dibuja el «RO» con Arial, no con Onest. Se mantiene tal cual para no alterar el monograma; alinearlo con Onest 700 sería un cambio menor que conviene decidir antes de exportar las piezas.

## 4. Elementos gráficos HUD

Retículas finas, líneas de escaneo horizontales, esquinas de mira, coordenadas `X:0000 / Y:0000`, indicadores de estado con punto `●`. Siempre en líneas de 1 px, en blanco o cian a baja opacidad. Son atmósfera, no protagonistas: nunca compiten con el nombre. Sin fotos de stock, sin iconos genéricos de «tecnología» (circuitos, nubes, engranajes).

## 5. Tono de voz

- **Primera persona, cercano y directo.** «Bienvenido a mi portfolio». Tuteo con el lector.
- **Concreto, con resultados medibles.** «De 346 KiB a 116 KiB y SEO 100». «Soporte técnico a más de 1.000 alumnos». Mejor un dato que un adjetivo.
- **Explica para qué sirve, no solo qué es.** «Abre cada proyecto directamente en VS Code».
- **Frases cortas y verbos de acción**: desarrollar, automatizar, desplegar, integrar.
- **Técnico sin presumir**: nombra las tecnologías clave, pero no amontona siglas. En piezas pequeñas, como mucho 4.
- **Dos perfiles, una voz**: «Desarrollador Web y Técnico de Sistemas», nunca uno como nota al pie del otro. Ubicación siempre «Elche, España».
- **Microtextos tipo terminal** en la monoespaciada: `ONLINE · DISPONIBLE PARA TRABAJAR`. Un guiño por pieza, no más.

| Sí | No |
|---|---|
| «Desarrollador Web y Técnico de Sistemas en Elche. Astro, PHP, Python, Laravel.» | «Apasionado ninja del código full-stack 🚀» |
| «Rendimiento móvil de 77 a 87.» | «Webs ultrarrápidas de última generación.» |
| «Automatizo el despliegue en XAMPP.» | «Soluciones innovadoras y disruptivas.» |

Idioma: español. Se prefiere la palabra española cuando es de uso común («despliegue», no «deploy»).

---

## Decisiones tomadas
1. **Monoespaciada oficial: JetBrains Mono** (400 y 500). Se usa para etiquetas, estados y microtextos. Cargada en la web con `@fontsource`, y como `font-mono` de Tailwind.
2. **Monograma y textos de marca en Onest 700, convertidos a trazados.** Así los SVG se ven igual en cualquier dispositivo, sin depender de fuentes instaladas. Las líneas técnicas van en JetBrains Mono.
3. **Colores**: el cian claro `#67e8f9` es un tono del cian de marca, para destacar palabras clave. El verde `#4ade80` queda reservado a estados («ONLINE», «ID_OK») y no se usa como color de marca.
