// SINGLE SOURCE OF CONTENT. Edit this file to clone the template for a new client.
// Set demo:false for a real client: hides banner, [SAMPLE] labels and noindex.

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

  gallery: {
    title: 'Before and after',
    intro: '[SAMPLE] Real repairs from our shop will go here.',
    note: '[TO CONFIRM: real before/after photos, with the car owner’s permission].',
    // Replace before/after with image paths under public/ (use withBase) and real alt text.
    pairs: [
      { label: '[SAMPLE] Before: rear bumper damage / After', before: '', after: '', alt: 'Sample placeholder for a rear bumper repair' },
      { label: '[SAMPLE] Before: door dent / After', before: '', after: '', alt: 'Sample placeholder for a door dent repair' },
      { label: '[SAMPLE] Before: scratched quarter panel / After', before: '', after: '', alt: 'Sample placeholder for a quarter panel repair' },
      { label: '[SAMPLE] Before: front-end collision / After', before: '', after: '', alt: 'Sample placeholder for a front-end collision repair' },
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

  theme: {
    colors: {
      asphalt: '#14171C',
      steel: '#232A33',
      chrome: '#F2F4F6',
      white: '#FFFFFF',
      accent: '#D7263D',
      titanium: '#4A5560',
      line: '#C9CFD6',
    },
    fonts: {
      heading: 'Barlow Condensed',
      body: 'Inter',
      // Google Fonts query string for both families
      googleQuery: 'family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600',
    },
  },
};
