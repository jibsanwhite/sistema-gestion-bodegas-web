# BodegaControl · gestión de bodegas

Sistema de gestión para bodegas y pequeños comercios cubanos: caja, inventario, fiados, turnos de dependientes y reportes. Funciona sin conexión y en varias superficies (web, PWA instalable y Android), sobre un mismo esquema de datos.

Este repositorio publica la **demo del producto** y las **herramientas gratuitas**, no el sistema completo.

## 🧰 Herramientas gratuitas

Calculadoras sueltas, sin registro y sin instalar nada. Se usan desde el navegador y el cálculo ocurre en el propio dispositivo:

- **Calculadora de fiados y abonos** — `herramientas/fiados/`: saldo vivo de un cliente, porcentaje pagado y ritmo de abono necesario.
- **Conversor CUP ↔ USD ↔ MLC** — `herramientas/conversor/`: tasa propia y margen por divisa, con la tasa efectiva a la vista.
- Índice en `herramientas/index.html`.

Publicadas en `https://jibsanwhite.github.io/sistema-gestion-bodegas-web/herramientas/`.

## 🏪 BodegaControl

BodegaControl es la aplicación completa, de pago, que se instala en el negocio: caja con conteo por denominaciones, inventario con costos de reposición, fiados con abonos, turnos por dependiente, respaldos en Drive y asistente. Se ofrece por ediciones (gratuita con límite de productos, Básico y Profesional), por negocio y con soporte.

Este repositorio contiene lo público del producto: la demo con datos ficticios y las herramientas. El código del sistema completo vive en repositorios privados.

## 🚀 Demo

`index.html` es la demo del producto con datos ficticios, marcada como tal en pantalla. Incluye panel con cifras, catálogo con buscador, stock con alertas y últimas ventas.

La demo es visual: no guarda datos ni incluye administración. La app de escritorio, la PWA y la APK sí persisten en el dispositivo.

## 📁 Estructura

```
├── index.html             # Demo del producto (datos ficticios, marcada)
├── estilo.css             # Estilos de la demo
├── app.js                 # Comportamiento de la demo (pestañas, listas, gráfico)
├── demo-datos.js          # Datos ficticios de la demo
├── herramientas/
│   ├── index.html         # Índice de herramientas gratuitas
│   ├── estilo.css         # Estilos compartidos por las herramientas
│   ├── fiados/            # Calculadora de fiados y abonos
│   └── conversor/         # Conversor CUP, USD y MLC con margen
├── capturas/              # Capturas de la demo publicada
├── catalogo-publico.html  # Catálogo de pedidos por WhatsApp (uso del negocio)
├── catalogo-publico.json  # Productos de ese catálogo
├── respaldos/             # Copias fechadas de versiones anteriores
├── Codigo.gs              # Google Apps Script que sirve el HTML desde Drive
├── Seguridad.gs           # Usuarios, roles, sesiones y registro
├── Codigo_seguro.gs       # Versión anterior (contraseña única, superada)
├── Codigo_seguro_v2.gs    # Versión anterior (clave en Propiedades, superada)
├── datos-ejemplo.json     # Datos de muestra (NO usar datos reales aquí)
├── LICENSE                # Licencia propietaria: leer antes de reutilizar
├── HISTORIAL.md           # Registro de cambios
└── README.md              # Este archivo
```

## 🔧 Cómo funciona

1. **Frontend de la demo:** `index.html` es una página con cuatro secciones (panel, catálogo, stock, ventas), sin dependencias externas. Estilos y scripts van en archivos separados para que la página funcione también bajo políticas de seguridad estrictas, sin `unsafe-inline`.
2. **Backend del sistema real:** `Codigo.gs` es un Google Apps Script que sirve el HTML desde Drive y atiende las acciones; `Seguridad.gs` concentra usuarios, roles y sesiones. Ningún usuario ni clave vive en el código.
3. **Datos:** en producción los datos viven en archivos privados de Drive del propio negocio. Los precios editados desde la app se guardan en un JSON de Drive y se aplican sobre el catálogo.

## 👥 Usuarios y roles

El sistema no usa una contraseña única. La primera cuenta de administrador se crea **desde la página web**, y el admin gestiona el resto:

| Rol | Permisos |
|---|---|
| **admin** | Todo: panel, catálogo, stock, ventas, precios y usuarios |
| **supervisor** | Ver todo + editar precios |
| **cliente** | Solo ver el catálogo |

- Las claves se guardan solo como huella SHA-256 en las Propiedades del script.
- Sesiones con token de 12 horas.
- Bloqueo anti fuerza bruta: 5 intentos fallidos en 10 minutos → 30 minutos de bloqueo.

## 💰 Edición de precios

Admin y supervisor editan costo y precio desde la pestaña Precios. El sistema valida los valores (numéricos, entre 0 y 1 000 000) y escribe el JSON en Drive.

## 📋 Historial y registro

- **HISTORIAL.md**: registro escrito de los cambios del proyecto.
- **Registro interno de la app** (solo admin): últimos 50 eventos, incluidos inicios de sesión, bloqueos, errores del servidor y cambios de precios (qué producto cambió y de qué valor a cuál).

## ⚠️ Privacidad

**NUNCA** subas datos reales de un negocio a este repositorio:

- ❌ Ventas reales
- ❌ Precios de costo
- ❌ Nombres de clientes
- ❌ Márgenes de ganancia
- ❌ Teléfonos, direcciones o identificadores de Drive de un negocio

Usa solo `datos-ejemplo.json` con datos ficticios. Las herramientas gratuitas no envían ni guardan nada: todo se calcula en el navegador.

## 📝 Licencia

**Propietaria, todos los derechos reservados.** Ver [`LICENSE`](LICENSE).

- Puedes usar las herramientas gratuitas sin cuenta y sin límite, y enlazarlas.
- Puedes leer el código para evaluarlo.
- No puedes copiarlo, modificarlo ni publicarlo como propio, ni venderlo o alojarlo para terceros.
- El sistema completo se entrega bajo licencia comercial por negocio.

Para permisos o licencias comerciales: https://github.com/jibsanwhite
