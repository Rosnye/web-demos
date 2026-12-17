// SINGLE SOURCE OF CONTENT. Edit this file to clone the template for a new client.
// Set demo:false for a real client: hides banner, [SAMPLE] labels and noindex.
// Images: swap the files in src/assets/ or point `src` to a path under public/ (see README).
import type { ImageMetadata } from 'astro';
import heroImg from './assets/hero-collision-repair.webp';
import galleryPanelSanding from './assets/gallery-panel-sanding.webp';
import galleryUvCure from './assets/gallery-uv-cure.webp';
import galleryPolishing from './assets/gallery-polishing.webp';

export const site = {
  demo: true,

  brand: {
    name: 'Sample Auto Body',
    nameShort: 'SAMPLE AUTO BODY',
    phoneDisplay: '805-555-0100',
    phoneTel: '+18055550100',
    email: '', // optional
    address: '[SAMPLE] 123 Example Street, Your City, CA 00000',
    city: 'Your City, CA',
    areas: ['Your City', 'Nearby City 1', 'Nearby City 2', 'Nearby City 3'],
    hours: 'Mon–Fri 8:00 AM – 5:30 PM · Sat by appointment · Sun closed',
    bar: '[TO CONFIRM: shop’s real BAR number]',
    googleBusinessUrl: '', // empty = shows placeholder
    mapUrl: '', // empty = shows placeholder box
    privacyUrl: '', // empty = shows [TO CONFIRM]
  },

  banner:
    'Demo template with sample content. Sample Auto Body is not a real business. The phone number, address, photos and details below are placeholders.',

  hero: {
    eyebrow: '[SAMPLE] Collision repair and auto paint in Your City, CA',
    h1: 'Collision damage fixed right. Paint that matches.',
    sub: "From a parking-lot dent to a full collision repair, bring your car in for a free written estimate. We'll walk you through the damage, the cost and the timeline before any work starts.",
    ctaCall: 'Call for a Free Estimate',
    ctaForm: 'Request an Estimate Online',
    trust: [
      '[SAMPLE] Free written estimates',
      '[TO CONFIRM: real certification or affiliation, e.g. I-CAR, only if the shop has one]',
      '[TO CONFIRM: real written warranty, if offered]',
    ],
  },

  services: {
    title: 'What we repair',
    intro: "Tell us what happened and we'll tell you what it takes to fix it.",
    note: "[SAMPLE] Not sure what you need? Send us a photo and we'll point you in the right direction.",
    items: [
      { enabled: true, title: 'Collision Repair', text: 'Frame and body damage from accidents, from fender benders to major hits. We check the damage, explain the repair and put the panels back where they belong.' },
      { enabled: true, title: 'Auto Painting and Color Matching', text: "Full and partial paint jobs. We mix paint to match your car's color code so the repair blends with the rest of the vehicle." },
      { enabled: true, title: 'Dent Repair and PDR', text: "Small dents, door dings and hail marks. When the paint is intact, paintless dent repair can often fix the dent without repainting. We'll tell you honestly whether your dent qualifies." },
      { enabled: true, title: 'Bumper Repair and Replacement', text: 'Cracked, scuffed or pushed-in bumpers repaired or replaced, then painted to match.' },
      { enabled: true, title: 'Scratch and Scuff Repair', text: 'Key scratches, parking-lot scrapes and faded clear coat. Sanded, filled, painted and blended.' },
      { enabled: true, title: 'Detailing and Final Finish', text: 'Your car comes back washed and finished after repair. [SAMPLE] Standalone detailing packages: [TO CONFIRM: offer or remove this card].' },
      // Off by default. Turn on only if the client offers or subcontracts it.
      { enabled: false, title: 'Auto Glass', text: '[TO CONFIRM: only if the shop offers or subcontracts it].' },
    ],
  },

  process: {
    title: 'How a repair works',
    steps: [
      { title: 'Get your estimate.', text: 'Call, fill out the form or stop by. We inspect the damage and give you a written estimate. [SAMPLE] Estimates are free.' },
      { title: 'Sort out insurance.', text: "If you're filing a claim, we can work with your insurance company on the repair estimate and paperwork. You decide how to proceed." },
      { title: 'We repair it.', text: 'We fix the structure, body panels and paint. If we find hidden damage once the car is opened up, we contact you before doing extra work.' },
      { title: 'Pick up your car.', text: 'We go over the finished repair with you at pickup. [TO CONFIRM: real warranty policy, if any].' },
    ],
  },

  insurance: {
    title: 'Dealing with insurance',
    text: "You have the right to choose the repair shop you want. Your insurance company may suggest one, but in California the choice is yours. We can give you an estimate and help with the paperwork, whether you're filing a claim or paying out of pocket. Coverage, deductibles and approvals are decided by your insurance company, not by us.",
    pending: '[TO CONFIRM: review this wording with the shop. Insurers it really works with: none listed.]',
  },

  // Hero photo. `src` is either an imported file from src/assets/ or a string path under public/
  // (e.g. 'images/hero.webp'). Replace it with the client's own photo and clear `credit`/`stock`.
  images: {
    hero: {
      src: heroImg as ImageMetadata | string,
      alt: 'Rear of an SUV partly stripped to bare metal and primer inside an auto body shop, with a plastic paint-booth curtain behind it',
      stock: true, // true = stock photo, shows a "not our work" notice while demo:true
      credit: 'Photo: Scientificranking via Wikimedia Commons, CC BY 4.0',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Rear_End_Tesla_Model_X_Collision_Damage_Repair.jpg',
      stockNote: '[SAMPLE] Stock photo of a repair in progress. Not a job done by this shop.',
    },
  },

  // No genuine before/after pairs exist, so this is a plain photo grid. Fill `src` with a client
  // photo (public/ path or src/assets import); empty `src` shows a marked placeholder.
  gallery: {
    title: 'Sample shop photos',
    intro: '[SAMPLE] Stock photos and one placeholder, shown as a sample layout. None of these are jobs done by this shop.',
    note: '[TO CONFIRM: real photos of the shop’s own work, with the car owner’s permission. Before/after pairs only if they are real].',
    // Short visible credit line under the grid (stock photos only; clear it for client photos).
    creditLine: 'Photos: Zoshua Colah, RN Studiox Official, Luay Barani / Unsplash',
    stockNote: '[SAMPLE] Stock photos from Unsplash. They are not jobs done by this shop.',
    items: [
      { label: '[SAMPLE] Panel sanding and prep', src: galleryPanelSanding as ImageMetadata | string, alt: 'Technician kneeling beside a gray sedan in a body shop, hand-sanding filler on the rear quarter panel with masking tape around the bumper', credit: 'Stock photo: Zoshua Colah / Unsplash' },
      { label: '[SAMPLE] UV cure of repair filler', src: galleryUvCure as ImageMetadata | string, alt: 'Hand holding a UV curing lamp over a masked car panel that glows purple', credit: 'Stock photo: RN Studiox Official / Unsplash' },
      { label: '[SAMPLE] Machine polishing', src: galleryPolishing as ImageMetadata | string, alt: 'Gloved technician polishing the glossy dark hood of a car with a red orbital polisher', credit: 'Stock photo: Luay Barani / Unsplash' },
      { label: '[SAMPLE] Your shop’s photo here', src: '' as ImageMetadata | string, alt: 'Sample placeholder for a photo of the shop’s own work', credit: '' },
    ],
  },

  // Empty list hides the section's quotes; the section shows the pending note while demo:true.
  reviews: {
    title: 'What customers say',
    pending: '[TO CONFIRM: real Google reviews from the shop. This section never shows made-up reviews.]',
    buttonPending: '[TO CONFIRM: link to the shop’s Google Business profile]',
    buttonLabel: 'See our Google reviews',
    items: [] as { quote: string; name: string }[],
  },

  form: {
    connected: false,
    endpoint: '', // e.g. a form service URL, only used when connected:true
    title: 'Request a free estimate',
    demoNotice: 'Demo form. It is not connected and nothing you type is sent or saved.',
    button: 'Send Request',
    support: 'Prefer to talk? Call',
    success: "Thanks, we got your request. We'll contact you [SAMPLE] within one business day.",
  },

  location: {
    title: 'Visit the shop',
    mapPlaceholder: '[SAMPLE] Map goes here',
  },

  faq: [
    { q: 'Is the estimate free?', a: '[SAMPLE] Yes, written estimates are free. [TO CONFIRM: shop’s real policy].' },
    { q: 'How long will my repair take?', a: 'It depends on the damage and parts availability. A small dent can take a day or less; collision repair takes longer. We give you a time range with your estimate and update you if it changes.' },
    { q: 'Do I have to use the shop my insurance recommends?', a: 'No. In California you can choose your repair shop. [TO CONFIRM: wording].' },
    { q: 'Can you work with my insurance company?', a: 'We can work with your insurer on the repair estimate and paperwork. Approval and payment are decided by the insurance company. [TO CONFIRM: real insurers].' },
    { q: 'Will the new paint match my car?', a: "We mix paint using your vehicle's color code and blend it into the surrounding panels. Older or sun-faded paint is harder to match, and we'll tell you what to expect before we start." },
    { q: 'Can my dent be fixed without repainting?', a: "Sometimes. Paintless dent repair works when the paint isn't cracked and the dent is in a reachable spot. We'll check it in person." },
    { q: 'Is the repair guaranteed?', a: '[TO CONFIRM: real written warranty. Publish nothing until the shop provides it].' },
  ],

  finalCta: {
    title: 'Got damage? Get a number.',
    text: "Call or send photos and we'll give you a clear estimate.",
    ctaForm: 'Request an Estimate',
  },

  footer: {
    demoLine: 'Demo template with sample content. Not a real business.',
  },

  seo: {
    title: 'Sample Auto Body | Collision Repair and Auto Paint, Your City CA (demo)',
    description:
      'Demo template for an auto body shop: collision repair, paint, dent repair and free estimates. Sample content only.',
    // Real clients: title "[Brand] | Auto Body Shop in [City], CA | Collision Repair"
    // JSON-LD AutoBodyShop is emitted only when demo:false. No ratings/reviews until real ones exist.
    priceRange: '', // [TO CONFIRM]
    sameAs: [] as string[],
    openingHours: [] as { days: string[]; opens: string; closes: string }[],
    postal: { street: '', city: '', region: 'CA', zip: '' },
  },

  // Theme. Dark is ALWAYS the default (system preference is ignored); the header button switches to light.
  // Roles: page/surface/raised = backgrounds, fg/muted = text, line = borders, accent = button fill
  // (onAccent text on it), brand = accent used as TEXT or icon on page/surface (AA contrast per theme).
  theme: {
    default: 'dark' as 'dark' | 'light',
    colors: {
      dark: {
        page: '#14171C', surface: '#1B2027', raised: '#232A33',
        fg: '#F2F4F6', muted: '#B7C0CA', line: '#3B4652',
        accent: '#D7263D', onAccent: '#FFFFFF', brand: '#FF6B7D', field: '#0F1215',
      },
      light: {
        page: '#FFFFFF', surface: '#F2F4F6', raised: '#FFFFFF',
        fg: '#14171C', muted: '#4A5560', line: '#C9CFD6',
        accent: '#D7263D', onAccent: '#FFFFFF', brand: '#B81D32', field: '#FFFFFF',
      },
    },
    fonts: {
      heading: 'Barlow Condensed',
      body: 'Inter',
      // Google Fonts query string for both families
      googleQuery: 'family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600',
    },
  },
};
