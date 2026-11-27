# Revisión del portfolio — 27 de noviembre de 2026

Esta copia contiene la web revisada a partir del ZIP facilitado. El historial de Git de la carpeta original no se ha modificado y no forma parte de este paquete.

## Cambios

- Navegación interna con rutas relativas: al probar la copia local ya no se salta a la versión antigua publicada.
- Reparada la estructura HTML de la tarjeta DMZ en Sistemas y Redes. Recuperadas sus etiquetas técnicas y corregida la numeración de tarjetas.
- Las tarjetas de Phishing y Honeypot del inicio abren sus fichas. El CV también enlaza a las fichas. El Honeypot de Sistemas ya enlaza a la documentación existente.
- Corregidos los enlaces antiguos de Formación, AWS y Auditoría.
- Normalizados `proyectos/phishing.pdf` e `images/montana.png`, actualizando sus referencias.
- Separado el JavaScript del inicio y del filtro de la página antigua en `index.js` y `filtros-proyectos.js`.
- Sustituido el uso de `innerHTML` del terminal por nodos de texto. El contenido anterior era constante, no una vulnerabilidad XSS confirmada.
- Añadidos `noopener noreferrer` a los enlaces que abren pestañas.
- Política CSP en las páginas: scripts propios, recursos locales y Google Fonts, visor de PDF local y envío del formulario solo a Formspree. No se permite `eval` ni JavaScript inline. La página del visor permite estilos inline para compatibilidad con visores nativos de PDF; no permite scripts inline.
- Quitado el aviso obsoleto de que faltaba configurar Formspree. Añadidos límites de longitud, un campo antispam y explicación del servicio utilizado. Los límites del navegador y el campo antispam no sustituyen los controles del proveedor.
- Añadido `.gitignore` para archivos locales y posibles archivos con secretos.
- Reducidas las líneas vacías y eliminados diez bloques CSS exactamente repetidos, conservando la última definición. Se han mantenido los ajustes de estilo que no eran duplicados exactos.
- Ampliados los enlaces alternativos a PDF para cuando JavaScript está desactivado.

## Comprobaciones realizadas

- 13 HTML: análisis de estructura, identificadores y referencias locales.
- 13 CSS: referencias a imágenes y equilibrio de llaves.
- 197 referencias locales comprobadas, sin rutas ni anclas rotas en esta copia.
- Los cuatro JavaScript pasan la comprobación de sintaxis de Node.
- Ejecución del código con un DOM simulado: ocho proyectos, proyecto por defecto, siete identificadores inválidos o manipulados, terminal con movimiento reducido y filtros de categorías.
- Revisión de texto extraíble y OCR de las 433 páginas de los 13 PDF; búsqueda de posibles claves y datos sensibles. Los indicios detectados se revisaron: la configuración de WireGuard usa un marcador de ejemplo y las contraseñas mostradas corresponden a ejercicios. No se identificaron claves privadas reales en estas comprobaciones. El OCR puede omitir texto pequeño o ilegible y no garantiza la ausencia de datos sensibles en todas las capturas.
- CV: no se encontró teléfono en el texto extraíble ni en OCR; se revisó visualmente la página.
- No se detectaron acciones JavaScript, Launch, SubmitForm ni RichMedia en los objetos PDF analizados. No se detectaron metadatos GPS en los PNG.
- Los PDF conservan exactamente sus bytes originales; solo se cambió el nombre del de Phishing.
- Los ocho repositorios enlazados se resolvieron mediante la conexión a GitHub. No se ha comprobado el contenido completo de esos repositorios.

## Pendientes concretos

1. Faltan los archivos `certificados/THM-BZDFSIADAW.pdf` y `certificados/THM-MFQMMAQSSX.pdf`. Sus tarjetas siguen visibles, con «Certificado pendiente de adjuntar» en lugar de enlaces rotos. Para reactivarlos, añadir los PDF y restaurar los enlaces de Formación.
2. Falta la prueba visual en un navegador real. El navegador de pruebas no pudo iniciarse y su descarga no estaba disponible en este entorno. En particular, comprobar el visor PDF y la política CSP en Firefox/Chrome y en móvil.
3. Falta comprobar la entrega del formulario a tu cuenta de Formspree. No se han enviado mensajes de prueba.
4. No se ha publicado esta copia ni se han cambiado archivos remotos de GitHub.

## Archivos conservados para decidir después

- `proyectos.html` es la página anterior de proyectos. La navegación principal utiliza `proyectos2.html`, pero se conserva la anterior para no eliminar enlaces históricos sin decidirlo.
- Imágenes sin referencias desde el código actual: `formacion-hero.png`, `sistemas-stack.png`, `OldPress.png`, `dmz2.png` y `active-directory.png`.
- PDF sin referencias actuales: `proyectos/active-directory.pdf`.
- Tarjetas que siguen marcadas como en curso o pendientes: no se han eliminado ni se ha dado por terminado su contenido.

## Probar la copia

Descomprimir en una carpeta nueva y abrirla en Visual Studio Code. Se recomienda Live Server o, desde esa carpeta:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:8000/`. Esto permite probar las políticas de seguridad y los recursos con un origen HTTP local, sin depender de las diferencias de los navegadores al abrir `file://`.

Conservar la carpeta original y su `.git`. Si después se copian los cambios sobre la carpeta original, copiar los archivos de la web dentro de ella; no borrar la carpeta completa ni su historial. Antes de publicar, revisar los cambios con Git y comprobar también la configuración HTTPS de GitHub Pages.

## Referencias técnicas

- [CSP — MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy)
- [Inserción de PDF — MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/General_embedding_technologies)
- [Compatibilidad del visor PDF con CSP — Chromium](https://groups.google.com/a/chromium.org/g/security-dev/c/Xje-1Vp8iLk)
- [Campo antispam — Formspree](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering)

Esta revisión detecta problemas concretos y añade defensas; no constituye una certificación de seguridad.
