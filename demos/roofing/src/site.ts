// SINGLE SOURCE OF CONTENT. Edit this file to clone the template for a new roofing client.
// demo:true  -> demo banner, [SAMPLE]/[MUESTRA] notes, noindex, no JSON-LD.
// demo:false -> real client: banner, notes and noindex disappear. `npm run build` then FAILS while any
//               [TO CONFIRM]/[SAMPLE]/[POR CONFIRMAR]/[MUESTRA] text is still in the HTML.
// Everything below is invented sample content for a fictional company.
import type { ImageMetadata } from 'astro';

import heroImg from './assets/hero-rooflines.webp';
import galClayTile from './assets/gallery-clay-tile.webp';
import galRainShingles from './assets/gallery-rain-shingles.webp';
import galDormer from './assets/gallery-dormer.webp';
import galWoodShake from './assets/gallery-wood-shake.webp';

type Img = ImageMetadata | string | null;

export const site = {
  demo: true,

  brand: {
    name: 'Sample Roofing Co.', // text wordmark, no logo file
    phoneDisplay: '805-555-0142',
    phoneTel: '+18055550142',
    email: '', // optional; empty hides it
    city: 'Your City, CA',
    googleBusinessUrl: '', // empty = shows a pending note
    mapUrl: '', // empty = shows a marked placeholder box
    privacyUrl: '', // empty = shows a pending note
  },

  // ---------------------------------------------------------------------------------------------
  // PHOTOS. Unsplash stock photos (see CREDITS.md). They are NOT jobs done by any company and the page
  // says so while demo:true. To use a client's own photo: put the file in src/assets/ (webp, max ~1600 px
  // wide) and import it above, or put it under public/ and use a string path like 'images/x.webp'.
  // Set `src`, set `stock: false`, clear `credit`/`creditUrl`, rewrite the alt text in `copy.en` and
  // `copy.es` (hero.alt, gallery.items[i].alt) and replace the row in CREDITS.md.
  // `src: null` falls back to a marked SVG illustration (src/components/RoofIllustration.astro).
  // Credits show as "Photo: <credit>" / "Foto: <credit>". Gallery tiles are cropped by CSS (object-cover).
  // ---------------------------------------------------------------------------------------------
  photos: {
    hero: { src: heroImg as Img, stock: true, credit: 'Will Haddock / Unsplash', creditUrl: 'https://unsplash.com/photos/rmIPODeK8WM' },
    gallery: [
      { src: galClayTile as Img, stock: true, credit: 'Robin Joshua / Unsplash' },
      { src: galRainShingles as Img, stock: true, credit: 'Luke Southern / Unsplash' },
      { src: galDormer as Img, stock: true, credit: 'Compagnons / Unsplash' },
      { src: galWoodShake as Img, stock: true, credit: 'Ruedi von Erlach / Unsplash' },
    ],
  },

  reviews: {
    // Real reviews only. Empty list: the section shows a pending note while demo:true and is hidden otherwise.
    items: [] as { quote: string; name: string }[],
  },

  form: {
    connected: false, // false = form is visibly a demo and the button is disabled
    endpoint: '', // form service URL, only used when connected:true
  },

  seo: {
    // JSON-LD RoofingContractor is emitted only when demo:false, using only what is filled in here.
    postal: { street: '', city: '', region: 'CA', zip: '' },
    sameAs: [] as string[],
    openingHours: [] as { days: string[]; opens: string; closes: string }[],
  },

  // Theme. Dark is ALWAYS the default (system preference is ignored); the header button switches to light.
  // Roles: page/surface/raised = backgrounds, fg/muted = text, line = borders (3:1 on page/fields),
  // accent = button fill (onAccent text on it), brand = accent used as TEXT on page/surface/raised.
  // Contrast checked (WCAG): dark text >= 7.8:1, light text >= 5.7:1, onAccent on accent 8.7 / 5.8.
  theme: {
    default: 'dark' as 'dark' | 'light',
    colors: {
      dark: {
        page: '#11171A', surface: '#172125', raised: '#1E2B30',
        fg: '#F3F1EC', muted: '#B4C0C4', line: '#5C7078',
        accent: '#F0A04B', onAccent: '#1A1208', brand: '#F4B063', field: '#0C1113',
      },
      light: {
        page: '#FAF7F2', surface: '#F0EBE2', raised: '#FFFFFF',
        fg: '#1B1F21', muted: '#4E5A5F', line: '#7A858A',
        accent: '#A8480C', onAccent: '#FFFFFF', brand: '#9A3F08', field: '#FFFFFF',
      },
    },
    fonts: {
      heading: 'Roboto Slab',
      body: 'Source Sans 3',
      googleQuery: 'family=Roboto+Slab:wght@600;700&family=Source+Sans+3:wght@400;600;700',
    },
  },

  // ---------------------------------------------------------------------------------------------
  // TEXT, per language. `en` is served at /, `es` at /es/. Both must keep the same shape.
  // Markers: English [SAMPLE] / [TO CONFIRM: ...]; Spanish [MUESTRA] / [POR CONFIRMAR: ...].
  // ---------------------------------------------------------------------------------------------
  copy: {} as { en: Copy; es: Copy },
};

export interface Copy {
  lang: 'en' | 'es';
  locale: string;
  ui: {
    skip: string; mainNav: string; sections: string; langLabel: string; themeToLight: string; themeToDark: string;
    call: string; callBar: string; quoteBar: string; address: string; phone: string; email: string; hours: string;
    areasLabel: string; licenseLabel: string; privacy: string; fictitious: string; illustration: string;
    photoNotice: string; photoBy: string; mapLabel: string; faqTitle: string; menu: string;
  };
  nav: [string, string][];
  banner: string;
  hero: { eyebrow: string; h1: string; sub: string; ctaCall: string; ctaForm: string; trust: string[]; alt: string; caption: string; stockNote: string };
  emergency: { title: string; text: string; button: string };
  services: { title: string; intro: string; note: string; items: { enabled: boolean; title: string; text: string }[] };
  types: { title: string; intro: string; chips: string[] };
  process: { title: string; steps: { title: string; text: string }[] };
  gallery: { title: string; intro: string; note: string; stockNote: string; creditLine: string; items: { label: string; alt: string }[] };
  reviews: { title: string; pending: string; buttonLabel: string; buttonPending: string };
  form: {
    title: string; demoNotice: string; button: string; support: string;
    name: string; phone: string; email: string; city: string; roofType: string; roofTypes: string[]; choose: string;
    message: string; photos: string; contact: string; contactOptions: string[]; disabledNote: string;
  };
  contact: { title: string; address: string; hours: string; areas: string[]; mapPlaceholder: string; mapTitle: string };
  faq: { q: string; a: string }[];
  finalCta: { title: string; text: string; ctaForm: string };
  footer: { demoLine: string; licensePending: string; privacyPending: string };
  seo: { title: string; description: string; ogLocale: string };
}

const en: Copy = {
  lang: 'en',
  locale: 'en_US',
  ui: {
    skip: 'Skip to content', mainNav: 'Main', sections: 'Sections', langLabel: 'Language',
    themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
    call: 'Call', callBar: 'Call now', quoteBar: 'Free quote', address: 'Address', phone: 'Phone', email: 'Email',
    hours: 'Hours', areasLabel: 'Areas we serve', licenseLabel: 'License', privacy: 'Privacy Policy',
    fictitious: '(fictitious)', illustration: '[SAMPLE] Illustration', photoNotice: '[SAMPLE] Photo', photoBy: 'Photo:',
    mapLabel: 'Map placeholder', faqTitle: 'Common questions', menu: 'Menu',
  },
  nav: [['Services', 'services'], ['Roof types', 'types'], ['Process', 'process'], ['Projects', 'projects'], ['FAQ', 'faq'], ['Contact', 'contact']],
  banner: 'Demo template with sample content. Sample Roofing Co. is not a real business. The phone number, address, images and details are placeholders.',
  hero: {
    eyebrow: '[SAMPLE] Roof repair and replacement in Your City, CA',
    h1: 'Stop the leak. Fix the roof.',
    sub: "Tell us what you're seeing and we'll explain what it takes to fix it, what it costs and when we can start. Call for an inspection or request a quote online.",
    ctaCall: 'Call for a Free Quote',
    ctaForm: 'Request a Quote Online',
    trust: [
      '[SAMPLE] Free written quotes',
      '[TO CONFIRM: insurance and bonding details]',
      '[TO CONFIRM: written workmanship warranty, if offered]',
    ],
    alt: 'Rooflines of several houses with dark gray and brown asphalt shingle roofs, gables and wood-shake siding under an overcast sky',
    caption: '[SAMPLE] Illustration, not a real project.',
    stockNote: '[SAMPLE] Stock photo. Not a job done by this company.',
  },
  emergency: {
    title: 'Roof leaking? We can help.',
    text: "[SAMPLE] Tell us where it's leaking and we'll help you plan a temporary fix until the roof can be repaired. [TO CONFIRM: emergency hours and response times]",
    button: 'Call About a Leak',
  },
  services: {
    title: 'What we do',
    intro: 'Small repairs and full replacements, explained in plain language before work starts.',
    note: "[SAMPLE] Not sure what the roof needs? Photos of the problem area help us understand it before we visit.",
    items: [
      { enabled: true, title: 'Roof Repair', text: 'Missing or cracked shingles, damaged flashing, worn seals and small leaks fixed without replacing more roof than necessary.' },
      { enabled: true, title: 'Roof Replacement', text: 'When repairs no longer make sense, we remove the old roofing, check the deck underneath and install the new system.' },
      { enabled: true, title: 'Leak Diagnosis and Inspections', text: 'We trace water stains back to their source and give you a written summary of what we found.' },
      { enabled: true, title: 'Flat and Low-Slope Roofs', text: 'Repairs, recoating and replacement for flat roofs on homes, shops and small commercial buildings.' },
      { enabled: true, title: 'Tile and Shingle Work', text: 'Broken tiles, slipped shingles, ridge caps and valleys repaired so the roof sheds water the way it should.' },
      { enabled: true, title: 'Storm Damage and Tarping', text: 'Temporary protection after a storm, followed by a plan for the permanent repair.' },
      // Off by default. Turn on only if the client offers or subcontracts it.
      { enabled: false, title: 'Gutters and Drainage', text: '[TO CONFIRM: only if the company offers or subcontracts it]' },
    ],
  },
  types: {
    title: 'Roof types we work on',
    intro: '[TO CONFIRM: the roof types the company really installs and repairs. Remove the rest.]',
    chips: ['Asphalt shingle', 'Concrete and clay tile', 'Flat and low-slope', 'Metal', 'Other: ask us'],
  },
  process: {
    title: 'How a roofing job works',
    steps: [
      { title: 'Inspect.', text: 'We look at the roof, the attic if needed, and the damage. You tell us what you have noticed.' },
      { title: 'Quote.', text: 'You get a written quote with the scope of work and the materials. [SAMPLE] Quotes are free.' },
      { title: 'Repair or replace.', text: 'We schedule the work and keep you posted. If we find hidden damage once the roof is open, we call you before doing extra work.' },
      { title: 'Clean-up and walkthrough.', text: 'We clean the site and go over the finished work with you. [TO CONFIRM: warranty policy, if any]' },
    ],
  },
  gallery: {
    title: 'Sample projects',
    intro: '[SAMPLE] Stock photos shown as a sample layout of a project gallery. None of these are jobs done by this company.',
    note: '[TO CONFIRM: real photos of the company’s own work, with the owner’s permission. Before and after pairs only if they are real.]',
    stockNote: '[SAMPLE] Stock photos from Unsplash. They are not the company’s work.',
    creditLine: 'Photos: Robin Joshua, Luke Southern, Compagnons, Ruedi von Erlach / Unsplash',
    items: [
      { label: '[SAMPLE] Clay tile roof', alt: 'Close-up of rows of curved terracotta clay roof tiles in the sun' },
      { label: '[SAMPLE] Rain on asphalt shingles', alt: 'Rain running off a gutter edge onto dark wet asphalt shingles' },
      { label: '[SAMPLE] Dormer and chimney', alt: 'Gray wood-shingle roof with a dormer window and chimney seen through green leaves against a blue sky' },
      { label: '[SAMPLE] Wood shake texture', alt: 'Close-up of overlapping reddish-brown wood shakes in even rows' },
    ],
  },
  reviews: {
    title: 'What customers say',
    pending: '[TO CONFIRM: real customer reviews. This section never shows made-up reviews.]',
    buttonLabel: 'See our Google reviews',
    buttonPending: '[TO CONFIRM: link to the company’s Google Business profile]',
  },
  form: {
    title: 'Request a free quote',
    demoNotice: 'Demo form. It is not connected and nothing you type is sent or saved.',
    button: 'Send Request',
    support: 'Rather talk it through? Call',
    name: 'Name', phone: 'Phone', email: 'Email (optional)', city: 'City',
    roofType: 'Roof type', roofTypes: ['Asphalt shingle', 'Tile', 'Flat or low-slope', 'Metal', 'Not sure'], choose: 'Choose one',
    message: "What's going on with the roof?", photos: 'Photos (optional)',
    contact: 'Preferred contact', contactOptions: ['Call', 'Text', 'Email'],
    disabledNote: 'The send button is disabled until the form is connected.',
  },
  contact: {
    title: 'Contact',
    address: '[SAMPLE] 123 Example Street, Your City, CA 00000',
    hours: '[SAMPLE] Mon–Fri 7:00 AM – 5:00 PM · Sat–Sun closed',
    areas: ['Your City', 'Nearby City 1', 'Nearby City 2', 'Nearby City 3'],
    mapPlaceholder: '[SAMPLE] Map goes here',
    mapTitle: 'Map',
  },
  faq: [
    { q: 'Is the quote free?', a: '[SAMPLE] Yes, written quotes are free. [TO CONFIRM: the company’s real policy]' },
    { q: 'How do I know if I need a repair or a new roof?', a: "It depends on the age and condition of the roof and how widespread the damage is. We'll look at it and tell you honestly which makes sense, including when a repair is enough." },
    { q: 'How long does a job take?', a: 'A small repair can take part of a day. A full replacement takes longer and depends on the size of the roof and the weather. You get a time range with the quote.' },
    { q: 'Will you work with my insurance company?', a: 'If you are filing a claim, we can provide the information about the damage. Coverage and approvals are decided by your insurance company. [TO CONFIRM: what the company really offers]' },
    { q: 'What if it rains during the job?', a: "We plan around the forecast and protect the open areas of the roof. If weather changes the plan, we'll let you know." },
    { q: 'Is the work guaranteed?', a: '[TO CONFIRM: real written warranty. Publish nothing until the company provides it.]' },
  ],
  finalCta: { title: 'Ready to get it fixed?', text: 'Call or send a few photos and we will give you a clear quote.', ctaForm: 'Request a Quote' },
  footer: {
    demoLine: 'Demo template with sample content. Not a real business.',
    licensePending: '[TO CONFIRM: CSLB license number]',
    privacyPending: 'Privacy Policy: [TO CONFIRM]',
  },
  seo: {
    title: 'Sample Roofing Co. | Roof Repair and Replacement, Your City CA (demo)',
    description: 'Demo template for a roofing company: roof repair, replacement, leak diagnosis and free quotes. Sample content only.',
    ogLocale: 'en_US',
  },
};

const es: Copy = {
  lang: 'es',
  locale: 'es_MX',
  ui: {
    skip: 'Saltar al contenido', mainNav: 'Principal', sections: 'Secciones', langLabel: 'Idioma',
    themeToLight: 'Cambiar a modo claro', themeToDark: 'Cambiar a modo oscuro',
    call: 'Llamar', callBar: 'Llamar ya', quoteBar: 'Cotización gratis', address: 'Dirección', phone: 'Teléfono', email: 'Correo',
    hours: 'Horario', areasLabel: 'Zonas que atendemos', licenseLabel: 'Licencia', privacy: 'Aviso de privacidad',
    fictitious: '(ficticio)', illustration: '[MUESTRA] Ilustración', photoNotice: '[MUESTRA] Foto', photoBy: 'Foto:',
    mapLabel: 'Espacio para el mapa', faqTitle: 'Preguntas frecuentes', menu: 'Menú',
  },
  nav: [['Servicios', 'services'], ['Tipos de techo', 'types'], ['Proceso', 'process'], ['Proyectos', 'projects'], ['Preguntas', 'faq'], ['Contacto', 'contact']],
  banner: 'Plantilla de demostración con contenido de muestra. Sample Roofing Co. no es un negocio real. El teléfono, la dirección, las imágenes y los datos son de ejemplo.',
  hero: {
    eyebrow: '[MUESTRA] Reparación y cambio de techos en Su ciudad, CA',
    h1: 'Pare la gotera. Arregle el techo.',
    sub: 'Cuéntenos lo que ve y le explicamos qué hay que hacer, cuánto cuesta y cuándo podemos empezar. Llámenos para una inspección o pida su cotización en línea.',
    ctaCall: 'Llame para una cotización gratis',
    ctaForm: 'Pida su cotización en línea',
    trust: [
      '[MUESTRA] Cotizaciones gratis por escrito',
      '[POR CONFIRMAR: seguro y fianza de la empresa]',
      '[POR CONFIRMAR: garantía por escrito del trabajo, si la ofrecen]',
    ],
    alt: 'Techos de varias casas con shingle asfáltico gris oscuro y café, techos a dos aguas y fachadas de tejamanil bajo un cielo nublado',
    caption: '[MUESTRA] Ilustración, no es un proyecto real.',
    stockNote: '[MUESTRA] Foto de banco de imágenes. No es un trabajo de esta empresa.',
  },
  emergency: {
    title: '¿Hay goteras? Podemos ayudarle.',
    text: '[MUESTRA] Díganos por dónde se mete el agua y le ayudamos a planear una solución temporal mientras se repara el techo. [POR CONFIRMAR: horario y tiempos de respuesta en emergencias]',
    button: 'Llamar por una gotera',
  },
  services: {
    title: 'Lo que hacemos',
    intro: 'Desde reparaciones chicas hasta cambios completos de techo, explicados en palabras sencillas antes de empezar.',
    note: '[MUESTRA] ¿No sabe qué necesita su techo? Unas fotos del área ayudan a entender el problema antes de la visita.',
    items: [
      { enabled: true, title: 'Reparación de techos', text: 'Tejas faltantes o quebradas, hojalatería dañada, sellos gastados y goteras chicas, sin cambiar más techo del necesario.' },
      { enabled: true, title: 'Cambio de techo', text: 'Cuando ya no conviene seguir reparando, quitamos el material viejo, revisamos la base y instalamos el techo nuevo.' },
      { enabled: true, title: 'Diagnóstico de goteras e inspecciones', text: 'Seguimos las manchas de agua hasta encontrar el origen y le damos por escrito lo que encontramos.' },
      { enabled: true, title: 'Techos planos y de poca pendiente', text: 'Reparación, recubrimiento y cambio de techos planos en casas, talleres y negocios chicos.' },
      { enabled: true, title: 'Trabajos en teja y shingle', text: 'Tejas rotas, shingles corridos, caballetes y valles arreglados para que el techo desagüe como debe.' },
      { enabled: true, title: 'Daños por tormenta y lonas', text: 'Protección temporal después de una tormenta y un plan para la reparación definitiva.' },
      { enabled: false, title: 'Canalones y drenaje', text: '[POR CONFIRMAR: solo si la empresa lo ofrece o lo subcontrata]' },
    ],
  },
  types: {
    title: 'Tipos de techo que trabajamos',
    intro: '[POR CONFIRMAR: los tipos de techo que la empresa realmente instala y repara. Quitar los demás.]',
    chips: ['Shingle asfáltico', 'Teja de concreto y de barro', 'Plano y de poca pendiente', 'Metálico', 'Otro: pregúntenos'],
  },
  process: {
    title: 'Cómo es un trabajo de techo',
    steps: [
      { title: 'Inspección.', text: 'Revisamos el techo, el ático si hace falta, y el daño. Usted nos cuenta lo que ha notado.' },
      { title: 'Cotización.', text: 'Recibe una cotización por escrito con el trabajo y los materiales. [MUESTRA] La cotización es gratis.' },
      { title: 'Reparar o cambiar.', text: 'Programamos el trabajo y le mantenemos al tanto. Si al abrir el techo encontramos daño escondido, le llamamos antes de hacer trabajo extra.' },
      { title: 'Limpieza y revisión final.', text: 'Limpiamos el lugar y repasamos con usted el trabajo terminado. [POR CONFIRMAR: política de garantía, si la hay]' },
    ],
  },
  gallery: {
    title: 'Proyectos de muestra',
    intro: '[MUESTRA] Fotos de banco de imágenes que muestran cómo se verá una galería de proyectos. Ninguna es un trabajo de esta empresa.',
    note: '[POR CONFIRMAR: fotos reales del trabajo de la empresa, con permiso del dueño de la propiedad. Antes y después solo si son reales.]',
    stockNote: '[MUESTRA] Fotos de banco de imágenes de Unsplash. No son trabajo de la empresa.',
    creditLine: 'Fotos: Robin Joshua, Luke Southern, Compagnons, Ruedi von Erlach / Unsplash',
    items: [
      { label: '[MUESTRA] Techo de teja de barro', alt: 'Acercamiento de hileras de tejas curvas de barro color terracota bajo el sol' },
      { label: '[MUESTRA] Lluvia sobre shingle asfáltico', alt: 'Lluvia escurriendo por el borde de un canalón sobre shingles asfálticos oscuros y mojados' },
      { label: '[MUESTRA] Buhardilla y chimenea', alt: 'Techo gris de tejamanil con una buhardilla y una chimenea, visto entre hojas verdes y un cielo azul' },
      { label: '[MUESTRA] Textura de tejamanil de madera', alt: 'Acercamiento de tejamanil de madera rojizo traslapado en hileras parejas' },
    ],
  },
  reviews: {
    title: 'Lo que dicen los clientes',
    pending: '[POR CONFIRMAR: reseñas reales de clientes. Esta sección nunca muestra reseñas inventadas.]',
    buttonLabel: 'Ver reseñas en Google',
    buttonPending: '[POR CONFIRMAR: enlace al perfil de Google Business de la empresa]',
  },
  form: {
    title: 'Pida su cotización gratis',
    demoNotice: 'Formulario de demostración. No está conectado y nada de lo que escriba se envía ni se guarda.',
    button: 'Enviar solicitud',
    support: '¿Prefiere platicarlo? Llame al',
    name: 'Nombre', phone: 'Teléfono', email: 'Correo (opcional)', city: 'Ciudad',
    roofType: 'Tipo de techo', roofTypes: ['Shingle asfáltico', 'Teja', 'Plano o de poca pendiente', 'Metálico', 'No sé'], choose: 'Elija uno',
    message: '¿Qué le pasa al techo?', photos: 'Fotos (opcional)',
    contact: 'Cómo prefiere que le contactemos', contactOptions: ['Llamada', 'Mensaje de texto', 'Correo'],
    disabledNote: 'El botón de enviar está desactivado hasta que se conecte el formulario.',
  },
  contact: {
    title: 'Contacto',
    address: '[MUESTRA] 123 Calle Ejemplo, Su ciudad, CA 00000',
    hours: '[MUESTRA] Lun–Vie 7:00 a. m. – 5:00 p. m. · Sáb–Dom cerrado',
    areas: ['Su ciudad', 'Ciudad cercana 1', 'Ciudad cercana 2', 'Ciudad cercana 3'],
    mapPlaceholder: '[MUESTRA] Aquí va el mapa',
    mapTitle: 'Mapa',
  },
  faq: [
    { q: '¿La cotización es gratis?', a: '[MUESTRA] Sí, las cotizaciones por escrito son gratis. [POR CONFIRMAR: la política real de la empresa]' },
    { q: '¿Cómo sé si necesito una reparación o un techo nuevo?', a: 'Depende de la edad y el estado del techo y de qué tan extenso sea el daño. Lo revisamos y le decimos con franqueza qué conviene, incluso cuando basta con una reparación.' },
    { q: '¿Cuánto tarda el trabajo?', a: 'Una reparación chica puede llevar parte de un día. Un cambio completo tarda más y depende del tamaño del techo y del clima. Con la cotización le damos un rango de tiempo.' },
    { q: '¿Trabajan con mi compañía de seguros?', a: 'Si va a presentar un reclamo, podemos darle la información del daño. La cobertura y la aprobación las decide su aseguradora. [POR CONFIRMAR: lo que la empresa realmente ofrece]' },
    { q: '¿Y si llueve durante el trabajo?', a: 'Planeamos según el pronóstico y protegemos las partes abiertas del techo. Si el clima cambia el plan, se lo avisamos.' },
    { q: '¿El trabajo tiene garantía?', a: '[POR CONFIRMAR: garantía real por escrito. No publicar nada hasta que la empresa la entregue.]' },
  ],
  finalCta: { title: '¿Listo para arreglarlo?', text: 'Llámenos o mándenos unas fotos y le damos una cotización clara.', ctaForm: 'Pedir cotización' },
  footer: {
    demoLine: 'Plantilla de demostración con contenido de muestra. No es un negocio real.',
    licensePending: '[POR CONFIRMAR: número de licencia CSLB]',
    privacyPending: 'Aviso de privacidad: [POR CONFIRMAR]',
  },
  seo: {
    title: 'Sample Roofing Co. | Reparación y cambio de techos, Su ciudad CA (demo)',
    description: 'Plantilla de demostración para una empresa de techos: reparación, cambio de techo, diagnóstico de goteras y cotización gratis. Solo contenido de muestra.',
    ogLocale: 'es_MX',
  },
};

site.copy = { en, es };
