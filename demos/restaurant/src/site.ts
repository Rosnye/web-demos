// SINGLE SOURCE OF CONTENT. Edit this file to clone the template for a new taqueria / Mexican kitchen.
// demo:true  -> demo banner, "stock photo" labels, noindex, no hreflang, no JSON-LD.
// demo:false -> real client: those disappear, hreflang and Restaurant JSON-LD are added. `npm run build` then FAILS
//               while any [TO CONFIRM]/[SAMPLE]/[PENDIENTE]/[MUESTRA] text is still in the HTML.
// Everything below is invented sample content for a fictional business. No real business, reviews or years.
import type { ImageMetadata } from 'astro';

import heroImg from './assets/hero-tacos.webp';
import birriaImg from './assets/specialty-birria.webp';
import trompoImg from './assets/specialty-trompo.webp';
import salsaImg from './assets/specialty-salsa.webp';
import cateringImg from './assets/catering-taco-tray.webp';

type Img = ImageMetadata | string | null;
export type Lang = 'en' | 'es';

const PHONE = '805-555-0164'; // fictitious (555-01XX range)

// Stock photos (Wikimedia Commons, CC0 / public domain, see CREDITS.md). NOT photos of any client's food.
// To use a client's own photo: add a webp (max ~1600 px wide) to src/assets/, import it above, set stock:false,
// clear credit/creditUrl and rewrite its alt text in copy.en and copy.es.
const photo = (src: Img, author: string, id: number, license = 'CC0') => ({
  src, stock: true, credit: `${author} / Wikimedia Commons (${license})`, creditUrl: `https://commons.wikimedia.org/?curid=${id}`,
});

export const common = {
  demo: true,

  brand: {
    name: 'Sample Taqueria', // text wordmark, same in both languages
    phoneDisplay: PHONE,
    phoneTel: '8055550164',
    mapUrl: '', // empty = marked placeholder box
    privacyUrl: '', // empty = shows a pending note
  },

  photos: {
    hero: photo(heroImg, 'Missvain', 152270394),
    birria: photo(birriaImg, 'Itissuggested', 146036547),
    pastor: photo(trompoImg, 'Missvain', 152744838),
    salsas: photo(salsaImg, 'Ser Amantio di Nicolao', 144254807),
    catering: photo(cateringImg, 'Kurt Kaiser', 107504921),
  },

  // One price list for both languages. Names and descriptions live in copy.*.menu.items.
  menu: [
    { id: 'tacos', items: [['asada', '3.25'], ['pastor', '3.25'], ['carnitas', '3.25'], ['pollo', '3.00'], ['nopales', '3.00']] },
    { id: 'burritos', items: [['burrito', '11.00'], ['california', '13.50'], ['bean', '7.00'], ['torta', '11.50']] },
    { id: 'plates', items: [['asadaPlate', '16.00'], ['carnitasPlate', '15.00'], ['enchiladas', '14.00'], ['relleno', '14.50']] },
    { id: 'sides', items: [['rice', '3.50'], ['chips', '4.00'], ['guacamole', '6.00'], ['quesadilla', '6.50']] },
    { id: 'drinks', items: [['agua', '3.50'], ['soda', '3.00'], ['flan', '4.50'], ['churros', '4.00']] },
  ] as const,

  // Monday first. 24h values; also used for JSON-LD.
  hours: [
    ['Monday', '10:00', '21:00'], ['Tuesday', '10:00', '21:00'], ['Wednesday', '10:00', '21:00'], ['Thursday', '10:00', '21:00'],
    ['Friday', '10:00', '22:00'], ['Saturday', '10:00', '22:00'], ['Sunday', '09:00', '20:00'],
  ] as const,

  // Real reviews only, with the customer's permission. Empty: pending box while demo:true, section hidden otherwise.
  reviews: [] as { quote: string; name: string }[],

  form: { connected: false, endpoint: '' }, // false = demo form, nothing is sent

  seo: {
    // JSON-LD is emitted only when demo:false, using only what is filled in here.
    postal: { street: '', city: '', region: 'CA', zip: '' },
    geo: null as null | { lat: number; lng: number },
    priceRange: '',
    sameAs: [] as string[],
  },

  // Theme. Dark is ALWAYS the default (system preference is ignored). Contrast values in README.
  theme: {
    default: 'dark' as 'dark' | 'light',
    colors: {
      dark: {
        page: '#181116', surface: '#241A21', raised: '#30232C', fg: '#FBF3E8', muted: '#CDBDC5', line: '#453340',
        fieldBorder: '#8A6F80', accent: '#FF5C9A', accentHover: '#FF85B3', onAccent: '#181116',
        price: '#FFC53D', link: '#4FD1C5', heading: '#FF5C9A',
      },
      light: {
        page: '#FFF7EA', surface: '#FFFFFF', raised: '#FCEBD0', fg: '#2A1721', muted: '#634C59', line: '#E8D5C0',
        fieldBorder: '#8C7582', accent: '#B3155C', accentHover: '#8E0F49', onAccent: '#FFFFFF',
        price: '#8A4B00', link: '#0B6B63', heading: '#B3155C',
      },
    },
    mark: { bg: '#FFC53D', fg: '#181116' }, // banner and [SAMPLE] highlights, both themes
    fonts: {
      heading: 'Bricolage Grotesque',
      body: 'Karla',
      googleQuery: 'family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Karla:wght@400;500;700',
    },
  },
};

type Ids = (typeof common.menu)[number];
type ItemId = Ids['items'][number][0];
type CatId = Ids['id'];

const en = {
  ui: {
    skip: 'Skip to content', mainNav: 'Main', sections: 'Sections', langLabel: 'Language', categories: 'Menu categories',
    themeToggle: 'Light theme', themeDark: 'Dark', themeLight: 'Light',
    call: 'Call', barCall: 'Call to Order', barMenu: 'Menu', stock: 'Stock photo', photoBy: 'Photo:', mapLabel: 'Map placeholder',
    day: 'Day', hours: 'Hours', holidays: 'Holidays', addressLabel: 'Address', privacy: 'Privacy policy',
    timeJoin: 'to', hoursMark: '[SAMPLE]', priceMark: '[SAMPLE]',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  },
  seo: {
    title: 'Sample Taqueria | Tacos, Burritos and Catering in Your City, CA',
    description: `Sample demo page for a family taqueria: tacos, burritos, plates and event catering. See the menu and call ${PHONE}. Not a real business.`,
    ogLocale: 'en_US',
  },
  banner: 'Demo with sample content. Sample Taqueria is not a real business. The menu, prices, phone, address and hours are placeholders.',
  nav: [['Menu', 'menu'], ['Specialties', 'specialties'], ['Catering', 'catering'], ['Hours', 'visit'], ['Location', 'location'], ['Contact', 'contact']] as [string, string][],
  hero: {
    label: 'Family Mexican kitchen in Your City, CA',
    h1: 'Tacos tonight? Give us a call.',
    sub: 'Tacos, burritos, plates and aguas frescas, to eat here or take home. Check the menu, then call in your order.',
    ctaCall: 'Call to Order', ctaMenu: 'See the Menu',
    info: '[SAMPLE] Open daily · 123 Example Street · Dine in or pick up',
    alt: 'Two open tacos with chopped meat, onion, cilantro and red salsa on a black rectangular plate, with two lime wedges.',
  },
  menu: {
    title: 'Our menu',
    note: '[SAMPLE] Items and prices are examples. [TO CONFIRM: real menu, prices and tax]',
    cats: {
      tacos: { title: 'Tacos', hint: 'each' },
      burritos: { title: 'Burritos & Tortas', hint: '' },
      plates: { title: 'Plates', hint: 'with rice, beans and tortillas' },
      sides: { title: 'Sides', hint: '' },
      drinks: { title: 'Drinks & Desserts', hint: '' },
    } as Record<CatId, { title: string; hint: string }>,
    items: {
      asada: ['Asada', 'Grilled beef, onion, cilantro.'],
      pastor: ['Al Pastor', 'Marinated pork with pineapple.'],
      carnitas: ['Carnitas', 'Slow-cooked pork.'],
      pollo: ['Pollo', 'Grilled chicken.'],
      nopales: ['Nopales', 'Grilled cactus, onion, queso fresco.'],
      burrito: ['Classic Burrito', 'Your choice of meat, rice, beans, salsa.'],
      california: ['California Burrito', 'Carne asada, fries, cheese, guacamole.'],
      bean: ['Bean and Cheese Burrito', 'Pinto beans and melted cheese.'],
      torta: ['Torta', 'Telera roll, meat, beans, avocado, lettuce, tomato.'],
      asadaPlate: ['Carne Asada Plate', ''],
      carnitasPlate: ['Carnitas Plate', ''],
      enchiladas: ['Enchiladas (3)', 'Cheese or chicken, red or green sauce.'],
      relleno: ['Chile Relleno Plate', 'Poblano pepper with cheese.'],
      rice: ['Rice or beans', ''],
      chips: ['Chips and salsa', ''],
      guacamole: ['Guacamole', ''],
      quesadilla: ['Quesadilla', ''],
      agua: ['Agua fresca', 'Horchata, jamaica, tamarindo.'],
      soda: ['Bottled soda', ''],
      flan: ['Flan', ''],
      churros: ['Churros (3)', ''],
    } as Record<ItemId, [string, string]>,
    after: 'Allergies or special diet? Ask when you call. [TO CONFIRM: allergen information, lard or meat broth in beans and rice, vegetarian options]',
    button: 'Call to Order',
  },
  specialties: {
    title: 'House specialties',
    sub: '[SAMPLE] The dishes a business wants people to come back for.',
    items: [
      { photo: 'birria', title: 'Birria Tacos', text: 'Dipped tortillas, stewed beef and melted cheese, with a cup of consommé. 3 for $13.00 [SAMPLE]. [TO CONFIRM: days served]', alt: 'Three crisp orange-red birria tacos with onion and cilantro on a yellow plate with lime, next to a cup of consommé.' },
      { photo: 'pastor', title: 'Al Pastor', text: 'Marinated pork with pineapple, in tacos, burritos or a plate. [TO CONFIRM: cooked on a trompo or griddle]', alt: 'A tall stack of marinated al pastor pork roasting on a vertical spit.' },
      { photo: 'salsas', title: 'Salsas', text: 'Red, green and a hot one for the brave. [TO CONFIRM: made in house]', alt: 'A dark green bowl of red salsa on a colorful table.' },
    ] as { photo: 'birria' | 'pastor' | 'salsas'; title: string; text: string; alt: string }[],
  },
  catering: {
    title: 'Catering for your party',
    text: 'Birthdays, baptisms, quinceañeras, office lunches. Tell us the date and how many people, and we will talk about what fits.',
    options: [
      ['Taco bar', 'meats, tortillas, salsas and toppings. [TO CONFIRM: minimum guests and price per person]'],
      ['Trays to pick up', 'rice, beans, enchiladas and more. [TO CONFIRM: tray sizes]'],
      ['On-site service', '[TO CONFIRM: whether you serve at events and the travel area]'],
    ],
    stepsTitle: 'How to book',
    steps: ['Call us with date and guest count.', 'We agree on menu and price.', 'We confirm pickup or service details.'],
    stepsNote: '[TO CONFIRM: deposit and advance notice]',
    areaLabel: 'Area', area: '[SAMPLE] Your City and nearby cities in Ventura County',
    permitsLabel: 'Permits', permits: '[TO CONFIRM: county health permit and catering permit]',
    button: 'Call About Catering',
    alt: 'A metal tray with four different tacos in soft corn tortillas, one topped with pickled red onion.',
  },
  visit: {
    title: 'Come see us',
    holidays: '[TO CONFIRM: holiday hours]',
    address: '[SAMPLE] 123 Example Street, Your City, CA 00000',
    map: '[SAMPLE: map goes here]',
    mapTitle: 'Map',
    details: '[TO CONFIRM: parking, seating, payment methods accepted]',
    button: `Call ${PHONE}`,
  },
  reviews: { title: 'What guests say', pending: '[SAMPLE: real customer reviews go here, shown only with permission.]' },
  form: {
    title: 'Send us a question',
    notice: 'Demo form. It does not send anything. To order, please call.',
    name: 'Name', phone: 'Phone', email: 'Email (optional)', topic: 'Topic', topics: ['Catering', 'Event', 'Question'],
    date: 'Event date (optional)', guests: 'Number of guests (optional)', message: 'Message',
    button: 'Send message',
    demoSent: `Demo only: nothing was sent. Call ${PHONE}.`,
    note: 'Food orders are by phone or in person.',
    privacy: '[TO CONFIRM: privacy policy link]',
  },
  footer: {
    address: '[SAMPLE] 123 Example Street, Your City, CA 00000',
    demoLine: 'Demo template, not a real business. Stock photos from Wikimedia Commons (see credits).',
  },
};

export type Copy = typeof en;

const es: Copy = {
  ui: {
    skip: 'Saltar al contenido', mainNav: 'Principal', sections: 'Secciones', langLabel: 'Idioma', categories: 'Categorías del menú',
    themeToggle: 'Tema claro', themeDark: 'Oscuro', themeLight: 'Claro',
    call: 'Llame al', barCall: 'Llamar', barMenu: 'Menú', stock: 'Foto de stock', photoBy: 'Foto:', mapLabel: 'Espacio para el mapa',
    day: 'Día', hours: 'Horario', holidays: 'Días festivos', addressLabel: 'Dirección', privacy: 'Política de privacidad',
    timeJoin: 'a', hoursMark: '[MUESTRA]', priceMark: '[MUESTRA]',
    days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  },
  seo: {
    title: 'Sample Taqueria | Tacos, Burritos y Catering en Su ciudad, CA',
    description: `Página de muestra de una taquería familiar: tacos, burritos, platillos y comida para eventos. Vea el menú y llame al ${PHONE}. No es un negocio real.`,
    ogLocale: 'es_US',
  },
  banner: 'Demostración con contenido de muestra. Sample Taqueria no es un negocio real. El menú, los precios, el teléfono, la dirección y el horario son de ejemplo.',
  nav: [['Menú', 'menu'], ['Especialidades', 'specialties'], ['Catering', 'catering'], ['Horario', 'visit'], ['Ubicación', 'location'], ['Contacto', 'contact']],
  hero: {
    label: 'Cocina mexicana familiar en Su ciudad, CA',
    h1: '¿Se le antojan unos tacos?',
    sub: 'Tacos, burritos, platillos y aguas frescas, para comer aquí o para llevar. Vea el menú y llámenos con su orden.',
    ctaCall: 'Llame para ordenar', ctaMenu: 'Ver el menú',
    info: '[MUESTRA] Abierto todos los días · Calle Ejemplo 123 · Para comer aquí o para llevar',
    alt: 'Dos tacos abiertos con carne picada, cebolla, cilantro y salsa roja en un plato negro rectangular, con dos gajos de limón.',
  },
  menu: {
    title: 'Nuestro menú',
    note: '[MUESTRA] Los platillos y precios son de ejemplo. [PENDIENTE: menú real, precios e impuesto]',
    cats: {
      tacos: { title: 'Tacos', hint: 'cada uno' },
      burritos: { title: 'Burritos y tortas', hint: '' },
      plates: { title: 'Platillos', hint: 'con arroz, frijoles y tortillas' },
      sides: { title: 'Para acompañar', hint: '' },
      drinks: { title: 'Bebidas y postres', hint: '' },
    },
    items: {
      asada: ['Asada', 'Carne de res a la parrilla, cebolla y cilantro.'],
      pastor: ['Al pastor', 'Puerco adobado con piña.'],
      carnitas: ['Carnitas', 'Puerco cocido a fuego lento.'],
      pollo: ['Pollo', 'Pollo asado.'],
      nopales: ['Nopales', 'Nopales asados, cebolla y queso fresco.'],
      burrito: ['Burrito clásico', 'La carne que guste, arroz, frijoles y salsa.'],
      california: ['Burrito California', 'Carne asada, papas fritas, queso y guacamole.'],
      bean: ['Burrito de frijol y queso', 'Frijoles pintos con queso derretido.'],
      torta: ['Torta', 'Telera, carne, frijoles, aguacate, lechuga y tomate.'],
      asadaPlate: ['Plato de carne asada', ''],
      carnitasPlate: ['Plato de carnitas', ''],
      enchiladas: ['Enchiladas (3)', 'De queso o pollo, en salsa roja o verde.'],
      relleno: ['Plato de chile relleno', 'Chile poblano con queso.'],
      rice: ['Arroz o frijoles', ''],
      chips: ['Totopos con salsa', ''],
      guacamole: ['Guacamole', ''],
      quesadilla: ['Quesadilla', ''],
      agua: ['Agua fresca', 'Horchata, jamaica, tamarindo.'],
      soda: ['Soda embotellada', ''],
      flan: ['Flan', ''],
      churros: ['Churros (3)', ''],
    },
    after: '¿Tiene alergias o alguna dieta especial? Pregunte cuando llame. [PENDIENTE: información de alérgenos, si los frijoles y el arroz llevan manteca o caldo de carne, opciones vegetarianas]',
    button: 'Llame para ordenar',
  },
  specialties: {
    title: 'Las especialidades de la casa',
    sub: '[MUESTRA] Los platillos por los que un negocio quiere que la gente regrese.',
    items: [
      { photo: 'birria', title: 'Tacos de birria', text: 'Tortilla doradita, birria de res y queso derretido, con su vasito de consomé. 3 por $13.00 [MUESTRA]. [PENDIENTE: qué días se sirve]', alt: 'Tres tacos de birria dorados y rojizos con cebolla y cilantro en un plato amarillo con limón, junto a un vaso de consomé.' },
      { photo: 'pastor', title: 'Al pastor', text: 'Puerco adobado con piña, en taco, burrito o plato. [PENDIENTE: si es de trompo o a la plancha]', alt: 'Un trompo alto de carne de puerco adobada al pastor asándose en el asador vertical.' },
      { photo: 'salsas', title: 'Salsas', text: 'Roja, verde y una bien picosa para los valientes. [PENDIENTE: si se hacen en casa]', alt: 'Un cuenco verde oscuro con salsa roja sobre una mesa de colores.' },
    ],
  },
  catering: {
    title: 'Comida para su fiesta',
    text: 'Cumpleaños, bautizos, quinceañeras, comidas de oficina. Díganos la fecha y cuántas personas son, y vemos qué les conviene.',
    options: [
      ['Taquiza', 'carnes, tortillas, salsas y todo para preparar sus tacos. [PENDIENTE: mínimo de personas y precio por persona]'],
      ['Charolas para recoger', 'arroz, frijoles, enchiladas y más. [PENDIENTE: tamaños de charola]'],
      ['Servicio en su evento', '[PENDIENTE: si atienden en eventos y hasta dónde van]'],
    ],
    stepsTitle: 'Cómo apartar',
    steps: ['Llame con la fecha y el número de invitados.', 'Nos ponemos de acuerdo en menú y precio.', 'Confirmamos cómo se recoge o se sirve.'],
    stepsNote: '[PENDIENTE: anticipo y con cuánta anticipación apartar]',
    areaLabel: 'Zona', area: '[MUESTRA] Su ciudad y ciudades cercanas del condado de Ventura',
    permitsLabel: 'Permisos', permits: '[PENDIENTE: permiso de salud del condado y permiso de catering]',
    button: 'Llame para su evento',
    alt: 'Una charola de metal con cuatro tacos distintos en tortillas de maíz, uno con cebolla morada encurtida.',
  },
  visit: {
    title: 'Aquí lo esperamos',
    holidays: '[PENDIENTE: horario en días festivos]',
    address: '[MUESTRA] Calle Ejemplo 123, Su ciudad, CA 00000',
    map: '[MUESTRA: aquí va el mapa]',
    mapTitle: 'Mapa',
    details: '[PENDIENTE: estacionamiento, mesas, formas de pago]',
    button: `Llame al ${PHONE}`,
  },
  reviews: { title: 'Lo que dicen los clientes', pending: '[MUESTRA: aquí van reseñas reales de clientes, solo con su permiso.]' },
  form: {
    title: 'Mándenos su pregunta',
    notice: 'Formulario de demostración. No envía nada. Para ordenar, llame por favor.',
    name: 'Nombre', phone: 'Teléfono', email: 'Correo (opcional)', topic: 'Asunto', topics: ['Catering', 'Evento', 'Pregunta'],
    date: 'Fecha del evento (opcional)', guests: 'Número de invitados (opcional)', message: 'Mensaje',
    button: 'Enviar mensaje',
    demoSent: `Solo demostración: no se envió nada. Llame al ${PHONE}.`,
    note: 'Las órdenes de comida son por teléfono o en persona.',
    privacy: '[PENDIENTE: enlace a política de privacidad]',
  },
  footer: {
    address: '[MUESTRA] Calle Ejemplo 123, Su ciudad, CA 00000',
    demoLine: 'Plantilla de demostración, no es un negocio real. Fotos de stock de Wikimedia Commons (vea los créditos).',
  },
};

export const copy: Record<Lang, Copy> = { en, es };
