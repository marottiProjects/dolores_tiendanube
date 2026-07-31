/* ============================================================
   Dolores BA — app (router + render)
   Vanilla JS, sin dependencias.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- helpers ---------- */

  const $  = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const esc = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const slug = (str) => String(str)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const FAMILY_BY_SLUG = {};
  FAMILIES.forEach(f => { FAMILY_BY_SLUG[slug(f.name)] = f.name; });

  const ph = (label, dark) =>
    `<div class="ph${dark ? ' ph--dark' : ''}"><span>${esc(label)}</span></div>`;

  /* ---------- estado ---------- */

  const state = {
    cart: 2,
    size: PRODUCT.sizes[0],
    route: { screen: 'home', arg: null }
  };

  /* ---------- catálogo derivado ---------- */

  function productsOfCategory(key) {
    const cat = CATEGORIES[key];
    return cat.items.map(([name, size, price, family]) => ({
      name, size, price, family, slot: cat.slot
    }));
  }

  function productsOfFamily(family) {
    const out = [];
    CAT_ORDER.forEach(key => {
      CATEGORIES[key].items.forEach(([name, size, price, fam]) => {
        if (fam === family) out.push({ name, size, price, family: fam, slot: CATEGORIES[key].slot });
      });
    });
    return out;
  }

  function countOf(key) {
    return CATEGORIES[key].items.length;
  }

  /* ---------- fragmentos reutilizables ---------- */

  function productCard(p) {
    return `
      <article class="card">
        <a class="card-media" href="#/producto" data-nav aria-label="Ver ${esc(p.name)}">
          ${ph(p.slot)}
          <span class="card-tag" style="background:${TINTS[p.family]}">${esc(p.family)}</span>
        </a>
        <div class="card-body">
          <h3><a href="#/producto" data-nav>${esc(p.name)}</a></h3>
          <p class="card-size">${esc(p.size)}</p>
          <div class="card-foot">
            <span class="card-price">${esc(p.price)}</span>
            <button class="btn btn--ghost btn--sm" type="button" data-add="${esc(p.name)}">Agregar</button>
          </div>
        </div>
      </article>`;
  }

  function productGrid(list) {
    return `<div class="products">${list.map(productCard).join('')}</div>`;
  }

  /* ============================================================
     PANTALLAS
     ============================================================ */

  const screens = {

    /* ---------------- HOME ---------------- */
    home() {
      const cats = CAT_ORDER.map(key => {
        const c = CATEGORIES[key];
        return `
          <a class="cat-card" href="#/categoria/${key}" data-nav>
            ${ph(c.slot)}
            <div class="cat-card-meta">
              <h3>${esc(c.short)}</h3>
              <span>${countOf(key)} productos</span>
            </div>
          </a>`;
      }).join('');

      const fams = FAMILIES.map(f => `
        <a class="fam" href="#/categoria/${slug(f.name)}" data-nav style="background:${TINTS[f.name]}">
          <span class="fam-dot" aria-hidden="true"></span>
          <div>
            <h3>${esc(f.name)}</h3>
            <p>${esc(f.desc)}</p>
            <p class="fam-notes">${esc(f.notes)}</p>
          </div>
        </a>`).join('');

      const featured = FEATURED.map(([name, size, price, family, slot]) =>
        productCard({ name, size, price, family, slot })).join('');

      const totalProducts = CAT_ORDER.reduce((n, k) => n + countOf(k), 0);

      const storeCards = STORES.map(s => `
        <article class="store-card">
          <p class="zone">${esc(s.zone)}</p>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.place)}</p>
          <p style="color:var(--soft)">${esc(s.address)}</p>
        </article>`).join('');

      return `
      <section class="hero">
        ${ph('[ video ambiente · living, luz cálida, humo de vela — 16:9 ]', true)}
        <div class="hero-veil" aria-hidden="true"></div>
        <div class="hero-body">
          <p class="eyebrow">Fragancias para el hogar</p>
          <h1>El aroma es la primera impresión de una casa</h1>
          <p>Difusores, velas naturales y perfumes de ambiente elaborados en Buenos Aires con esencias de grado perfumístico.</p>
          <div class="hero-cta">
            <a class="btn btn--light" href="#/categoria/difusores" data-nav>Descubrí tu fragancia</a>
            <a class="btn btn--outline-light" href="#/categoria/difusores" data-nav>Ver catálogo</a>
          </div>
        </div>
      </section>

      <section class="sec">
        <div class="wrap">
          <div class="sec-head sec-head--center">
            <p class="eyebrow">Familias olfativas</p>
            <h2>Empezá por lo que querés sentir</h2>
          </div>
          <div class="families">${fams}</div>
        </div>
      </section>

      <section class="sec sec--panel">
        <div class="wrap">
          <div class="sec-head">
            <h2>Categorías</h2>
            <a class="link-underline" href="#/categoria/difusores" data-nav>Ver todo</a>
          </div>
          <div class="cats">${cats}</div>
        </div>
      </section>

      <section class="sec">
        <div class="wrap">
          <div class="sec-head">
            <div>
              <p class="eyebrow">Los más elegidos</p>
              <h2>Nuestros clásicos</h2>
            </div>
            <a class="link-underline" href="#/categoria/difusores" data-nav>Ver los ${totalProducts} productos</a>
          </div>
          <div class="products">${featured}</div>
        </div>
      </section>

      <section class="sec sec--dark">
        <div class="wrap about-split">
          ${ph('[ foto taller · manos, esencias, vidrio — 1:1 ]', true)}
          <div>
            <p class="eyebrow">Conocenos</p>
            <h2>Un amor por las fragancias y la naturaleza</h2>
            <p>Dolores BA nació en 2007, cuando los aromas para el hogar todavía eran poco comunes en Argentina. Nos enamoramos de la idea de capturar la frescura del mar, la delicadeza del bosque, la feminidad de las flores y la calidez de las maderas en cada fragancia.</p>
            <p>Velas de cera 100% vegetal con mechas de algodón puro, alcohol refinado de cereal para los productos de hogar y envases reciclables.</p>
            <a class="link-underline" href="#/conocenos" data-nav>Conocé nuestra historia</a>
            <div class="stats">
              <div><b>2007</b><span>Desde</span></div>
              <div><b>17</b><span>Fragancias</span></div>
              <div><b>100%</b><span>Cera vegetal</span></div>
            </div>
          </div>
        </div>
      </section>

      <section class="sec">
        <div class="wrap">
          <div class="sec-head sec-head--center">
            <p class="eyebrow">Puntos de venta</p>
            <h2>Olelas en persona</h2>
            <p style="font-size:14px;line-height:1.7;color:var(--muted);margin:14px 0 20px">Nuestras fragancias están disponibles en tiendas seleccionadas de todo el país.</p>
            <a class="link-underline" href="#/puntos-de-venta" data-nav>Ver todos los puntos de venta</a>
          </div>
          <div class="stores-grid">${storeCards}</div>
        </div>
      </section>`;
    },

    /* ---------------- CATEGORÍA ---------------- */
    categoria(arg) {
      const key = CATEGORIES[arg] ? arg : null;
      const family = !key ? FAMILY_BY_SLUG[arg] : null;

      let title, desc, list, tint;
      if (family) {
        title = family;
        desc = `Todos los productos de la familia ${family.toLowerCase()}: difusores, velas, aceites y cuidado de manos.`;
        list = productsOfFamily(family);
        tint = TINTS[family];
      } else {
        const k = key || 'difusores';
        title = CATEGORIES[k].title;
        desc = CATEGORIES[k].desc;
        list = productsOfCategory(k);
        tint = '#F0EAE0';
      }

      const chips = CAT_ORDER.map(k => `
        <button class="chip" type="button" aria-pressed="${k === key}"
                data-go="#/categoria/${k}">${esc(CATEGORIES[k].short)}</button>`).join('');

      return `
      <section class="cat-hero" style="background:${tint}">
        <div class="wrap">
          <p class="crumbs" style="padding-top:0"><a href="#/" data-nav>Inicio</a> · Categorías · ${esc(title)}</p>
          <h1>${esc(title)}</h1>
          <p>${esc(desc)}</p>
        </div>
      </section>

      <div class="wrap">
        <div class="filters">
          <div class="chips">${chips}</div>
          <span class="filters-count">${list.length} productos · Ordenar por: Destacados</span>
        </div>
        <div style="padding:clamp(26px,4vw,52px) 0 clamp(48px,8vw,100px)">
          ${productGrid(list)}
        </div>
      </div>`;
    },

    /* ---------------- PRODUCTO ---------------- */
    producto() {
      const p = PRODUCT;

      const sizes = p.sizes.map(s => `
        <button class="size" type="button" aria-pressed="${s === state.size}" data-size="${esc(s)}">${esc(s)}</button>`).join('');

      const spec = p.spec.map(([k, v]) => `
        <div class="spec-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

      const related = p.related.map(([name, price, slot]) => `
        <a class="related-card" href="#/producto" data-nav>
          ${ph(slot)}
          <div class="related-meta"><b>${esc(name)}</b><span>${esc(price)}</span></div>
        </a>`).join('');

      return `
      <div class="wrap">
        <p class="crumbs"><a href="#/" data-nav>Inicio</a> · <a href="#/categoria/difusores" data-nav>Difusores</a> · ${esc(p.name)}</p>

        <div class="pdp">
          <div class="pdp-gallery">
            <div class="pdp-main">${ph('[ producto principal · fondo neutro — 4:5 ]')}</div>
            <div class="pdp-thumbs">
              ${ph('[ detalle ]')}${ph('[ ambiente ]')}${ph('[ packaging ]')}
            </div>
          </div>

          <div class="pdp-side">
            <span class="pdp-tag" style="background:${TINTS[p.family]}">${esc(p.family)}</span>
            <h1>${esc(p.name)}</h1>
            <p class="pdp-lead">${esc(p.lead)}</p>

            <div class="pdp-price">
              <b>${esc(p.price)}</b>
              <span>${esc(p.installment)}</span>
            </div>
            <p class="pdp-stock">— En stock · Envío sin cargo</p>

            <p class="label">Tamaño</p>
            <div class="sizes">${sizes}</div>

            <div class="pdp-actions">
              <button class="btn" type="button" data-add="${esc(p.name)}">Agregar al carrito</button>
              <button class="btn btn--ghost" type="button">Guardar</button>
            </div>

            <dl class="spec">${spec}</dl>
          </div>
        </div>

        <section class="related">
          <h2>Completá el ritual</h2>
          <div class="related-grid">${related}</div>
        </section>
      </div>`;
    },

    /* ---------------- PUNTOS DE VENTA ---------------- */
    'puntos-de-venta'() {
      const rows = STORES.map(s => `
        <article class="store-row">
          <span class="num">${esc(s.n)}</span>
          <div>
            <h3>${esc(s.name)}</h3>
            <p>${esc(s.place)}</p>
            <p class="kicker" style="margin-top:6px">${esc(s.kind)}</p>
          </div>
          <div>
            <p style="color:var(--ink-2)">${esc(s.address)}</p>
            <p>${esc(s.tel)}</p>
            <p class="zone">${esc(s.zone)}</p>
          </div>
        </article>`).join('');

      return `
      <section class="page-hero">
        ${ph('[ foto vidriera de tienda — 21:9 ]', true)}
        <div class="hero-veil" aria-hidden="true"></div>
        <div class="page-hero-body">
          <p class="eyebrow">Dónde encontrarnos</p>
          <h1>Puntos de venta</h1>
          <p>Olé y probá nuestras fragancias en tiendas seleccionadas de todo el país.</p>
        </div>
      </section>

      <section class="sec" style="padding-bottom:0">
        <div class="wrap">
          <div class="flagship">
            <div>
              <p class="eyebrow">Local propio · Recoleta</p>
              <h2>DOLORES BA</h2>
              <p style="font-size:14px;line-height:1.7;color:var(--muted);margin:0">Identidad olfativa &amp; aromatización</p>
            </div>
            <div>
              <dl>
                <div>Arenales 1134 — CABA</div>
                <div>Lunes a viernes, 11 a 18 h</div>
                <div><a href="tel:+5491154208976">Cel 011 5420-8976</a></div>
                <div><a href="mailto:info@doloresba.com.ar">info@doloresba.com.ar</a></div>
              </dl>
              <a class="btn" style="margin-top:18px" href="https://wa.me/5491154208976">Escribinos por WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section class="sec">
        <div class="wrap">
          <h2 style="font-size:clamp(24px,5vw,38px);margin:0 0 clamp(18px,3vw,38px)">Puntos de venta</h2>
          <div class="store-list">${rows}</div>
          <p style="font-size:13px;color:var(--soft);margin:26px 0 0">info@doloresba.com.ar · Dolores BA, Buenos Aires, Argentina</p>
        </div>
      </section>`;
    },

    /* ---------------- CONOCENOS ---------------- */
    conocenos() {
      const values = VALUES.map(([t, d]) => `
        <article class="value">
          <span class="value-dot" aria-hidden="true"></span>
          <h3>${esc(t)}</h3>
          <p>${esc(d)}</p>
        </article>`).join('');

      return `
      <section class="page-hero page-hero--center">
        ${ph('[ retrato del taller — 21:9 ]', true)}
        <div class="hero-veil" aria-hidden="true"></div>
        <div class="page-hero-body" style="max-width:760px;text-align:center">
          <p class="eyebrow">Conocenos</p>
          <h1 style="margin:0">Un amor por las fragancias y la naturaleza</h1>
        </div>
      </section>

      <section class="sec" style="padding-bottom:0">
        <div class="wrap prose">
          <p class="lead">Dolores BA nació en 2007, fruto de encuentros y casualidades que llevaron a su fundadora a estudiar el mercado de perfumes en Argentina.</p>
          <p>En ese momento los aromas para el hogar eran poco comunes, y la gente utilizaba aceites esenciales con hornitos o velas. Dolores BA se enamoró de la idea de capturar la frescura del mar, la delicadeza del bosque, la feminidad de las flores y la calidez de las maderas en cada fragancia.</p>
          <p>El aroma tiene el poder de transportarnos a lugares, momentos y emociones. Un perfume es mucho más que un accesorio: es una expresión de identidad y estilo. También creamos fragancias personalizadas para que tu negocio cautive a los clientes con un toque único y memorable.</p>
        </div>
      </section>

      <section class="sec">
        <div class="wrap mosaic">
          ${ph('[ esencias · pipetas ]')}
          ${ph('[ envasado a mano ]')}
          ${ph('[ etiquetado ]')}
          ${ph('[ taller · Retiro ]')}
        </div>
      </section>

      <section class="sec sec--dark">
        <div class="wrap">
          <p class="eyebrow">Un territorio único basado en valores sólidos</p>
          <h2 style="margin-bottom:clamp(24px,4vw,52px)">Nuestros valores</h2>
          <div class="values">${values}</div>
        </div>
      </section>

      <section class="sec">
        <div class="wrap" style="text-align:center">
          <h2 style="font-size:clamp(26px,5.4vw,44px);margin:0 0 14px">Empezá por una fragancia</h2>
          <p style="font-size:14px;line-height:1.7;color:var(--muted);margin:0 auto 28px;max-width:420px">Si no sabés cuál, pedinos el set de muestras: cuatro aromas, uno por familia.</p>
          <a class="btn" href="#/categoria/difusores" data-nav>Ver colección</a>
        </div>
      </section>`;
    },

    /* ---------------- CARRITO ---------------- */
    carrito() {
      const lines = CART_LINES.map(([name, size, qty, price, slot]) => `
        <article class="cart-line">
          ${ph(slot)}
          <div>
            <h3>${esc(name)}</h3>
            <p class="size">${esc(size)}</p>
            <div class="cart-line-bottom">
              <div class="qty">
                <button type="button" aria-label="Quitar una unidad">−</button>
                <span>${qty}</span>
                <button type="button" aria-label="Agregar una unidad">+</button>
              </div>
            </div>
          </div>
          <div class="cart-line-right">
            <p class="cart-line-price" style="margin:0 0 10px">${esc(price)}</p>
            <button class="link-remove" type="button">Quitar</button>
          </div>
        </article>`).join('');

      return `
      <div class="wrap" style="padding-bottom:clamp(48px,8vw,100px)">
        <p class="crumbs"><a href="#/" data-nav>Inicio</a> · Carrito de compras</p>
        <h1 style="font-size:clamp(28px,6.4vw,52px);margin:0 0 clamp(24px,4vw,46px)">Tu carrito</h1>

        <div class="cart-layout">
          <div>
            <div class="cart-lines">${lines}</div>
            <div style="padding-top:22px">
              <a class="link-underline" href="#/categoria/difusores" data-nav>Seguir comprando</a>
            </div>

            <div class="shipping-box">
              <p class="label">Medios de envío</p>
              <div class="shipping-row">
                <input class="field" placeholder="Tu código postal" aria-label="Código postal">
                <button class="btn btn--ghost" type="button">Calcular</button>
              </div>
              <p class="note">Entregas en CABA y GBA en 7 días hábiles · Interior del país en 10 días hábiles.</p>
            </div>
          </div>

          <aside class="summary">
            <h2>Resumen</h2>
            <div class="summary-row"><span>Subtotal</span><span>$44.000</span></div>
            <div class="summary-row"><span>Envío</span><span style="color:var(--green)">Sin cargo</span></div>
            <div class="summary-row"><span>Cupón de descuento</span><span style="color:var(--soft)">Agregar</span></div>
            <div class="summary-total"><span>Total</span><b>$44.000</b></div>
            <p class="note" style="margin:0 0 22px">O hasta 3 cuotas sin interés de $14.667</p>
            <a class="btn btn--block" href="#/ingresar" data-nav>Iniciar compra</a>
            <p class="note" style="margin:16px 0 0">Compra protegida. Los precios incluyen IVA.</p>
          </aside>
        </div>
      </div>`;
    },

    /* ---------------- LOGIN ---------------- */
    ingresar() {
      return `
      <div class="auth">
        <div class="auth-art">
          ${ph('[ foto still · frascos ]', true)}
          <div class="hero-veil" aria-hidden="true"></div>
          <p>Guardá tus fragancias favoritas y seguí tus pedidos.</p>
        </div>
        <div class="auth-form">
          <form class="auth-form-inner" onsubmit="return false">
            <h1>Iniciar sesión</h1>
            <p class="intro">Necesitás una cuenta para finalizar la compra. Podés navegar la tienda sin registrarte.</p>

            <label class="label" for="email">Email</label>
            <input class="field" id="email" type="email" placeholder="tu@email.com" style="margin-bottom:18px">

            <label class="label" for="pass">Contraseña</label>
            <input class="field" id="pass" type="password" placeholder="••••••••">

            <div class="auth-row">
              <span style="color:var(--muted)">Recordarme</span>
              <a class="link-underline" style="letter-spacing:.06em;text-transform:none;font-size:12px" href="#/contacto" data-nav>Olvidé mi contraseña</a>
            </div>

            <button class="btn btn--block" type="button" data-go="#/">Ingresar</button>

            <div class="divider"><span>o</span></div>

            <button class="btn btn--ghost btn--block" type="button">Crear cuenta</button>
          </form>
        </div>
      </div>`;
    },

    /* ---------------- CONTACTO ---------------- */
    contacto() {
      return `
      <div class="wrap" style="padding-bottom:clamp(48px,8vw,100px)">
        <p class="crumbs"><a href="#/" data-nav>Inicio</a> · Contacto</p>
        <div class="contact-layout">
          <div>
            <h1 style="font-size:clamp(28px,6.4vw,52px);margin:0 0 16px;line-height:1.08">Contactanos</h1>
            <p style="font-size:15px;line-height:1.8;color:var(--muted);margin:0 0 30px;max-width:420px">Ante cualquier duda antes de realizar la compra, escribinos por mail o llamanos. También armamos fragancias personalizadas para negocios.</p>
            <dl class="contact-list">
              <div class="contact-row"><dt>Local</dt><dd>Arenales 1134 — CABA, Recoleta</dd></div>
              <div class="contact-row"><dt>Horario</dt><dd>Lunes a viernes, 11 a 18 h</dd></div>
              <div class="contact-row"><dt>Teléfono</dt><dd><a href="tel:+5491154208976">011 5420-8976</a></dd></div>
              <div class="contact-row"><dt>Email</dt><dd><a href="mailto:info@doloresba.com.ar">info@doloresba.com.ar</a></dd></div>
              <div class="contact-row"><dt>Redes</dt><dd><a href="https://instagram.com/dolores.ba">@dolores.ba</a> · <a href="https://wa.me/5491154208976">WhatsApp</a></dd></div>
            </dl>
          </div>

          <form class="contact-form" onsubmit="return false">
            <h2>Escribinos</h2>
            <div class="stack">
              <input class="field" placeholder="Nombre y apellido" aria-label="Nombre y apellido">
              <input class="field" type="email" placeholder="Email" aria-label="Email">
              <input class="field" type="tel" placeholder="Teléfono (opcional)" aria-label="Teléfono">
              <input class="field" placeholder="Asunto — consulta, mayorista, personalizada" aria-label="Asunto">
              <textarea class="field" rows="5" placeholder="Contanos en qué te podemos ayudar" aria-label="Mensaje"></textarea>
              <button class="btn" type="button">Enviar consulta</button>
            </div>
          </form>
        </div>
      </div>`;
    },

    /* ---------------- CONDICIONES ---------------- */
    condiciones() {
      const terms = TERMS.map(([t, ps]) => `
        <section class="terms-sec">
          <h2>${esc(t)}</h2>
          <div>${ps.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        </section>`).join('');

      const faqs = FAQS.map(([q, a]) => `
        <details>
          <summary>${esc(q)}</summary>
          <p>${esc(a)}</p>
        </details>`).join('');

      return `
      <div class="wrap" style="max-width:900px;padding-bottom:clamp(48px,8vw,100px)">
        <p class="crumbs"><a href="#/" data-nav>Inicio</a> · Condiciones generales</p>
        <h1 style="font-size:clamp(28px,6.4vw,52px);margin:0 0 clamp(24px,4vw,48px);line-height:1.08">Condiciones generales</h1>
        ${terms}

        <h2 style="font-size:clamp(26px,5vw,40px);margin:clamp(40px,6vw,80px) 0 clamp(16px,3vw,32px)">Preguntas frecuentes</h2>
        <div class="faq">${faqs}</div>
      </div>`;
    }
  };

  /* ============================================================
     ROUTER
     ============================================================ */

  const TITLES = {
    home: 'Dolores BA · Fragancias para el hogar',
    categoria: 'Catálogo · Dolores BA',
    producto: 'Producto · Dolores BA',
    'puntos-de-venta': 'Puntos de venta · Dolores BA',
    conocenos: 'Conocenos · Dolores BA',
    carrito: 'Tu carrito · Dolores BA',
    ingresar: 'Iniciar sesión · Dolores BA',
    contacto: 'Contacto · Dolores BA',
    condiciones: 'Condiciones generales · Dolores BA'
  };

  function parseHash() {
    const raw = (location.hash || '#/').replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean);
    const screen = parts[0] || 'home';
    return {
      screen: screens[screen] ? screen : 'home',
      arg: parts[1] || null
    };
  }

  function render() {
    state.route = parseHash();
    const app = $('[data-app]');
    app.innerHTML = screens[state.route.screen](state.route.arg);
    document.title = TITLES[state.route.screen] || TITLES.home;
    markActiveNav();
    closeDrawer();
  }

  function markActiveNav() {
    const here = location.hash || '#/';
    $$('[data-nav-links] a, [data-drawer-links] a').forEach(a => {
      if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  /* ============================================================
     HEADER: nav, drawer, buscador, carrito
     ============================================================ */

  function buildNav() {
    const links = NAV.map(n => `<a href="${n.href}" data-nav>${esc(n.label)}</a>`).join('');
    $('[data-nav-links]').innerHTML = links;
    $('[data-drawer-links]').innerHTML = links;
    $('[data-payments]').innerHTML = PAYMENTS.map(p => `<span>${esc(p)}</span>`).join('');
  }

  function openDrawer() {
    $('#drawer').hidden = false;
    $('.drawer-scrim').hidden = false;
    document.body.classList.add('is-locked');
    $('[data-drawer-open]').setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    $('#drawer').hidden = true;
    $('.drawer-scrim').hidden = true;
    document.body.classList.remove('is-locked');
    const btn = $('[data-drawer-open]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function updateCart() {
    $('[data-cart-count]').textContent = state.cart;
  }

  let toastTimer;
  function toast(msg) {
    const el = $('[data-toast]');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  /* ============================================================
     EVENTOS (delegación)
     ============================================================ */

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-drawer-open]');
    if (openBtn) { openDrawer(); return; }

    if (e.target.closest('[data-drawer-close]')) { closeDrawer(); return; }

    const searchToggle = e.target.closest('[data-search-toggle]');
    if (searchToggle) {
      const box = $('.hdr-search-mobile');
      box.hidden = !box.hidden;
      if (!box.hidden) $('input', box).focus();
      return;
    }

    const add = e.target.closest('[data-add]');
    if (add) {
      state.cart += 1;
      updateCart();
      toast(add.dataset.add + ' · agregado');
      return;
    }

    const size = e.target.closest('[data-size]');
    if (size) {
      state.size = size.dataset.size;
      $$('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(b === size)));
      return;
    }

    const go = e.target.closest('[data-go]');
    if (go) { location.hash = go.dataset.go; return; }

    const nav = e.target.closest('a[data-nav]');
    if (nav) {
      // dejamos que el hash cambie; sólo cerramos el drawer
      closeDrawer();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo(0, 0);
  });

  /* ---------- init ---------- */
  buildNav();
  updateCart();
  render();
})();
