/* ============================================================
   Dolores BA — catálogo y contenido
   Fuente única de datos del prototipo.
   ============================================================ */

const TINTS = {
  'Cítricos':    '#E8DFC6',
  'Floral':      '#E9D8D4',
  'Especiados':  '#DEC4B2',
  'Amaderados':  '#D3D8CB'
};

const FAMILIES = [
  {
    name: 'Cítricos',
    desc: 'Frescura luminosa para arrancar el día. Cocinas, baños y espacios de trabajo.',
    notes: 'Bergamota · Verbena · Enebro'
  },
  {
    name: 'Floral',
    desc: 'Delicado y envolvente. Dormitorios y living de tarde.',
    notes: 'Jazmín · Gardenia · Azahar'
  },
  {
    name: 'Especiados',
    desc: 'Cálido, con carácter. Comedores y noches largas.',
    notes: 'Pimienta · Neroli · Vetiver'
  },
  {
    name: 'Amaderados',
    desc: 'Profundo y sereno. Bibliotecas, entradas y textiles.',
    notes: 'Sándalo · Cedro · Oud'
  }
];

/* Cada item: [nombre, tamaño, precio, familia] */
const CATEGORIES = {
  difusores: {
    title: 'Difusores de varillas',
    short: 'Difusores',
    desc: 'Perfuman de forma constante hasta tres meses, sin llama ni electricidad. Varillas de rattan negro y base sin alcohol.',
    slot: '[ difusor · varillas ]',
    items: [
      ['Difusor de varillas Bergamota & Cashmeran', '100 ml', '$20.000', 'Cítricos'],
      ['Difusor de varillas Verbena & Lima', '100 ml', '$20.000', 'Cítricos'],
      ['Difusor de varillas Bayas de Enebro', '100 ml', '$20.000', 'Cítricos'],
      ['Difusor de varillas Absoluto Jazmín', '100 ml', '$20.000', 'Floral'],
      ['Difusor de varillas Jazmín & Azahar', '100 ml', '$20.000', 'Floral'],
      ['Difusor de varillas Pimienta & Neroli', '100 ml', '$20.000', 'Especiados'],
      ['Difusor de varillas Sándalo, Musk & Cardamomo', '100 ml', '$20.000', 'Amaderados'],
      ['Difusor de varillas Cedro & Vainilla', '100 ml', '$20.000', 'Amaderados'],
      ['Refill difusor Bergamota & Cashmeran', '500 ml', '$32.000', 'Cítricos']
    ]
  },
  edt: {
    title: 'Eau de Toilette',
    short: 'Eau de Toilette',
    desc: 'Nuestra línea personal: composiciones unisex de larga duración, en frasco de 100 ml y roll-on de bolsillo.',
    slot: '[ frasco edt ]',
    items: [
      ['Perfect Sandal', '100 ml', '$52.000', 'Amaderados'],
      ['Golden', '100 ml', '$52.000', 'Especiados'],
      ['In White', '100 ml', '$52.000', 'Floral'],
      ['Night', '100 ml', '$52.000', 'Amaderados'],
      ['Metallic', '100 ml', '$52.000', 'Cítricos'],
      ['Rebel', '100 ml', '$52.000', 'Especiados'],
      ['Fabulouse Me', '100 ml', '$52.000', 'Floral'],
      ['Intense Vetiver', '100 ml', '$52.000', 'Amaderados'],
      ['Perpetual', '100 ml', '$52.000', 'Cítricos'],
      ['Icon', '100 ml', '$52.000', 'Especiados'],
      ['Roll On', '10 ml', '$21.000', 'Floral']
    ]
  },
  ambiente: {
    title: 'Perfume de ambiente',
    short: 'Perfume ambiente',
    desc: 'Un spray que renueva el aire al instante. Textiles, cortinas y ambientes cerrados.',
    slot: '[ frasco spray ]',
    items: [
      ['Perfume de ambiente Bergamota & Cashmeran', '250 ml', '$20.000', 'Cítricos'],
      ['Perfume de ambiente Bergamota & Cashmeran', '500 ml', '$32.000', 'Cítricos'],
      ['Perfume de ambiente Sándalo, Musk & Cardamomo', '250 ml', '$20.000', 'Amaderados'],
      ['Perfume de ambiente Pomelo & Vetiver', '250 ml', '$20.000', 'Especiados'],
      ['Perfume de ambiente Fresia & Flor de Naranjo', '250 ml', '$20.000', 'Floral'],
      ['Perfume de ambiente Bayas de Enebro', '250 ml', '$20.000', 'Cítricos'],
      ['Perfume de ambiente Nomade', '250 ml', '$20.000', 'Amaderados']
    ]
  },
  velas: {
    title: 'Velas naturales',
    short: 'Velas',
    desc: 'Cera vegetal de soja y coco, mecha de algodón y hasta 40 horas de encendido. Vaso de vidrio reutilizable.',
    slot: '[ vela · cera vegetal ]',
    items: [
      ['Vela natural Absoluto Jazmín', '180 g · 40 h', '$24.000', 'Floral'],
      ['Vela natural Bergamota & Cashmeran', '180 g · 40 h', '$24.000', 'Cítricos'],
      ['Vela natural Gardenia', '180 g · 40 h', '$24.000', 'Floral'],
      ['Vela natural Pomelo & Vetiver', '180 g · 40 h', '$24.000', 'Especiados'],
      ['Vela natural Noir Intense', '180 g · 40 h', '$24.000', 'Especiados'],
      ['Vela natural Patagonia', '180 g · 40 h', '$24.000', 'Amaderados'],
      ['Vela natural Oud Satin', '320 g · 70 h', '$38.000', 'Amaderados']
    ]
  },
  aceites: {
    title: 'Aceites esenciales',
    short: 'Aceites',
    desc: 'Para hornillos y difusores ultrasónicos. Concentrados, en frasco gotero ámbar.',
    slot: '[ gotero ámbar ]',
    items: [
      ['Aceite esencial Bergamota & Cashmeran', '20 ml', '$25.000', 'Cítricos'],
      ['Aceite esencial Pomelo & Vetiver', '20 ml', '$25.000', 'Especiados'],
      ['Aceite esencial Absoluto Jazmín', '20 ml', '$25.000', 'Floral'],
      ['Aceite esencial Patagonia', '20 ml', '$25.000', 'Amaderados'],
      ['Esencia Oil Diffuser ultrasónico', 'equipo', '$68.000', 'Amaderados'],
      ['Aceite esencial Hojas Verdes', '20 ml', '$25.000', 'Especiados']
    ]
  },
  jabon: {
    title: 'Jabón líquido de manos',
    short: 'Jabón líquido',
    desc: 'Fórmula suave con glicerina vegetal, en dispenser de vidrio recargable.',
    slot: '[ dispenser ]',
    items: [
      ['Jabón líquido Bergamota & Cashmeran', '250 ml', '$20.000', 'Cítricos'],
      ['Jabón líquido Verbena & Lima', '250 ml', '$20.000', 'Cítricos'],
      ['Jabón líquido Jazmín & Azahar', '250 ml', '$20.000', 'Floral'],
      ['Jabón líquido Cedro & Vainilla', '250 ml', '$20.000', 'Amaderados']
    ]
  },
  cremas: {
    title: 'Cremas de manos',
    short: 'Cremas',
    desc: 'Hidratación rápida, sin residuo graso. Manteca de karité y aceite de almendras.',
    slot: '[ pomo · crema ]',
    items: [
      ['Crema de manos Bayas de Enebro', '75 ml', '$18.000', 'Cítricos'],
      ['Crema de manos Gardenia', '75 ml', '$18.000', 'Floral'],
      ['Crema de manos Pimienta & Neroli', '75 ml', '$18.000', 'Especiados'],
      ['Crema de manos Sándalo, Musk & Cardamomo', '75 ml', '$18.000', 'Amaderados']
    ]
  }
};

const CAT_ORDER = ['difusores', 'edt', 'ambiente', 'velas', 'aceites', 'jabon', 'cremas'];

const NAV = [
  { label: 'Difusores',         href: '#/categoria/difusores' },
  { label: 'Eau de toilette',   href: '#/categoria/edt' },
  { label: 'Perfume ambiente',  href: '#/categoria/ambiente' },
  { label: 'Velas',             href: '#/categoria/velas' },
  { label: 'Aceites',           href: '#/categoria/aceites' },
  { label: 'Puntos de venta',   href: '#/puntos-de-venta' },
  { label: 'Conocenos',         href: '#/conocenos' }
];

const FEATURED = [
  ['Difusor de varillas Bergamota & Cashmeran', '100 ml · 3 meses', '$20.000', 'Cítricos', '[ difusor · varillas ]'],
  ['Perfume de ambiente Sándalo, Musk & Cardamomo', '250 ml', '$20.000', 'Amaderados', '[ frasco spray ]'],
  ['Vela natural Absoluto Jazmín', '180 g · 40 h', '$24.000', 'Floral', '[ vela · cera vegetal ]'],
  ['Aceite esencial Pomelo & Vetiver', '20 ml', '$25.000', 'Especiados', '[ gotero ámbar ]']
];

const PRODUCT = {
  name: 'Difusor de varillas Bergamota & Cashmeran',
  family: 'Cítricos',
  price: '$20.000',
  installment: '3 cuotas sin interés de $6.667',
  lead: 'Bergamota de Calabria sobre un fondo cremoso de cashmeran y almizcle blanco. Luminoso al principio, envolvente al rato. Nuestro aroma más vendido.',
  sizes: ['100 ml', '250 ml', 'Refill 500 ml'],
  spec: [
    ['Salida', 'Bergamota de Calabria, mandarina verde'],
    ['Corazón', 'Jazmín blanco, nuez moscada'],
    ['Fondo', 'Cashmeran, almizcle blanco, cedro'],
    ['Duración', 'Hasta 3 meses en ambientes de 20 m²'],
    ['Composición', 'Base sin alcohol, esencias de grado perfumístico, varillas de rattan negro']
  ],
  related: [
    ['Vela Bergamota & Cashmeran', '$24.000', '[ vela ]'],
    ['Aceite esencial 20 ml', '$25.000', '[ gotero ]'],
    ['Crema de manos 75 ml', '$18.000', '[ pomo ]'],
    ['Refill 500 ml', '$32.000', '[ refill ]']
  ]
};

const STORES = [
  {
    n: '01', name: 'Barral', place: 'Centro Comercial Santa Bárbara',
    kind: 'Decoración · Regalería · Bazar',
    address: 'Camino Bancalari', tel: 'Tel 011 4726-3562', zone: 'Nordelta'
  },
  {
    n: '02', name: 'La Florinda', place: 'Centro Comercial Paseo Pilar',
    kind: 'Decoración · Regalería · Bazar',
    address: 'Panamericana Ramal Pilar, Km 44', tel: 'Tel 011 45721-4336', zone: 'Pilar, Gran Buenos Aires'
  },
  {
    n: '03', name: 'Tutto per la Casa', place: 'Shopping Remeros Plaza',
    kind: 'Decoración · Regalería · Bazar',
    address: 'Av. Santa María de Tigre 4711, Local 1026', tel: 'Tel +54 11 4500-9221', zone: 'Tigre, Buenos Aires'
  },
  {
    n: '04', name: 'Aromas Chivilcoy', place: 'Regalería · Objetos',
    kind: 'Regalería',
    address: 'Av. Villarino 369', tel: 'Tel 02346 457033', zone: 'Chivilcoy, Buenos Aires'
  },
  {
    n: '05', name: 'Tana Aromas', place: 'Aromas Premium',
    kind: 'Perfumería',
    address: 'Pueyrredón 445, Local 2', tel: 'Instagram @tana.aromas.premiun', zone: 'Resistencia, Chaco'
  }
];

const VALUES = [
  ['Lealtad y refinamiento', 'Sus fragancias generan un vínculo fuerte y exclusivo con quienes las eligen.'],
  ['Innovación constante', 'Siempre en busca de nuevas creaciones para llegar a más personas.'],
  ['Respeto por la naturaleza', 'Envases reciclables y una selección rigurosa de ingredientes naturales.'],
  ['Calidad en cada detalle', 'Velas de cera 100% vegetal con mechas de algodón puro; alcohol refinado de cereal para los productos de hogar.']
];

const CART_LINES = [
  ['Difusor de varillas Bergamota & Cashmeran', '100 ml', 1, '$20.000', '[ difusor ]'],
  ['Vela natural Absoluto Jazmín', '180 g · 40 h', 1, '$24.000', '[ vela ]']
];

const TERMS = [
  ['Precios', [
    'Los precios publicados en la tienda virtual pueden ser modificados diariamente según las ofertas y las fluctuaciones del mercado, siendo vinculantes para el pedido los que consten publicados en el momento de efectuar la compra, aunque con posterioridad varíen en la tienda virtual.',
    'Los precios publicados como oferta serán válidos durante el período establecido o, en su defecto, durante todo el tiempo que permanezcan accesibles en la tienda virtual (en tanto no se publique un precio distinto).'
  ]],
  ['Devoluciones', [
    'Sólo se aceptarán en caso de error de empaquetado o defecto del producto. El costo de envío desde el cliente a Dolores BA correrá por parte del cliente. En caso de corroborarse la deficiencia del producto, Dolores BA se hará cargo de enviar uno nuevo y reintegrará el costo del envío de devolución realizado por el cliente. Si se demuestra que el producto no tiene defectos, el costo del nuevo envío correrá por cuenta del cliente.'
  ]],
  ['Comprobante de compra', [
    'Junto con la compra Dolores BA envía una factura. Si sos una empresa y necesitás una factura a nombre de la misma, tendrías que aclararlo al realizar la compra, contactándonos por mail o teléfono.'
  ]],
  ['Habilitaciones', [
    'Nuestros productos cuentan con los requisitos y normativas de habilitaciones correspondientes, las que se aclaran en la descripción de cada producto.'
  ]],
  ['Contacto', [
    'Ante cualquier duda antes de realizar la compra nos podés contactar por mail a info@doloresba.com.ar o al celular 011 5420-8976.'
  ]]
];

const FAQS = [
  ['¿Necesito registrarme para realizar una compra?', 'Sí, es necesario para realizar la compra, pero podés navegar libremente por la página sin necesidad de registrarte.'],
  ['¿Los precios y promociones de la tienda virtual son los mismos que en los locales de venta?', 'Los productos son los mismos pero no todos tienen el mismo precio: a través de la tienda virtual podés acceder a promociones especiales.'],
  ['¿Cuál es el gasto de envío y los plazos de entrega en Argentina?', 'El sistema de pago calcula el costo de envío según la compra que hagas. Las entregas se realizan en Capital Federal y Gran Buenos Aires dentro de los 7 días hábiles, y en el interior del país dentro de los 10 días hábiles según la zona de entrega.'],
  ['¿Puedo devolver los productos en una tienda física?', 'Sí, las devoluciones solo pueden efectuarse en nuestro local de Arenales 1134, CABA, o dentro de la tienda virtual, gestionando el reclamo directamente con Dolores BA según se especifica en las condiciones generales.'],
  ['¿Me dan una factura por la compra?', 'Sí. Si sos una empresa y necesitás una factura a nombre de la misma, tendrías que aclararlo al realizar la compra, contactándonos por e-mail o teléfono.'],
  ['¿Puedo pagar con tarjeta de crédito?', 'Sí: Visa, Mastercard, Cabal, American Express, Tarjeta Shopping, Argencard, Tarjeta Naranja y Cencosud.'],
  ['¿Puedo pagar por transferencia bancaria?', 'No.'],
  ['¿La entrega se realiza con un envoltorio de seguridad?', 'Sí, los productos son despachados de manera que puedas recibir la compra en perfectas condiciones.'],
  ['¿Realizan el envío con envoltorio para regalos?', 'Sí, pero tendrías que contactarnos por teléfono o por mail para preparar el envío según tu necesidad. Dependiendo de la zona de entrega tal vez tenga un costo adicional.'],
  ['¿Puedo realizar compras mayoristas para mi local?', 'Sí, pero tendrías que contactarnos por teléfono o mail para consultar la lista de precios y realizar el pedido.']
];

const PAYMENTS = ['Visa', 'Mastercard', 'Amex', 'Cabal', 'Naranja', 'Mercado Pago', 'Rapipago', 'Transferencia'];
