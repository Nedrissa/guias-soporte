# Guías de soporte · Ayudar con claridad

Base de conocimiento de portfolio de **Libia María López Ballesta**, estudiante de DAW, orientada a atención al cliente y asistencia a usuarios.

**[Consultar las guías](https://Nedrissa.github.io/guias-soporte/)** · [Gestor de consultas](https://github.com/Nedrissa/mini-helpdesk) · [Proyecto MySQL](https://github.com/Nedrissa/base-datos-soporte)

## Contenido

| Guía | Qué se practica |
| --- | --- |
| [Acceso a una cuenta](guias/acceso-cuenta.md) | Recoger el error y acompañar la recuperación oficial |
| [Conexión a internet](guias/conexion-internet.md) | Distinguir equipo, red y servicio |
| [Correo que no llega](guias/correo-no-llega.md) | Revisar filtros y entrega |
| [Impresora](guias/impresora.md) | Comprobar conexión y cola de impresión |
| [Equipo lento](guias/equipo-lento.md) | Recoger contexto y observar recursos |
| [Aplicación que no abre](guias/aplicacion-no-abre.md) | Reproducir el error y escalar con información útil |

Cada guía incluye preguntas iniciales, pasos, comprobación del resultado, criterio de escalado y una respuesta que se puede adaptar al usuario. También hay [plantillas de email, chat y notas internas](plantillas.md).

## Método

1. Escuchar y confirmar el impacto.
2. Recoger solo los datos necesarios.
3. Explicar una comprobación cada vez y anotar su resultado.
4. Confirmar con el usuario si se ha resuelto.
5. Si es necesario escalar, transmitir el contexto y acordar el siguiente contacto.

Son guías generales de primer nivel, no procedimientos internos de una empresa. Los menús y opciones cambian según el sistema y la versión; cada artículo enlaza a ayuda oficial. No se piden contraseñas ni se eluden controles de acceso.

## Probar la web

No necesita dependencias. Desde esta carpeta puedes usar un servidor estático, por ejemplo:

```bash
python3 -m http.server 4174 --bind 127.0.0.1
```

Abre http://127.0.0.1:4174. La búsqueda funciona sin distinguir tildes y los artículos se abren con controles nativos `details` y `summary`. Los documentos Markdown también se pueden leer directamente en GitHub sin ejecutar la web.

## Mantener el contenido

`guias.json` es la fuente de las guías. Tras editarlo, genera las versiones Markdown:

```bash
node scripts/generar-guias.mjs
node scripts/generar-guias.mjs --check
```

La opción `--check` comprueba campos obligatorios, identificadores únicos, enlaces oficiales HTTPS y que los documentos generados estén actualizados. La web inserta el contenido como texto, sin interpretar HTML del JSON.

## Autoría y aprendizaje

Primera versión preparada con asistencia de IA para estructurar, redactar y revisar el contenido. Proyecto de aprendizaje para practicar documentación clara, comunicación con usuarios y desarrollo web; no representa incidencias de clientes reales.

Licencia MIT.
