# Dolores BA — propuesta de rediseño

Prototipo de rediseño para el e-commerce de **Dolores BA** (fragancias para el hogar).
Sitio estático, sin dependencias en runtime: HTML + CSS + JS vanilla.

> **Aviso:** esto es una propuesta de rediseño no oficial, con fines de presentación.
> No es el sitio de Dolores BA ni está afiliado a la empresa. Las fotos son placeholders.

## Ver el sitio

```bash
npm run dev          # http://127.0.0.1:4321
```

O abrir `index.html` directamente en el navegador.

## Estructura

```
index.html          header, drawer, footer y el contenedor de las vistas
assets/styles.css   sistema visual completo (tokens + componentes + breakpoints)
assets/data.js      catálogo, puntos de venta, FAQ, condiciones — fuente única de datos
assets/app.js       router por hash + render de las 9 vistas
check.mjs           auditoría responsive automatizada (Playwright)
```

## Vistas

Ruteo por hash, sin build:

| Ruta | Pantalla |
|---|---|
| `#/` | Landing |
| `#/categoria/:key` | Categoría (`difusores`, `edt`, `ambiente`, `velas`, `aceites`, `jabon`, `cremas`) |
| `#/categoria/:familia` | Familia olfativa (`citricos`, `floral`, `especiados`, `amaderados`) |
| `#/producto` | Ficha de producto |
| `#/puntos-de-venta` | Puntos de venta |
| `#/conocenos` | Conocenos |
| `#/carrito` | Carrito |
| `#/ingresar` | Login |
| `#/contacto` | Contacto |
| `#/condiciones` | Condiciones generales + FAQ |

## Sistema visual

**Tipografías** — Cormorant Garamond (títulos) + Jost (texto e interfaz).

**Paleta**

| Token | Hex | Uso |
|---|---|---|
| `--bg` | `#FAF7F2` | fondo base |
| `--panel` | `#F3EEE6` | secciones alternadas |
| `--ink` | `#2F2A24` | texto principal y bloques oscuros |
| `--muted` | `#6E5B45` | texto secundario |
| `--soft` | `#9C8E7C` | texto terciario |
| `--gold` | `#B08D57` | acento |
| `--line` | `#E7DFD3` | bordes |

**Familias olfativas** — cada una tiene su tinte: Cítricos `#E8DFC6`, Floral `#E9D8D4`, Especiados `#DEC4B2`, Amaderados `#D3D8CB`.

## Mobile

Mobile first, breakpoints en 480 / 640 / 900 / 1200 px. Decisiones principales:

- **Header** — en mobile es una grilla de 3 columnas (menú · logo · acciones) con el logo
  como columna flexible; el buscador pasa a un ícono que despliega un campo debajo. El
  letter-spacing del logotipo baja de `.34em` a `.24em` para que "DOLORES" entre completo
  a 320 px. A partir de 900 px vuelve el layout de escritorio con buscador y nav horizontal.
- **Navegación** — drawer lateral en mobile, barra horizontal en escritorio.
- **Grillas** — todas las pistas usan `minmax(0,1fr)` para que puedan encoger; sin esto el
  contenido de ancho mínimo desbordaba el viewport.
- **Áreas táctiles** — mínimo 44 px en todos los controles. Los links con subrayado extienden
  el área con un `::after` para no mover la línea de base.
- **Filtros de categoría** — scroll horizontal en mobile, wrap en escritorio.

### Auditoría

`check.mjs` recorre las 9 vistas en 320 / 390 / 768 / 1280 px y verifica desborde horizontal,
elementos fuera del viewport, tamaño de áreas táctiles y errores de consola. Además guarda
capturas en `shots/`.

```bash
npm run dev &        # el servidor tiene que estar corriendo
npm run check
```

## Pendiente

- Reemplazar los placeholders por fotografía real (los slots indican encuadre y proporción).
- Definir si el carrito y el login se conectan a una plataforma (Tienda Nube / WooCommerce)
  o si el sitio queda como catálogo con contacto por WhatsApp.
- Contenido de la ficha de producto: hoy hay un solo producto real cargado; el resto del
  catálogo está en `assets/data.js` listo para expandir.
