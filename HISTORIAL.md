# 📋 Historial del Proyecto

## 2026-10-22 — Versión inicial
- Catálogo web básico con buscador y filtros
- Diseño móvil, colores rosado/azul

## 2026-10-23 — Dashboard profesional v2
- 4 secciones: Panel, Catálogo, Stock, Ventas
- KPIs, gráficos, alertas de stock
- 7 categorías de productos

## 2026-10-23 — Correcciones
- Fix etiquetas de fecha en gráficos (DD/MM)
- Fix categorías (antes todas "Varios")
- Fix compatibilidad de gráficos en navegadores móviles

## 2026-10-23 — Panel de administración
- Sección oculta con contraseña para editar precios
- Código aislado que no interfiere con la app principal

## 2026-10-24 — Preparación para GitHub
- Código separado de los datos
- Datos de ejemplo para demo pública
- Documentación del proyecto

## 2026-10-24 11:46 CDT — Sistema de usuarios + historial de precios
- Codigo.gs actualizado: usuarios y roles (admin, supervisor, cliente),
  sesiones, bloqueo por intentos, y registro de errores.
- Nuevo Seguridad.gs: toda la seguridad en archivo separado, sin claves
  en el código (las cuentas se crean desde la página web).
- El historial del sistema registra ahora también los cambios de precios
  (qué producto cambió y de qué valor a cuál), no solo errores.
- La demo pública sigue con datos de ejemplo y sin código de admin.

## 2026-10-24 11:56 CDT — README actualizado
- README.md reescrito con las funciones actuales: usuarios y roles,
  sesiones, bloqueo anti fuerza bruta, edición de precios, historial
  interno (errores + cambios de precios) y estructura real de archivos.

## 2026-12-10 — Demo del producto sin marca, sin cifras sin rotular
- `index.html` deja de ser el panel del negocio y pasa a ser la demo del producto:
  desaparece el nombre del negocio del título, la cabecera y el pie, y con él
  los emojis de marca.
- Paleta sobria: un acento verde-teal y neutros; fuera el degradado rosa→azul y
  el violeta de las categorías. El color queda solo para señalar alertas.
- Las cifras de ejemplo van rotuladas en pantalla (franja fija y sello
  «Demostración»), no solo en un comentario del JSON.
- Estilos y scripts pasan a archivos separados (`estilo.css`, `app.js`,
  `demo-datos.js`): la política de seguridad del panel privado descarta el CSS y
  el JS en línea, y así la misma carpeta sirve de vista previa y de sitio.
- Correcciones: la rejilla de cifras cerraba la etiqueta tras la primera tarjeta
  y dejaba tres fuera; el gráfico decía «últimos 14 días» y pintaba tres barras
  del ancho total; el stock salía como «unidads»; la fecha de cabecera estaba
  escrita a mano y contradecía los datos.
- Añadidos favicon en data-URI, `description`, `og:*` y `theme-color`.
- Versión anterior guardada en `respaldos/index-antes-2026-12-09.html` (commit
  anterior: 92e5c24).
- Capturas de la demo publicada en `capturas/`.

## 2026-12-10 — Identidad verde tonal (opción B)
- El verde deja de ser superficie y pasa a acento: cabecera verde profunda
  (`#12291B`), acento `#1F6B3B`, texto `#144A28` y tinte `#E9F3EC`. Lienzo casi
  blanco (`#F8FAF7`), bordes de 1 px y sombra de 2 px.
- Ámbar desaturado (`#9C6A12` sobre `#FBF3E3`) solo para avisos; el `#FFB300`
  anterior competía con el verde.
- Tipografía con más peso en la jerarquía: números tabulares, tracking negativo
  y rótulos en versalitas espaciadas. Etiquetas de dos líneas alineadas para que
  las cifras queden a la misma altura.
- Logotipo con el icono de tienda de la APK en SVG; la pastilla de tres líneas
  anterior se leía como botón de menú.
- Formato de miles corregido: `$1.200` en vez de `$1200` (toLocaleString dependía
  del ICU del navegador).
- Variante descartada conservada en `[data-tema="claro"]` de `estilo.css`.
- Capturas actualizadas en `capturas/` (escritorio y móvil).

## 2026-12-10 — Herramientas gratuitas y licencia propietaria
- Nuevas páginas en `herramientas/`: índice, **calculadora de fiados y abonos** y
  **conversor CUP ↔ USD ↔ MLC con margen por divisa**. Sin registro, sin
  servidor de datos y con el cálculo en el navegador.
- Cada herramienta tiene su propia URL, texto de apoyo, ejemplo resuelto y
  preguntas frecuentes, más datos estructurados (`SoftwareApplication`,
  `FAQPage`, `BreadcrumbList`) para que la lean también los buscadores y los
  motores de IA.
- Marca de BodegaControl en franja superior y cabecera, no en un pie gris.
- `LICENSE`: licencia propietaria, todos los derechos reservados. El uso de las
  herramientas gratuitas sigue siendo libre; lo que no se permite es copiar el
  código ni revenderlo. El README explica la diferencia y ya no dice «uso
  privado» a secas.
- README reescrito: producto, herramientas, estructura real y licencia.

## 2026-12-10 — Catálogo público: fuera los identificadores de Drive
- Eliminados los dos enlaces de respaldo a Drive (`DATA_URL`, `DATA_URL_ALT`), que
  dejaban el ID del libro de producción dentro de una página pública y solo
  servían para una petición que el navegador bloqueaba por CORS.
- El carrito deja de guardarse por posición del producto y pasa a hacerlo por
  nombre: un cambio de orden en el JSON ya no puede mandar el pedido equivocado.
- Al cargar, se descarta del carrito lo que ya no existe o está agotado.
- Los precios se agrupan por miles con una función propia (`$2.800`), sin
  depender del ICU del navegador.
- «A domicilio» ya no promete envío gratis cuando no hay tarifa: dice «a
  convenir» en la página y en el mensaje de WhatsApp.
