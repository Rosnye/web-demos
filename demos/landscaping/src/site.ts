// SINGLE SOURCE OF CONTENT. Edit this file to clone the template for a new landscaping client.
// demo:true  -> demo banner, [SAMPLE]/[MUESTRA] notes, "stock photo" labels, noindex, no JSON-LD.
// demo:false -> real client: banner, notes, stock labels and noindex disappear. `npm run build` then FAILS while any
//               [TO CONFIRM]/[SAMPLE]/[POR CONFIRMAR]/[MUESTRA]/[PENDIENTE] text is still in the HTML.
// Everything below is invented sample content for a fictional company. No real business, license, years or reviews.
import type { ImageMetadata } from 'astro';

import heroImg from './assets/hero-rose-garden.webp';
import galAloeWall from './assets/gallery-aloe-wall.webp';
import galLawnAloe from './assets/gallery-lawn-aloe.webp';
import galAgaveGravel from './assets/gallery-agave-gravel.webp';
import galCactusBlock from './assets/gallery-cactus-block.webp';

type Img = ImageMetadata | string | null;

const PHONE = '805-555-0117'; // fictitious (555-01XX range)

export const site = {
  demo: true,

  brand: {
    name: 'Sample Landscaping Co.', // text wordmark, no logo file
    phoneDisplay: PHONE,
    phoneTel: '+18055550117',
    email: '', // optional; empty hides it
    googleBusinessUrl: '', // empty = shows a pending note
    mapUrl: '', // empty = shows a marked placeholder box
    privacyUrl: '', // empty = shows a pending note
  },

  // Photos: Unsplash stock (see CREDITS.md). NOT jobs done by any company; the page says so while demo:true.
  // To use a client's own photo: put a webp (max ~1600 px wide) in src/assets/, import it above, set `stock:false`,
  // clear `credit`/`creditUrl`, rewrite the alt/label in copy.en and copy.es, and update CREDITS.md.
  photos: {
    hero: { src: heroImg as Img, stock: true, credit: 'David Billington / Unsplash', creditUrl: 'https://unsplash.com/photos/oOq2RO52UPM' },
    // Order matches copy.*.gallery.items. Tall photo first (spans two rows on large screens).
    gallery: [
      { src: galAloeWall as Img, stock: true, credit: 'Vivian Luciano / Unsplash', creditUrl: 'https://unsplash.com/photos/rEdRQB8-YqE' },
      { src: galLawnAloe as Img, stock: true, credit: 'Grant Durr / Unsplash', creditUrl: 'https://unsplash.com/photos/HH8-EsG8rYo' },
      { src: galAgaveGravel as Img, stock: true, credit: 'snap wander / Unsplash', creditUrl: 'https://unsplash.com/photos/52wGpLQNrKc' },
      { src: galCactusBlock as Img, stock: true, credit: 'Artur Matosyan / Unsplash', creditUrl: 'https://unsplash.com/photos/4inP5NLTr30' },
    ],
  },

  reviews: {
    // Real reviews only, with the customer's permission. Empty: shows a pending box while demo:true, hidden otherwise.
    items: [] as { quote: string; name: string }[],
  },

  form: {
    connected: false, // false = visibly a demo form; submitting shows the "nothing was sent" message
    endpoint: '', // form service URL, only used when connected:true
  },

  seo: {
    // JSON-LD (HomeAndConstructionBusiness) is emitted only when demo:false, using only what is filled in here.
    postal: { street: '', city: '', region: 'CA', zip: '' },
    sameAs: [] as string[],
    openingHours: [] as { days: string[]; opens: string; closes: string }[],
  },

  // Theme. Dark is ALWAYS the default (system preference is ignored); the header button switches to light.
  // Roles: page/surface/raised = backgrounds, fg/muted = text, line = decorative borders, fieldBorder = form field
  // borders (>= 3:1), accent = primary button fill (onAccent text on it), brand = green used as TEXT/links,
  // outline = secondary button outline and text, focus = focus ring, markBg/markFg = [SAMPLE] highlight.
  // Contrast measured with the WCAG formula, see README "Theme".
  theme: {
    default: 'dark' as 'dark' | 'light',
    colors: {
      dark: {
        page: '#0F1D16', surface: '#172A20', raised: '#1F3629',
        fg: '#EEF3EA', muted: '#B4C4B6', line: '#2E4A39', fieldBorder: '#5E8068', fieldBg: '#0F1D16',
        accent: '#E3B66B', accentHover: '#EFC987', onAccent: '#10190F', brand: '#7FCB8E', outline: '#E3B66B', focus: '#7FCB8E',
        markBg: '#E3B66B', markFg: '#10190F',
      },
      light: {
        page: '#F6F3E9', surface: '#FFFFFF', raised: '#E7EEE0',
        fg: '#14261B', muted: '#43584A', line: '#D9D4C0', fieldBorder: '#7A8A7E', fieldBg: '#FFFFFF',
        accent: '#1F5C36', accentHover: '#174A2B', onAccent: '#FFFFFF', brand: '#1F5C36', outline: '#1F5C36', focus: '#1F5C36',
        markBg: '#E3B66B', markFg: '#10190F',
      },
    },
    fonts: {
      heading: 'Fraunces',
      body: 'DM Sans',
      googleQuery: 'family=Fraunces:wght@600;700&family=DM+Sans:wght@400;500;700',
    },
  },

  // Text per language. `en` is served at /, `es` at /es/. Both must keep the same shape (type Copy).
  // Markers: English [SAMPLE] / [TO CONFIRM: ...]; Spanish [MUESTRA] / [POR CONFIRMAR: ...].
  copy: {
    en: {
      lang: 'en',
      locale: 'en_US',
      ui: {
        skip: 'Skip to content', mainNav: 'Main', sections: 'Sections', langLabel: 'Language',
        themeToLight: 'Switch to light theme', themeToDark: 'Switch to dark theme', themeDark: 'Dark', themeLight: 'Light',
        call: 'Call', callBar: 'Call now', quoteBar: 'Get a quote', phoneLabel: 'Phone', addressLabel: 'Address', hoursLabel: 'Hours',
        licenseLabel: 'CA Contractor License', privacyLabel: 'Privacy', stock: 'Stock photo', photoBy: 'Photo:', mapLabel: 'Map placeholder',
        langName: { en: 'English', es: 'Español' }, required: 'required', optional: 'optional',
      },
      seo: {
        title: 'Sample Landscaping Co. | Lawn Care, Irrigation and Garden Design in Your City, CA',
        description: `Sample demo page for a landscaping company: yard maintenance, drought-tolerant gardens, irrigation, patios and more. Call ${PHONE} for a quote. Not a real business.`,
        ogLocale: 'en_US',
      },
      banner: 'Demo template with sample content. Sample Landscaping Co. is not a real business. The phone number, address, photos and details below are placeholders.',
      nav: [['Services', 'services'], ['Projects', 'projects'], ['Process', 'process'], ['Gallery', 'gallery'], ['FAQ', 'faq'], ['Contact', 'contact']] as [string, string][],
      hero: {
        eyebrow: 'Landscaping in Your City, CA',
        h1: 'A yard you actually enjoy being in.',
        sub: 'Lawn care, planting, irrigation and patios for homes and small commercial properties. Tell us about your yard and we will send you a clear quote.',
        ctaCall: 'Call for a Quote', ctaForm: 'Request a Quote',
        trust: ['[SAMPLE: years in business]', '[SAMPLE: license and insurance]', '[SAMPLE: response time]'],
        alt: 'Garden bed in soft evening light with pink and orange roses, silvery lavender-cotton, yellow flowers and ornamental grasses, a stepping-stone path and a green lawn in front.',
        stockNote: '[SAMPLE] Stock photo, not our work.',
      },
      services: {
        title: 'What we do',
        intro: 'Pick one service or bundle a few. We will tell you what makes sense for your yard.',
        items: [
          { enabled: true, title: 'Lawn and Garden Maintenance', text: 'Mowing, edging, weeding, fertilizing and seasonal cleanups, on a schedule that fits your property.' },
          { enabled: true, title: 'Tree and Shrub Trimming', text: 'Shaping, thinning and removing overgrowth. [TO CONFIRM: whether you do tall-tree work or only shrubs and small trees]' },
          { enabled: true, title: 'Irrigation and Sprinklers', text: 'Installing, repairing and adjusting sprinklers and drip lines so water goes where plants need it.' },
          { enabled: true, title: 'Design and Planting', text: 'A planting plan for your space, then beds, trees, shrubs and color installed to match.' },
          { enabled: true, title: 'Drought-Tolerant Landscaping', text: 'Water-wise gardens with plants suited to our dry climate, mulch and drip irrigation.' },
          { enabled: true, title: 'Hardscape', text: 'Patios, walkways and retaining walls in pavers, stone or concrete. [TO CONFIRM: materials and heights you build]' },
          { enabled: true, title: 'Cleanup and Debris Removal', text: 'Green waste, old plants, rocks and yard clutter hauled away.' },
          { enabled: true, title: 'Sod Installation', text: 'New lawn from rolled sod, including soil prep and first-watering instructions.' },
        ],
        note: '[TO CONFIRM: remove any service the business does not offer]',
      },
      projects: {
        title: 'Homes and properties we work on',
        items: [
          { title: 'Residential', text: 'Front and back yards, side yards, new-home landscaping and makeovers. Small jobs and full redesigns.' },
          { title: 'Commercial and HOA', text: 'Small offices, retail, apartment communities and HOA common areas. Recurring maintenance or one-time projects. [TO CONFIRM: commercial/HOA jobs you take]' },
        ],
      },
      process: {
        title: 'How it works',
        steps: [
          { title: 'Tell us about your yard', text: 'Call or send the form with your address, what you want done and any photos.' },
          { title: 'We take a look', text: 'We visit, measure and talk through options. [TO CONFIRM: whether the visit is free]' },
          { title: 'You get a clear quote', text: 'Scope, materials, price and timing in writing. Questions are welcome.' },
          { title: 'We do the work', text: 'We schedule it, do the job and clean up. We walk the yard with you at the end.' },
        ],
      },
      gallery: {
        title: 'Ideas and styles',
        intro: 'Stock photos shown as examples of styles. These are not our work. [SAMPLE: replace with the company\'s own project photos]',
        items: [
          { label: 'aloe plants and rocks along a block wall', alt: 'Tall aloe plants and a row of volcanic rocks in a dry garden bed beside a light block wall at sunset, with a small solar path light.' },
          { label: 'fresh lawn with a large aloe', alt: 'A large aloe with spiky green and orange-tipped leaves in front of a well-kept, bright green lawn and tall trees under a clear blue sky.' },
          { label: 'agave plants in a gravel bed', alt: 'Several blue-green agave plants growing in a bed of fine gravel edged with white stones.' },
          { label: 'cactus and gravel with a block screen', alt: 'Two barrel cacti in dark gravel in front of a decorative screen wall made of open concrete blocks.' },
        ],
      },
      reviews: {
        title: 'What customers say',
        pending: '[SAMPLE: Google reviews from real customers go here. Reviews are only shown with the customer\'s permission.]',
        buttonLabel: 'See our reviews on Google',
        buttonPending: '[TO CONFIRM: Google Business Profile link]',
      },
      area: {
        title: 'Where we work',
        areas: ['[SAMPLE] Your City', 'Nearby City 1', 'Nearby City 2', 'Nearby City 3'],
        text: 'Not sure if we cover your street? Call and ask. [TO CONFIRM: real service area]',
        mapPlaceholder: '[SAMPLE: map goes here]',
        mapTitle: 'Service area map',
      },
      form: {
        title: 'Request a quote',
        demoNotice: 'This is a demo form. It does not send anything yet.',
        name: 'Name', phone: 'Phone', email: 'Email (optional)', city: 'Your city',
        needs: 'What do you need?', message: 'Tell us about your yard',
        contact: 'Preferred contact', contactOptions: ['Call', 'Text', 'Email'],
        button: 'Send request',
        demoSent: `Demo only: nothing was sent. Call ${PHONE} instead.`,
        privacy: '[TO CONFIRM: privacy policy link]',
        support: 'Prefer to talk? Call',
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          { q: 'How do I get a quote?', a: 'Call or send the form. We usually need to see the yard, since price depends on size, access, materials and what is already there. [TO CONFIRM: whether quotes by photo are possible for small jobs]' },
          { q: 'Do you work with water restrictions?', a: 'Many cities and water districts set rules on when and how much you can water. We can adjust sprinklers and plan new gardens to follow your local rules. Check with your water provider for the current ones.' },
          { q: 'What is a drought-tolerant garden?', a: 'A garden built with plants that need little water once established, plus mulch and drip irrigation. It still needs care, especially in the first months while plants settle in.' },
          { q: 'When is the best time to plant?', a: 'Fall and early spring are often good for planting in Southern California, but it depends on the plant and the weather. We will tell you what works for your project.' },
          { q: 'Do patios and retaining walls need a permit?', a: 'Sometimes. It depends on your city and on the size and height of the work. We can tell you what to check before we start. [TO CONFIRM: who pulls permits, you or the client]' },
          { q: 'Do you offer regular maintenance?', a: '[TO CONFIRM: weekly, every other week, monthly or one-time visits, and whether there is a minimum]' },
          { q: 'Are you licensed and insured?', a: '[TO CONFIRM: CSLB license number and classification (C-27 Landscaping Contractor), and insurance details]. Anyone can check a license at cslb.ca.gov.' },
        ],
      },
      finalCta: {
        title: 'Ready to fix up your yard?',
        text: 'Call or send us a few details. We will get back to you with next steps. [TO CONFIRM: reply time]',
        ctaForm: 'Request a Quote',
      },
      footer: {
        address: '[SAMPLE] 123 Example Street, Your City, CA 00000',
        hours: '[SAMPLE: Mon-Fri, 7am-5pm]',
        license: '[TO CONFIRM: number]',
        privacy: '[TO CONFIRM: link]',
        demoLine: 'Demo template. Not a real business. Stock photos are from Unsplash (see credits).',
      },
    },
    es: {
      lang: 'es',
      locale: 'es_US',
      ui: {
        skip: 'Saltar al contenido', mainNav: 'Principal', sections: 'Secciones', langLabel: 'Idioma',
        themeToLight: 'Cambiar a tema claro', themeToDark: 'Cambiar a tema oscuro', themeDark: 'Oscuro', themeLight: 'Claro',
        call: 'Llame al', callBar: 'Llamar ahora', quoteBar: 'Cotización', phoneLabel: 'Teléfono', addressLabel: 'Dirección', hoursLabel: 'Horario',
        licenseLabel: 'Licencia de contratista de CA', privacyLabel: 'Privacidad', stock: 'Foto de stock', photoBy: 'Foto:', mapLabel: 'Espacio para el mapa',
        langName: { en: 'English', es: 'Español' }, required: 'obligatorio', optional: 'opcional',
      },
      seo: {
        title: 'Sample Landscaping Co. | Jardinería, Riego y Diseño de Jardines en Su ciudad, CA',
        description: `Página de muestra de una compañía de jardinería: mantenimiento, jardines de bajo consumo de agua, riego, patios y más. Llame al ${PHONE} para una cotización. No es un negocio real.`,
        ogLocale: 'es_US',
      },
      banner: 'Página de demostración con contenido de muestra. Sample Landscaping Co. no es un negocio real. El teléfono, la dirección, las fotos y los datos son de ejemplo.',
      nav: [['Servicios', 'services'], ['Proyectos', 'projects'], ['Proceso', 'process'], ['Galería', 'gallery'], ['Preguntas', 'faq'], ['Contacto', 'contact']] as [string, string][],
      hero: {
        eyebrow: 'Jardinería en Su ciudad, CA',
        h1: 'Un jardín donde dé gusto estar.',
        sub: 'Cuidado de pasto, plantación, riego y patios para casas y pequeños negocios. Cuéntenos de su jardín y le mandamos una cotización clara.',
        ctaCall: 'Llame para una cotización', ctaForm: 'Pida su cotización',
        trust: ['[MUESTRA: años en el negocio]', '[MUESTRA: licencia y seguro]', '[MUESTRA: tiempo de respuesta]'],
        alt: 'Cama de jardín con luz suave de tarde: rosas rosadas y naranjas, santolina plateada, flores amarillas y pastos ornamentales, con un andador de piedras y pasto verde al frente.',
        stockNote: '[MUESTRA] Foto de stock, no es trabajo nuestro.',
      },
      services: {
        title: 'Lo que hacemos',
        intro: 'Elija un servicio o combine varios. Le decimos qué conviene para su jardín.',
        items: [
          { enabled: true, title: 'Mantenimiento de jardín y pasto', text: 'Corte, bordes, deshierbe, abono y limpiezas de temporada, con un horario que le acomode.' },
          { enabled: true, title: 'Poda de árboles y arbustos', text: 'Dar forma, aclarar y quitar lo que ya se creció demasiado. [POR CONFIRMAR: si hacen árboles altos o solo arbustos y árboles chicos]' },
          { enabled: true, title: 'Riego y aspersores', text: 'Instalación, reparación y ajuste de aspersores y líneas de goteo para que el agua llegue a donde la planta la necesita.' },
          { enabled: true, title: 'Diseño y plantación', text: 'Un plan de plantas para su espacio, y luego camas, árboles, arbustos y color instalados como se planeó.' },
          { enabled: true, title: 'Jardines de bajo consumo de agua', text: 'Jardines que ahorran agua, con plantas adecuadas para nuestro clima seco, mulch y riego por goteo.' },
          { enabled: true, title: 'Patios y muros (hardscape)', text: 'Patios, andadores y muros de contención en adoquín, piedra o concreto. [POR CONFIRMAR: materiales y alturas que construyen]' },
          { enabled: true, title: 'Limpieza y retiro de desechos', text: 'Ramas, plantas viejas, piedras y tiliches del jardín, nos los llevamos.' },
          { enabled: true, title: 'Pasto en rollo (sod)', text: 'Pasto nuevo en rollo, con preparación de la tierra e instrucciones para los primeros riegos.' },
        ],
        note: '[POR CONFIRMAR: quitar cualquier servicio que el negocio no ofrezca]',
      },
      projects: {
        title: 'Casas y propiedades que atendemos',
        items: [
          { title: 'Residencial', text: 'Jardines del frente y de atrás, lados de la casa, jardines de casas nuevas y remodelaciones. Trabajos chicos y rediseños completos.' },
          { title: 'Comercial y HOA', text: 'Oficinas pequeñas, locales, apartamentos y áreas comunes de HOA. Mantenimiento regular o proyectos de una sola vez. [POR CONFIRMAR: trabajos comerciales y de HOA que aceptan]' },
        ],
      },
      process: {
        title: 'Cómo trabajamos',
        steps: [
          { title: 'Cuéntenos de su jardín', text: 'Llame o mande el formulario con su dirección, lo que quiere hacer y fotos si tiene.' },
          { title: 'Vamos a verlo', text: 'Visitamos, medimos y platicamos las opciones. [POR CONFIRMAR: si la visita es gratis]' },
          { title: 'Recibirá una cotización clara', text: 'Trabajo, materiales, precio y tiempos por escrito. Las preguntas son bienvenidas.' },
          { title: 'Hacemos el trabajo', text: 'Lo programamos, lo hacemos y dejamos limpio. Al final recorremos el jardín con usted.' },
        ],
      },
      gallery: {
        title: 'Ideas y estilos',
        intro: 'Fotos de stock como ejemplo de estilos. No son trabajos nuestros. [MUESTRA: reemplazar con fotos de proyectos de la compañía]',
        items: [
          { label: 'áloes y rocas junto a un muro de block', alt: 'Áloes altos y una hilera de rocas volcánicas en una cama de jardín seca junto a un muro claro de block, al atardecer, con una lámpara solar pequeña.' },
          { label: 'pasto recién cuidado con un áloe grande', alt: 'Un áloe grande de hojas verdes con puntas naranjas frente a un pasto verde brillante bien cuidado y árboles altos bajo un cielo azul despejado.' },
          { label: 'agaves en una cama de grava', alt: 'Varios agaves verde azulado creciendo en una cama de grava fina con piedras blancas en el borde.' },
          { label: 'cactus y grava con una celosía de block', alt: 'Dos cactus de barril sobre grava oscura frente a un muro decorativo de bloques de concreto abiertos.' },
        ],
      },
      reviews: {
        title: 'Lo que dicen los clientes',
        pending: '[MUESTRA: aquí van reseñas reales de Google de clientes. Solo se muestran con permiso del cliente.]',
        buttonLabel: 'Vea nuestras reseñas en Google',
        buttonPending: '[POR CONFIRMAR: enlace al perfil de Google Business]',
      },
      area: {
        title: 'Dónde trabajamos',
        areas: ['[MUESTRA] Su ciudad', 'Ciudad cercana 1', 'Ciudad cercana 2', 'Ciudad cercana 3'],
        text: '¿No sabe si llegamos a su calle? Llámenos y le decimos. [POR CONFIRMAR: zona de servicio real]',
        mapPlaceholder: '[MUESTRA: aquí va el mapa]',
        mapTitle: 'Mapa de la zona de servicio',
      },
      form: {
        title: 'Pida su cotización',
        demoNotice: 'Este es un formulario de demostración. Todavía no envía nada.',
        name: 'Nombre', phone: 'Teléfono', email: 'Correo (opcional)', city: 'Su ciudad',
        needs: '¿Qué necesita?', message: 'Cuéntenos de su jardín',
        contact: 'Cómo prefiere que le contactemos', contactOptions: ['Llamada', 'Mensaje de texto', 'Correo'],
        button: 'Enviar solicitud',
        demoSent: `Solo demostración: no se envió nada. Mejor llame al ${PHONE}.`,
        privacy: '[POR CONFIRMAR: enlace a política de privacidad]',
        support: '¿Prefiere hablar? Llame al',
      },
      faq: {
        title: 'Preguntas frecuentes',
        items: [
          { q: '¿Cómo pido una cotización?', a: 'Llame o mande el formulario. Normalmente necesitamos ver el jardín, porque el precio depende del tamaño, el acceso, los materiales y lo que ya hay. [POR CONFIRMAR: si se pueden cotizar trabajos chicos por fotos]' },
          { q: '¿Trabajan con las restricciones de agua?', a: 'Muchas ciudades y distritos de agua ponen reglas de cuándo y cuánto se puede regar. Podemos ajustar los aspersores y planear jardines nuevos para cumplir con las reglas de su zona. Consulte con su proveedor de agua las reglas actuales.' },
          { q: '¿Qué es un jardín de bajo consumo de agua?', a: 'Un jardín con plantas que necesitan poca agua cuando ya se establecieron, más mulch y riego por goteo. Sí necesita cuidado, sobre todo los primeros meses mientras las plantas agarran raíz.' },
          { q: '¿Cuándo es mejor plantar?', a: 'El otoño y el principio de la primavera suelen ser buenos en el sur de California, pero depende de la planta y del clima. Le decimos qué conviene para su proyecto.' },
          { q: '¿Los patios y muros de contención necesitan permiso?', a: 'A veces. Depende de su ciudad y del tamaño y la altura de la obra. Le avisamos qué revisar antes de empezar. [POR CONFIRMAR: quién tramita los permisos, la compañía o el cliente]' },
          { q: '¿Ofrecen mantenimiento regular?', a: '[POR CONFIRMAR: visitas semanales, cada dos semanas, mensuales o de una sola vez, y si hay mínimo]' },
          { q: '¿Tienen licencia y seguro?', a: '[POR CONFIRMAR: número de licencia CSLB y clasificación (C-27 Contratista de Jardinería), y datos del seguro]. Cualquier persona puede revisar una licencia en cslb.ca.gov.' },
        ],
      },
      finalCta: {
        title: '¿Listo para arreglar su jardín?',
        text: 'Llame o mándenos unos datos. Le respondemos con los siguientes pasos. [POR CONFIRMAR: tiempo de respuesta]',
        ctaForm: 'Pida su cotización',
      },
      footer: {
        address: '[MUESTRA] Calle Ejemplo 123, Su ciudad, CA 00000',
        hours: '[MUESTRA: lunes a viernes, 7am-5pm]',
        license: '[POR CONFIRMAR: número]',
        privacy: '[POR CONFIRMAR: enlace]',
        demoLine: 'Plantilla de demostración. No es un negocio real. Las fotos de stock son de Unsplash (vea los créditos).',
      },
    },
  },
};

export type Copy = (typeof site.copy)['en'];
